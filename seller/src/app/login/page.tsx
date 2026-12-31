"use client";

import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Mail, Lock, Eye, EyeOff, ArrowLeft, ShieldCheck, AlertCircle } from "lucide-react";

export default function SellerLoginPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!email.trim()) {
      setErrorMsg("Please enter your email or phone number.");
      return;
    }
    if (!password) {
      setErrorMsg("Please enter your password.");
      return;
    }

    setLoading(true);

    try {
      const baseApi = process.env.NEXT_PUBLIC_BASE_API || "http://localhost:5000/api/v1";
      const cleanIdentifier = email.trim();

      const res = await fetch(`${baseApi}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: cleanIdentifier, password }),
      });

      const data = await res.json();

      if (!res.ok || !data?.success || !data?.data) {
        const errorDetail =
          data?.errorSources?.[0]?.message ||
          data?.message ||
          "Invalid credentials. Please check your email/phone and password.";
        setErrorMsg(errorDetail);
        setLoading(false);
        return;
      }

      const user = data.data;

      // Extract seller information
      let sellerStatus = (user.sellerStatus || user.seller?.status || "").toLowerCase();
      let sellerObj = user.seller;

      // If user is seller/vendor but seller doc wasn't embedded, fetch or create it
      if (!sellerObj && user._id) {
        try {
          const sellerRes = await fetch(`${baseApi}/seller/user/${user._id}`);
          const sellerData = await sellerRes.json();
          if (sellerData?.success && sellerData?.data) {
            sellerObj = sellerData.data;
            sellerStatus = (sellerObj.status || "").toLowerCase();
          } else {
            const createRes = await fetch(`${baseApi}/seller/create-seller`, {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                userId: user._id,
                status: "pending",
              }),
            });
            const created = await createRes.json();
            if (created?.success && created?.data) {
              sellerObj = created.data;
              sellerStatus = "pending";
            }
          }
        } catch (fetchErr) {
          console.warn("Could not query seller document:", fetchErr);
        }
      }

      const isApproved = sellerStatus === "approved" || sellerStatus === "active";

      if (typeof window !== "undefined") {
        if (user.accessToken) {
          localStorage.setItem("bekolpo_seller_token", user.accessToken);
        }

        if (isApproved) {
          localStorage.setItem("bekolpo_seller_onboarded", "true");
        } else {
          localStorage.removeItem("bekolpo_seller_onboarded");
        }

        localStorage.setItem(
          "bekolpo_seller_user",
          JSON.stringify({
            _id: user._id,
            email: user.email,
            name: user.name,
            shopName: sellerObj?.shops?.basicInfo?.name || user.name || "Seller Store",
            role: user.role || "seller",
            status: sellerStatus || "pending",
          })
        );
      }

      if (isApproved) {
        router.push("/dashboard");
      } else {
        router.push("/dashboard/onboarding");
      }
    } catch (err: any) {
      console.error("Login failed:", err);
      setErrorMsg("Failed to connect to server. Please verify your connection.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#eaf6fc] via-white to-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      {/* Top back button */}
      <div className="sm:mx-auto sm:w-full sm:max-w-md px-4 mb-4">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-600 hover:text-cyan-700 transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Seller Home</span>
        </Link>
      </div>

      <div className="sm:mx-auto sm:w-full sm:max-w-md px-4">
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
          <h2 className="mt-3 text-2xl font-extrabold text-gray-900 tracking-tight">
            Seller Center Login
          </h2>
          <p className="mt-1 text-xs sm:text-sm text-gray-500">
            Sign in to manage your inventory, orders, and shop payouts
          </p>
        </div>

        {/* Card */}
        <div className="bg-white py-8 px-6 sm:px-10 shadow-xl rounded-3xl border border-gray-100">
          {errorMsg && (
            <div className="mb-4 p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-600 text-xs font-medium flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email / Phone */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-gray-700">
                Email or Phone Number
              </label>
              <div className="relative flex items-center">
                <Mail className="absolute left-3.5 h-4 w-4 text-gray-400 pointer-events-none" />
                <input
                  type="text"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setErrorMsg("");
                  }}
                  placeholder="seller@example.com"
                  className="w-full h-11 pl-10 pr-4 bg-gray-50/60 hover:bg-gray-50 focus:bg-white border border-gray-200 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100 rounded-xl text-xs sm:text-sm outline-none transition"
                />
              </div>
            </div>

            {/* Password */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-gray-700">
                Password
              </label>
              <div className="relative flex items-center">
                <Lock className="absolute left-3.5 h-4 w-4 text-gray-400 pointer-events-none" />
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setErrorMsg("");
                  }}
                  placeholder="••••••••"
                  className="w-full h-11 pl-10 pr-10 bg-gray-50/60 hover:bg-gray-50 focus:bg-white border border-gray-200 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100 rounded-xl text-xs sm:text-sm outline-none transition"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 text-gray-400 hover:text-gray-600 transition p-1"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              <div className="flex justify-end pt-1">
                <a
                  href="#"
                  className="text-xs font-semibold text-cyan-600 hover:text-cyan-700 hover:underline"
                >
                  Forgot password?
                </a>
              </div>
            </div>

            {/* Remember Me */}
            <div className="flex items-center">
              <input
                id="remember-me"
                type="checkbox"
                defaultChecked
                className="h-4 w-4 text-cyan-600 focus:ring-cyan-500 border-gray-300 rounded cursor-pointer"
              />
              <label htmlFor="remember-me" className="ml-2 block text-xs text-gray-700 cursor-pointer">
                Remember this device
              </label>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full h-11 rounded-xl bg-cyan-500 hover:bg-cyan-600 text-white font-bold text-xs sm:text-sm shadow-md shadow-cyan-200 transition hover:scale-[1.01] active:scale-[0.99] cursor-pointer disabled:opacity-50 mt-2"
            >
              {loading ? "Signing in..." : "Sign In to Seller Center"}
            </button>
          </form>

          {/* Bottom link to Register */}
          <div className="mt-6 text-center text-xs text-gray-500 pt-5 border-t border-gray-100">
            <p>
              New merchant on Bekolpo?{" "}
              <Link
                href="/register"
                className="font-bold text-cyan-600 hover:text-cyan-700 hover:underline transition"
              >
                Register your shop
              </Link>
            </p>
          </div>

          <div className="mt-4 flex items-center justify-center gap-1.5 text-[11px] text-gray-400">
            <ShieldCheck className="w-3.5 h-3.5 text-green-600" />
            <span>256-bit SSL encrypted merchant gateway</span>
          </div>
        </div>
      </div>
    </div>
  );
}
