"use client";

import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState, useEffect, useRef } from "react";
import {
  Store,
  User,
  Mail,
  Phone,
  Lock,
  Eye,
  EyeOff,
  ArrowLeft,
  ShieldCheck,
  CheckCircle2,
  KeyRound,
  RotateCw,
  ArrowRight,
  AlertCircle,
  Sparkles,
} from "lucide-react";
import { useMainCategories } from "@/hooks/useCategories";

type Step = "INFO" | "OTP" | "PASSWORD" | "SUCCESS";

export default function SellerRegisterPage() {
  const router = useRouter();
  const { categories: mainCategories, isLoading: categoriesLoading } = useMainCategories();

  // Step state
  const [currentStep, setCurrentStep] = useState<Step>("INFO");

  // Form Fields
  const [formData, setFormData] = useState({
    shopName: "",
    ownerName: "",
    email: "",
    phone: "",
    category: "",
    password: "",
    confirmPassword: "",
    agree: true,
  });

  // Set default category once categories load
  useEffect(() => {
    if (mainCategories.length > 0 && !formData.category) {
      setFormData((prev) => ({ ...prev, category: mainCategories[0].name }));
    }
  }, [mainCategories, formData.category]);

  // OTP State
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [timer, setTimer] = useState(60);
  const [canResend, setCanResend] = useState(false);
  const otpInputRefs = useRef<(HTMLInputElement | null)[]>([]);

  // UI status
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Timer countdown for OTP
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (currentStep === "OTP" && timer > 0) {
      interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    } else if (timer === 0) {
      setCanResend(true);
    }
    return () => clearInterval(interval);
  }, [currentStep, timer]);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    if (type === "checkbox") {
      const target = e.target as HTMLInputElement;
      setFormData((prev) => ({ ...prev, [name]: target.checked }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
    setErrorMsg("");
  };

  // STEP 1: Send OTP to Email
  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!formData.email || !formData.email.includes("@")) {
      setErrorMsg("Please provide a valid email address.");
      return;
    }
    if (!formData.shopName.trim()) {
      setErrorMsg("Shop name is required.");
      return;
    }
    if (!formData.ownerName.trim()) {
      setErrorMsg("Owner name is required.");
      return;
    }
    if (!formData.phone.trim()) {
      setErrorMsg("Phone number is required.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/auth/send-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: formData.email }),
      });
      const data = await res.json();

      if (data.success) {
        setCurrentStep("OTP");
        setTimer(60);
        setCanResend(false);
        if (data.devCode) {
          const chars = data.devCode.toString().split("").slice(0, 6);
          setOtp(chars);
        } else {
          setOtp(["", "", "", "", "", ""]);
        }
      } else {
        setErrorMsg(data.message || "Failed to send verification code.");
      }
    } catch {
      setErrorMsg("Connection error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Handle OTP individual input change
  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) {
      // Handle paste
      const pasted = value.slice(0, 6).split("");
      const newOtp = [...otp];
      pasted.forEach((char, i) => {
        if (i < 6) newOtp[i] = char;
      });
      setOtp(newOtp);
      const nextFocus = Math.min(pasted.length, 5);
      otpInputRefs.current[nextFocus]?.focus();
      return;
    }

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    setErrorMsg("");

    // Auto-advance
    if (value && index < 5) {
      otpInputRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      otpInputRefs.current[index - 1]?.focus();
    }
  };

  // Resend OTP
  const handleResendOtp = async () => {
    if (!canResend || loading) return;
    setLoading(true);
    setErrorMsg("");

    try {
      const res = await fetch("/api/auth/send-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: formData.email }),
      });
      const data = await res.json();
      if (data.success) {
        setTimer(60);
        setCanResend(false);
        if (data.devCode) {
          const chars = data.devCode.toString().split("").slice(0, 6);
          setOtp(chars);
        } else {
          setOtp(["", "", "", "", "", ""]);
        }
      } else {
        setErrorMsg(data.message || "Failed to resend code.");
      }
    } catch {
      setErrorMsg("Failed to resend code. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // STEP 2: Verify OTP
  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    const code = otp.join("");
    if (code.length < 6) {
      setErrorMsg("Please enter all 6 digits of the verification code.");
      return;
    }

    setLoading(true);
    setErrorMsg("");

    try {
      const res = await fetch("/api/auth/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: formData.email, code }),
      });
      const data = await res.json();

      if (data.success) {
        setCurrentStep("PASSWORD");
      } else {
        setErrorMsg(data.message || "Invalid verification code.");
      }
    } catch {
      setErrorMsg("Verification error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // STEP 3: Set Password & Finalize Registration
  const handleSetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (formData.password.length < 6) {
      setErrorMsg("Password must be at least 6 characters long.");
      return;
    }
    if (formData.password !== formData.confirmPassword) {
      setErrorMsg("Passwords do not match. Please check again.");
      return;
    }
    if (!formData.agree) {
      setErrorMsg("You must accept the terms of service to proceed.");
      return;
    }

    setLoading(true);

    try {
      const baseApi = process.env.NEXT_PUBLIC_BASE_API || "http://localhost:5000/api/v1";

      // 1. Register user directly into MongoDB Database via Backend
      const regRes = await fetch(`${baseApi}/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: (formData.ownerName || formData.shopName).trim(),
          email: formData.email.toLowerCase().trim(),
          password: formData.password,
          role: "seller",
          contactNo: formData.phone.trim(),
        }),
      });

      const regData = await regRes.json();
      if (!regRes.ok || !regData?.success || !regData?.data) {
        const errorDetail =
          regData?.errorSources?.[0]?.message ||
          regData?.message ||
          "Registration failed. An account with this email may already exist.";
        setErrorMsg(errorDetail);
        setLoading(false);
        return;
      }

      const dbUser = regData.data;

      // 2. Create Seller document in MongoDB Database
      if (dbUser?._id) {
        try {
          await fetch(`${baseApi}/seller/create-seller`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              userId: dbUser._id,
              status: "pending",
              onboarding: {
                currentStep: 2,
                isAddressSaved: false,
                isIdBankSaved: false,
                isCompleted: false,
                reviewStatus: "pending",
              },
            }),
          });
        } catch (vErr) {
          console.warn("Could not create seller document:", vErr);
        }
      }

      // 3. Persist session and local seller data
      if (typeof window !== "undefined") {
        const accountData = {
          shopName: formData.shopName,
          shopCategory: formData.category,
          email: formData.email,
          phone: formData.phone,
          ownerName: formData.ownerName || formData.shopName,
          userId: dbUser?._id,
        };
        localStorage.setItem("bekolpo_seller_registered", JSON.stringify(accountData));
        localStorage.setItem(
          "bekolpo_seller_user",
          JSON.stringify({
            _id: dbUser?._id,
            email: formData.email,
            shopName: formData.shopName,
            name: formData.ownerName || formData.shopName,
            role: "seller",
            status: "pending",
          })
        );
        localStorage.removeItem("bekolpo_seller_onboarded");
      }

      setLoading(false);
      setCurrentStep("SUCCESS");
      setTimeout(() => {
        router.push("/dashboard/onboarding");
      }, 2000);
    } catch (err: any) {
      setLoading(false);
      setErrorMsg("Connection error during registration. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#eaf6fc] via-white to-gray-50 flex flex-col justify-center py-10 sm:px-6 lg:px-8">
      {/* Top back button */}
      <div className="sm:mx-auto sm:w-full sm:max-w-xl px-4 mb-4">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-600 hover:text-cyan-700 transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Seller Home</span>
        </Link>
      </div>

      <div className="sm:mx-auto sm:w-full sm:max-w-xl px-4">
        {/* Header */}
        <div className="text-center mb-6">
          <Link href="/" className="inline-block relative h-10 w-44">
            <Image
              src="/bekolpo logo.png"
              alt="Bekolpo Seller"
              fill
              className="object-contain"
              priority
            />
          </Link>
          <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
            Seller Registration
          </h2>
          <p className="mt-1 text-xs sm:text-sm text-gray-500">
            Open your online shop on Bekolpo with verified email security
          </p>

          {/* Stepper Progress Bar */}
          <div className="mt-6 max-w-sm mx-auto flex items-center justify-between relative">
            <div className="absolute top-1/2 left-0 right-0 -translate-y-1/2 h-0.5 bg-gray-200 -z-0" />
            <div
              className="absolute top-1/2 left-0 -translate-y-1/2 h-0.5 bg-cyan-500 transition-all duration-500 -z-0"
              style={{
                width:
                  currentStep === "INFO"
                    ? "0%"
                    : currentStep === "OTP"
                    ? "50%"
                    : "100%",
              }}
            />

            {/* Step 1 Node */}
            <div className="relative z-10 flex flex-col items-center">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${
                  currentStep === "INFO"
                    ? "bg-cyan-500 text-white shadow-md shadow-cyan-200 ring-4 ring-cyan-100"
                    : "bg-cyan-500 text-white"
                }`}
              >
                1
              </div>
              <span className="text-[10px] font-semibold text-gray-600 mt-1">
                Shop Info
              </span>
            </div>

            {/* Step 2 Node */}
            <div className="relative z-10 flex flex-col items-center">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${
                  currentStep === "OTP"
                    ? "bg-cyan-500 text-white shadow-md shadow-cyan-200 ring-4 ring-cyan-100"
                    : currentStep === "PASSWORD" || currentStep === "SUCCESS"
                    ? "bg-cyan-500 text-white"
                    : "bg-gray-200 text-gray-500"
                }`}
              >
                2
              </div>
              <span className="text-[10px] font-semibold text-gray-600 mt-1">
                Email OTP
              </span>
            </div>

            {/* Step 3 Node */}
            <div className="relative z-10 flex flex-col items-center">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${
                  currentStep === "PASSWORD" || currentStep === "SUCCESS"
                    ? "bg-cyan-500 text-white shadow-md shadow-cyan-200 ring-4 ring-cyan-100"
                    : "bg-gray-200 text-gray-500"
                }`}
              >
                3
              </div>
              <span className="text-[10px] font-semibold text-gray-600 mt-1">
                Set Password
              </span>
            </div>
          </div>
        </div>

        {/* Card Container */}
        <div className="bg-white py-8 px-6 sm:px-10 shadow-xl rounded-3xl border border-gray-100">
          {/* Global Error Banner */}
          {errorMsg && (
            <div className="mb-5 p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-600 text-xs font-medium flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* ======================================================== */}
          {/* STEP 1: SHOP & CONTACT INFO                              */}
          {/* ======================================================== */}
          {currentStep === "INFO" && (
            <form onSubmit={handleSendOtp} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Shop Name */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-700">
                    Shop / Store Name <span className="text-red-500">*</span>
                  </label>
                  <div className="relative flex items-center">
                    <Store className="absolute left-3.5 h-4 w-4 text-gray-400 pointer-events-none" />
                    <input
                      type="text"
                      name="shopName"
                      required
                      value={formData.shopName}
                      onChange={handleInputChange}
                      placeholder="e.g. Dhaka Craft"
                      className="w-full h-11 pl-10 pr-3 bg-gray-50/60 hover:bg-gray-50 focus:bg-white border border-gray-200 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100 rounded-xl text-xs sm:text-sm outline-none transition"
                    />
                  </div>
                </div>

                {/* Owner Name */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-700">
                    Owner Full Name <span className="text-red-500">*</span>
                  </label>
                  <div className="relative flex items-center">
                    <User className="absolute left-3.5 h-4 w-4 text-gray-400 pointer-events-none" />
                    <input
                      type="text"
                      name="ownerName"
                      required
                      value={formData.ownerName}
                      onChange={handleInputChange}
                      placeholder="e.g. Rahim Ahmed"
                      className="w-full h-11 pl-10 pr-3 bg-gray-50/60 hover:bg-gray-50 focus:bg-white border border-gray-200 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100 rounded-xl text-xs sm:text-sm outline-none transition"
                    />
                  </div>
                </div>
              </div>

              {/* Email Address */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-gray-700">
                    Business Email <span className="text-red-500">*</span>
                  </label>
                  <span className="text-[11px] font-medium text-cyan-600">
                    Verification code will be sent here
                  </span>
                </div>
                <div className="relative flex items-center">
                  <Mail className="absolute left-3.5 h-4 w-4 text-gray-400 pointer-events-none" />
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="seller@example.com"
                    className="w-full h-11 pl-10 pr-3 bg-gray-50/60 hover:bg-gray-50 focus:bg-white border border-gray-200 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100 rounded-xl text-xs sm:text-sm outline-none transition"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Phone */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-700">
                    Mobile Phone (BD) <span className="text-red-500">*</span>
                  </label>
                  <div className="relative flex items-center">
                    <Phone className="absolute left-3.5 h-4 w-4 text-gray-400 pointer-events-none" />
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="017XXXXXXXX"
                      className="w-full h-11 pl-10 pr-3 bg-gray-50/60 hover:bg-gray-50 focus:bg-white border border-gray-200 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100 rounded-xl text-xs sm:text-sm outline-none transition"
                    />
                  </div>
                </div>

                {/* Category */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-semibold text-gray-700">
                      Shop Category <span className="text-red-500">*</span>
                    </label>
                    {categoriesLoading && (
                      <span className="text-[10px] text-cyan-600 font-medium animate-pulse">
                        Loading categories...
                      </span>
                    )}
                  </div>
                  <select
                    name="category"
                    required
                    value={formData.category}
                    onChange={handleInputChange}
                    className="w-full h-11 px-3.5 bg-gray-50/60 hover:bg-gray-50 focus:bg-white border border-gray-200 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100 rounded-xl text-xs sm:text-sm outline-none transition cursor-pointer"
                  >
                    {mainCategories.map((cat) => (
                      <option key={cat._id} value={cat.name}>
                        {cat.name}
                      </option>
                    ))}
                    <option value="Other">Other Category</option>
                  </select>
                </div>
              </div>

              {/* Action Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full h-12 rounded-xl bg-cyan-500 hover:bg-cyan-600 active:bg-cyan-700 text-white font-bold text-xs sm:text-sm shadow-md shadow-cyan-200 transition hover:scale-[1.01] active:scale-[0.99] cursor-pointer disabled:opacity-50 flex items-center justify-center gap-2 mt-4"
              >
                {loading ? (
                  <span>Sending Verification Code...</span>
                ) : (
                  <>
                    <span>Send Verification Code to Email</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          )}

          {/* ======================================================== */}
          {/* STEP 2: OTP VERIFICATION                                 */}
          {/* ======================================================== */}
          {currentStep === "OTP" && (
            <form onSubmit={handleVerifyOtp} className="space-y-5">
              <div className="text-center space-y-2">
                <div className="w-12 h-12 mx-auto rounded-2xl bg-cyan-50 text-cyan-600 flex items-center justify-center shadow-xs">
                  <KeyRound className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-gray-900">
                  Verify Your Email Address
                </h3>
                <p className="text-xs text-gray-500 max-w-sm mx-auto">
                  We sent a 6-digit verification code to{" "}
                  <span className="font-semibold text-gray-800">{formData.email}</span>
                </p>
                <button
                  type="button"
                  onClick={() => setCurrentStep("INFO")}
                  className="text-xs font-semibold text-cyan-600 hover:underline"
                >
                  Edit Email Address
                </button>
              </div>

              {/* Email Inbox Notice */}
              <div className="p-3 bg-cyan-50/70 border border-cyan-200 rounded-xl text-xs text-cyan-800 flex items-center gap-2">
                <Mail className="w-4 h-4 text-cyan-600 shrink-0" />
                <span>
                  Please check your email inbox (or spam folder) for the 6-digit code.
                </span>
              </div>

              {/* 6 OTP Input Boxes */}
              <div className="flex justify-center gap-2 sm:gap-3 py-2">
                {otp.map((digit, i) => (
                  <input
                    key={i}
                    ref={(el) => {
                      otpInputRefs.current[i] = el;
                    }}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => handleOtpChange(i, e.target.value)}
                    onKeyDown={(e) => handleOtpKeyDown(i, e)}
                    className="w-11 h-12 sm:w-12 sm:h-14 text-center text-lg sm:text-xl font-bold bg-gray-50 hover:bg-white focus:bg-white border-2 border-gray-200 focus:border-cyan-500 rounded-xl outline-none transition shadow-2xs"
                  />
                ))}
              </div>

              {/* Countdown and Resend */}
              <div className="text-center text-xs text-gray-500">
                {!canResend ? (
                  <div className="flex items-center justify-center gap-1.5">
                    <RotateCw className="w-3.5 h-3.5 animate-spin text-cyan-600" />
                    <span>Resend code in <strong className="font-mono">{timer}s</strong></span>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={handleResendOtp}
                    disabled={loading}
                    className="font-bold text-cyan-600 hover:text-cyan-700 hover:underline cursor-pointer"
                  >
                    Didn't receive code? Resend Now
                  </button>
                )}
              </div>

              {/* Submit OTP */}
              <button
                type="submit"
                disabled={loading || otp.join("").length < 6}
                className="w-full h-12 rounded-xl bg-cyan-500 hover:bg-cyan-600 text-white font-bold text-xs sm:text-sm shadow-md shadow-cyan-200 transition hover:scale-[1.01] active:scale-[0.99] cursor-pointer disabled:opacity-50 flex items-center justify-center gap-2 mt-2"
              >
                {loading ? (
                  <span>Verifying Code...</span>
                ) : (
                  <>
                    <span>Verify Email & Continue</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          )}

          {/* ======================================================== */}
          {/* STEP 3: SET PASSWORD & ACTIVATE                          */}
          {/* ======================================================== */}
          {currentStep === "PASSWORD" && (
            <form onSubmit={handleSetPassword} className="space-y-4">
              {/* Verified Badge */}
              <div className="p-3.5 bg-green-50 border border-green-200 rounded-2xl flex items-center justify-between text-xs text-green-800">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0" />
                  <span>
                    Email Verified: <strong className="font-semibold">{formData.email}</strong>
                  </span>
                </div>
                <span className="text-[10px] font-bold uppercase bg-green-200/60 px-2 py-0.5 rounded-full text-green-900">
                  Verified
                </span>
              </div>

              <div className="space-y-1">
                <h3 className="text-base font-bold text-gray-900">
                  Secure Your Seller Account
                </h3>
                <p className="text-xs text-gray-500">
                  Set a strong password to access your seller dashboard and manage store orders.
                </p>
              </div>

              {/* Password */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-gray-700">
                  Create Password <span className="text-red-500">*</span>
                </label>
                <div className="relative flex items-center">
                  <Lock className="absolute left-3.5 h-4 w-4 text-gray-400 pointer-events-none" />
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    required
                    value={formData.password}
                    onChange={handleInputChange}
                    placeholder="At least 6 characters"
                    className="w-full h-11 pl-10 pr-10 bg-gray-50/60 hover:bg-gray-50 focus:bg-white border border-gray-200 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100 rounded-xl text-xs sm:text-sm outline-none transition"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 text-gray-400 hover:text-gray-600 p-1"
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              {/* Confirm Password */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-gray-700">
                  Confirm Password <span className="text-red-500">*</span>
                </label>
                <div className="relative flex items-center">
                  <Lock className="absolute left-3.5 h-4 w-4 text-gray-400 pointer-events-none" />
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    name="confirmPassword"
                    required
                    value={formData.confirmPassword}
                    onChange={handleInputChange}
                    placeholder="Re-enter your password"
                    className="w-full h-11 pl-10 pr-10 bg-gray-50/60 hover:bg-gray-50 focus:bg-white border border-gray-200 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100 rounded-xl text-xs sm:text-sm outline-none transition"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 text-gray-400 hover:text-gray-600 p-1"
                  >
                    {showConfirmPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              {/* Terms Checkbox */}
              <div className="flex items-start pt-1">
                <input
                  id="agree"
                  name="agree"
                  type="checkbox"
                  required
                  checked={formData.agree}
                  onChange={handleInputChange}
                  className="mt-0.5 h-4 w-4 text-cyan-600 focus:ring-cyan-500 border-gray-300 rounded cursor-pointer"
                />
                <label htmlFor="agree" className="ml-2 block text-xs text-gray-600 cursor-pointer">
                  I accept the Bekolpo Merchant Agreement, Seller Terms of Service, and commission policies.
                </label>
              </div>

              {/* Submit to Dashboard */}
              <button
                type="submit"
                disabled={loading}
                className="w-full h-12 rounded-xl bg-cyan-500 hover:bg-cyan-600 text-white font-bold text-xs sm:text-sm shadow-md shadow-cyan-200 transition hover:scale-[1.01] active:scale-[0.99] cursor-pointer disabled:opacity-50 flex items-center justify-center gap-2 mt-3"
              >
                {loading ? (
                  <span>Activating Your Store...</span>
                ) : (
                  <>
                    <span>Complete Registration & Go to Dashboard</span>
                    <Sparkles className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          )}

          {/* ======================================================== */}
          {/* STEP 4: SUCCESS REDIRECT                                 */}
          {/* ======================================================== */}
          {currentStep === "SUCCESS" && (
            <div className="py-6 text-center space-y-4 animate-in fade-in zoom-in-95">
              <div className="w-16 h-16 mx-auto rounded-full bg-green-100 text-green-600 flex items-center justify-center shadow-lg shadow-green-100">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h3 className="text-xl font-extrabold text-gray-900">
                🎉 Shop Created Successfully!
              </h3>
              <p className="text-xs sm:text-sm text-gray-600 max-w-sm mx-auto">
                Welcome <strong className="text-gray-900">{formData.ownerName}</strong>! Your store{" "}
                <strong className="text-cyan-700">{formData.shopName}</strong> is activated.
              </p>
              <div className="pt-2 text-xs text-gray-400 flex items-center justify-center gap-2">
                <div className="w-3 h-3 border-2 border-cyan-500 border-t-transparent rounded-full animate-spin" />
                <span>Redirecting to your Seller Dashboard...</span>
              </div>
            </div>
          )}

          {/* Bottom Link to Login */}
          <div className="mt-6 text-center text-xs text-gray-500 pt-5 border-t border-gray-100">
            <p>
              Already have a seller account?{" "}
              <Link
                href="/login"
                className="font-bold text-cyan-600 hover:text-cyan-700 hover:underline transition"
              >
                Sign in to your shop
              </Link>
            </p>
          </div>

          <div className="mt-3 flex items-center justify-center gap-1.5 text-[11px] text-gray-400">
            <ShieldCheck className="w-3.5 h-3.5 text-green-600" />
            <span>Bekolpo Verified Merchant Onboarding</span>
          </div>
        </div>
      </div>
    </div>
  );
}
