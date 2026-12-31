'use client';

import { useForm } from 'react-hook-form';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import Link from 'next/link';
import { useAuthHandlers } from '@/lib/authActions';
import { Eye, EyeOff, Mail, Lock, User, Sparkles, AlertCircle, ShieldCheck } from 'lucide-react';
import { Button } from '../ui/button';
import Image from 'next/image';
import ForgetPasswordForm from './ForgetPasswordForm';

type AuthFormProps = {
  type: 'login' | 'register';
};

type FormData = {
  name?: string;
  email: string;
  password: string;
  role?: "vendor";
};

export default function AuthForm({ type }: AuthFormProps) {
  const [forgotPassword, setForgotPassword] = useState(false);
  const isLogin = type === 'login';
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>();
  const { handleRegister, handleLogin } = useAuthHandlers();
  const router = useRouter();
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const onSubmit = async (data: FormData) => {
    setError('');
    try {
      if (type === 'register') {
        await handleRegister(data);
        router.push('/auth/login');
      } else {
        await handleLogin(data);
      }
    } catch (err: any) {
      setError(err.message || 'Something went wrong. Please check your credentials.');
    }
  };

  const loginAndRegisterWithGoogle = () => {
    router.push(`${process.env.NEXT_PUBLIC_BASE_API}/auth/google`);
  };

  return (
    <div className="w-full max-w-[440px] mx-auto py-2 sm:py-6">
      {/* Top Segmented Tab Switcher */}
      {!forgotPassword && (
        <div className="flex p-1 bg-gray-100 rounded-2xl mb-5 border border-gray-200/80 shadow-2xs">
          <Link
            href="/auth/login"
            className={`flex-1 py-2 text-center text-xs sm:text-sm font-semibold rounded-xl transition-all duration-200 ${
              isLogin
                ? "bg-white text-black shadow-xs"
                : "text-gray-500 hover:text-black"
            }`}
          >
            Log In
          </Link>
          <Link
            href="/auth/register"
            className={`flex-1 py-2 text-center text-xs sm:text-sm font-semibold rounded-xl transition-all duration-200 ${
              !isLogin
                ? "bg-white text-black shadow-xs"
                : "text-gray-500 hover:text-black"
            }`}
          >
            Sign Up
          </Link>
        </div>
      )}

      {/* Main Auth Card */}
      {!forgotPassword ? (
        <div className="w-full bg-white border border-gray-200/90 rounded-3xl p-6 sm:p-8 shadow-xl shadow-gray-100/70">
          {/* Header */}
          <div className="mb-6 text-center">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-pink-50 border border-pink-100 text-pink-600 text-xs font-semibold mb-2.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{isLogin ? "Welcome back" : "Get started with Bekolpo"}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">
              {isLogin ? "Sign in to your account" : "Create your account"}
            </h2>
            <p className="text-xs sm:text-sm text-gray-500 mt-1.5">
              {isLogin
                ? "Enter your email and password below to continue"
                : "Join Bekolpo and start shopping or selling today"}
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            {/* Name field (for Register) */}
            {type === 'register' && (
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-gray-700">Full Name</label>
                <div className="relative flex items-center">
                  <User className="absolute left-3.5 h-4 w-4 text-gray-400 pointer-events-none" />
                  <input
                    id="name"
                    type="text"
                    placeholder="John Doe"
                    {...register("name", { required: "Name is required" })}
                    className="w-full h-11 pl-10 pr-4 bg-gray-50/60 hover:bg-gray-50 focus:bg-white border border-gray-200 focus:border-black rounded-xl text-xs sm:text-sm outline-none transition"
                  />
                </div>
                {errors.name && (
                  <p className="text-[11px] text-red-500 font-medium">{errors.name.message}</p>
                )}
              </div>
            )}

            {/* Email field */}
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
                <p className="text-[11px] text-red-500 font-medium">{errors.email.message}</p>
              )}
            </div>

            {/* Password field */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-gray-700">Password</label>
              <div className="relative flex items-center">
                <Lock className="absolute left-3.5 h-4 w-4 text-gray-400 pointer-events-none" />
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  {...register("password", {
                    required: "Password is required",
                    minLength: {
                      value: 6,
                      message: "Password must be at least 6 characters",
                    },
                  })}
                  className="w-full h-11 pl-10 pr-10 bg-gray-50/60 hover:bg-gray-50 focus:bg-white border border-gray-200 focus:border-black rounded-xl text-xs sm:text-sm outline-none transition"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 text-gray-400 hover:text-gray-600 transition p-1"
                  title={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {errors.password && (
                <p className="text-[11px] text-red-500 font-medium">{errors.password.message}</p>
              )}
              {isLogin && (
                <div className="flex justify-end pt-0.5">
                  <button
                    type="button"
                    onClick={() => setForgotPassword(true)}
                    className="text-[11px] font-semibold text-pink-600 hover:text-pink-700 hover:underline transition cursor-pointer"
                  >
                    Forgot password?
                  </button>
                </div>
              )}
            </div>

            {/* Error Message */}
            {error && (
              <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-600 text-xs font-medium flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {/* Submit button */}
            <Button
              type="submit"
              disabled={isSubmitting}
              className="w-full h-11 rounded-xl bg-black text-white hover:bg-gray-800 font-semibold text-xs sm:text-sm shadow-sm transition hover:scale-[1.01] active:scale-[0.99] cursor-pointer disabled:opacity-50 mt-2"
            >
              {isSubmitting ? "Processing..." : isLogin ? "Sign In" : "Create Account"}
            </Button>
          </form>

          {/* Divider */}
          <div className="relative my-5 flex items-center justify-center">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-200" />
            </div>
            <span className="relative bg-white px-3 text-[11px] font-medium uppercase tracking-wider text-gray-400">
              Or continue with
            </span>
          </div>

          {/* Google Sign In */}
          <Button
            variant="outline"
            type="button"
            onClick={loginAndRegisterWithGoogle}
            className="w-full h-11 rounded-xl border border-gray-200 hover:bg-gray-50 hover:border-gray-300 font-medium text-xs sm:text-sm flex items-center justify-center gap-2.5 transition shadow-2xs cursor-pointer"
          >
            <Image src="/google.png" alt="Google" width={18} height={18} />
            <span>Continue with Google</span>
          </Button>

          {/* Bottom Switch Link */}
          <div className="mt-5 text-center text-xs sm:text-sm text-gray-500">
            <p>
              {isLogin ? "Don't have an account yet?" : "Already have an account?"}{" "}
              <Link
                href={isLogin ? "/auth/register" : "/auth/login"}
                className="font-semibold text-black hover:text-pink-600 underline underline-offset-4 transition"
              >
                {isLogin ? "Sign up here" : "Sign in here"}
              </Link>
            </p>
          </div>

          {/* Security Badge */}
          <div className="mt-5 pt-4 border-t border-gray-100 flex items-center justify-center gap-1.5 text-[11px] text-gray-400">
            <ShieldCheck className="w-3.5 h-3.5 text-green-600" />
            <span>Protected by 256-bit secure encryption</span>
          </div>
        </div>
      ) : (
        <ForgetPasswordForm setForgotPassword={setForgotPassword} />
      )}
    </div>
  );
}
