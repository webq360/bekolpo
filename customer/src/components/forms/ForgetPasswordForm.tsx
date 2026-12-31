'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Mail, ArrowLeft, CheckCircle2, AlertCircle } from 'lucide-react';
import { Button } from '../ui/button';
import { useForgetPasswordMutation } from "@/redux/featured/auth/authApi";
import toast from 'react-hot-toast';

interface ForgetPasswordFormProps {
  setForgotPassword?: (val: boolean) => void;
  error?: string;
  register?: any;
  errors?: any;
  handleSubmit?: any;
  onSubmit?: any;
}

const ForgetPasswordForm = ({
  setForgotPassword = () => {},
  error: externalError,
  register: externalRegister,
  errors: externalErrors,
  handleSubmit: externalHandleSubmit,
  onSubmit: externalOnSubmit,
}: ForgetPasswordFormProps) => {
  const [forgetPassword, { isLoading }] = useForgetPasswordMutation();
  const [showSuccess, setShowSuccess] = useState(false);
  const [apiError, setApiError] = useState('');

  const {
    register: internalRegister,
    handleSubmit: internalHandleSubmit,
    formState: { errors: internalErrors },
  } = useForm<{ email: string }>();

  const register = externalRegister || internalRegister;
  const handleSubmit = externalHandleSubmit || internalHandleSubmit;
  const errors = externalErrors || internalErrors;
  const activeError = externalError || apiError;

  const defaultOnSubmit = async (data: { email: string }) => {
    setApiError('');
    try {
      await forgetPassword(data).unwrap();
      toast.success("Reset link sent to your email 📧");
      setShowSuccess(true);
    } catch (err: any) {
      const msg = err?.data?.message || "Failed to send reset link";
      setApiError(msg);
      toast.error(msg);
    }
  };

  const onSubmit = externalOnSubmit || defaultOnSubmit;

  return showSuccess ? (
    <div className="w-full bg-white border border-gray-200/90 rounded-3xl p-6 sm:p-8 shadow-xl shadow-gray-100/70 text-center">
      <div className="w-12 h-12 rounded-full bg-green-50 text-green-600 flex items-center justify-center mx-auto mb-4 border border-green-100">
        <CheckCircle2 className="w-6 h-6" />
      </div>
      <h3 className="text-xl sm:text-2xl font-bold text-gray-900 tracking-tight mb-2">
        Check your email
      </h3>
      <p className="text-xs sm:text-sm text-gray-500 mb-6 leading-relaxed">
        We have sent a password reset link to your email address. Please check your inbox and follow the instructions.
      </p>
      <Button
        onClick={() => setForgotPassword(false)}
        className="w-full h-11 rounded-xl bg-black text-white hover:bg-gray-800 font-semibold text-xs sm:text-sm shadow-sm transition cursor-pointer"
      >
        Back to Sign In
      </Button>
    </div>
  ) : (
    <div className="w-full bg-white border border-gray-200/90 rounded-3xl p-6 sm:p-8 shadow-xl shadow-gray-100/70">
      <button
        type="button"
        onClick={() => setForgotPassword(false)}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-500 hover:text-black transition mb-4 cursor-pointer"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Back to login</span>
      </button>

      <div className="mb-6">
        <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">
          Forgot password?
        </h3>
        <p className="text-xs sm:text-sm text-gray-500 mt-1.5">
          Enter your registered email address to receive password reset instructions.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-gray-700">Email Address</label>
          <div className="relative flex items-center">
            <Mail className="absolute left-3.5 h-4 w-4 text-gray-400 pointer-events-none" />
            <input
              id="email"
              type="email"
              placeholder="name@example.com"
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  message: "Invalid email address",
                },
              })}
              className="w-full h-11 pl-10 pr-4 bg-gray-50/60 hover:bg-gray-50 focus:bg-white border border-gray-200 focus:border-black rounded-xl text-xs sm:text-sm outline-none transition"
            />
          </div>
          {errors.email && (
            <p className="text-[11px] text-red-500 font-medium">{errors.email.message as string}</p>
          )}
        </div>

        {activeError && (
          <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-600 text-xs font-medium flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{activeError}</span>
          </div>
        )}

        <Button
          type="submit"
          disabled={isLoading}
          className="w-full h-11 rounded-xl bg-black text-white hover:bg-gray-800 font-semibold text-xs sm:text-sm shadow-sm transition hover:scale-[1.01] active:scale-[0.99] cursor-pointer disabled:opacity-50 mt-2"
        >
          {isLoading ? "Sending..." : "Send Reset Link"}
        </Button>
      </form>

      <div className="mt-5 text-center text-xs sm:text-sm text-gray-500">
        <p>
          Remember your password?{" "}
          <button
            type="button"
            onClick={() => setForgotPassword(false)}
            className="font-semibold text-black hover:text-pink-600 underline underline-offset-4 transition cursor-pointer"
          >
            Sign in
          </button>
        </p>
      </div>
    </div>
  );
};

export default ForgetPasswordForm;
