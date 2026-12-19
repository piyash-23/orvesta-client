"use client";

import Link from "next/link";
import React from "react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { signIn } from "@/lib/auth-client";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { Eye, EyeOff } from "lucide-react";
// Validation Schema
const loginSchema = z.object({
  email: z
    .string()
    .min(1, "Email is required")
    .email("Please enter a valid email address"),

  password: z
    .string()
    .min(1, "Password is required")
    .min(6, "Password must be at least 6 characters"),

  remember: z.boolean(),
});

const LoginPage = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
      remember: false,
    },
  });
  const inputClass = (error) =>
    `w-full rounded-lg border ${
      error ? "border-red-500" : "border-gray-200"
    } bg-[#FAFBFC] px-4 py-3 text-sm outline-none transition focus:border-[#C98219] focus:ring-2 focus:ring-[#C98219]/10`;
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const onSubmit = async (data) => {
    try {
      toast.loading("Signing in...", { id: "login" });

      const result = await signIn.email({
        email: data.email,
        password: data.password,
      });

      if (result?.error) {
        toast.error(result.error.message || "Invalid email or password!", {
          id: "login",
        });
        return;
      }

      toast.success("Signed in successfully!", {
        id: "login",
      });

      router.replace("/");
    } catch (error) {
      toast.error(error.message || "Sign-in failed!", {
        id: "login",
      });
      console.error(error);
    }
  };
  const handleGoogleLogin = async () => {
    try {
      await signIn.social({
        provider: "google",
        callbackURL: "/",
      });
    } catch (error) {
      toast.error(error.message || "Google sign-in failed!");
    }
  };

  return (
    <>
      <div>
        {/* Heading */}
        <div className="mb-8">
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C98219]">
            Welcome Back
          </p>

          <h2 className="text-3xl font-bold tracking-tight text-[#102746]">
            Sign in to your account
          </h2>

          <p className="mt-3 text-sm leading-6 text-gray-500">
            Access your account to manage your business activities and stay
            connected with Orvesta.
          </p>
        </div>

        {/* Login Card */}
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            {/* Email */}
            <div>
              <label className="mb-2 block text-sm font-medium text-[#26364B]">
                Email Address
              </label>

              <input
                type="email"
                placeholder="you@example.com"
                {...register("email")}
                className={`w-full rounded-lg border ${
                  errors.email ? "border-red-500" : "border-gray-200"
                } bg-[#FAFBFC] px-4 py-3 text-sm outline-none transition placeholder:text-gray-400 focus:border-[#C98219] focus:ring-2 focus:ring-[#C98219]/10`}
              />

              {errors.email && (
                <p className="mt-1 text-xs text-red-500">
                  {errors.email.message}
                </p>
              )}
            </div>

            {/* Password */}
            <div>
              <div className="mb-2 flex items-center justify-between">
                <label className="text-sm font-medium text-[#26364B]">
                  Password
                </label>

                <Link
                  href="/auth/forgot-password"
                  className="text-xs font-medium text-[#C98219] hover:underline"
                >
                  Forgot password?
                </Link>
              </div>

              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Create a password"
                  {...register("password")}
                  className={`${inputClass(errors.password)} pr-16`}
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-medium text-[#C98219] hover:underline"
                >
                  {showPassword ? <EyeOff /> : <Eye />}
                </button>
              </div>

              {errors.password && (
                <p className="mt-1 text-xs text-red-500">
                  {errors.password.message}
                </p>
              )}
            </div>

            {/* Remember Me */}
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="remember"
                {...register("remember")}
                className="h-4 w-4 accent-[#102746]"
              />

              <label htmlFor="remember" className="text-xs text-gray-500">
                Remember me
              </label>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full rounded-lg bg-[#102746] px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-[#C98219] cursor-pointer disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? "Signing In..." : "Sign In"}
            </button>
          </form>
          {/* Google Login */}
          <div className="mt-5">
            <div className="relative mb-5">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-200"></div>
              </div>
              <div className="relative flex justify-center">
                <span className="bg-white px-3 text-xs text-gray-400">
                  OR CONTINUE WITH
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleGoogleLogin}
              className="flex w-full items-center justify-center gap-3 rounded-lg border border-gray-200 bg-white px-5 py-3 text-sm font-semibold text-[#26364B] transition hover:bg-gray-50 hover:border-gray-300 cursor-pointer"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 48 48"
                className="h-5 w-5"
              >
                <path
                  fill="#EA4335"
                  d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
                  transform="translate(0 5)"
                />
                <path
                  fill="#4285F4"
                  d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.76 7.18l7.73 6C44.42 37.93 46.98 31.77 46.98 24.55z"
                />
                <path
                  fill="#FBBC05"
                  d="M10.53 28.59A14.4 14.4 0 0 1 9.75 24c0-1.59.27-3.13.76-4.59l-7.98-6.19A23.9 23.9 0 0 0 0 24c0 3.88.93 7.55 2.56 10.78l7.97-6.19z"
                  transform="translate(1)"
                />
                <path
                  fill="#34A853"
                  d="M24 48c6.48 0 11.93-2.13 15.91-5.8l-7.73-6c-2.15 1.45-4.89 2.3-8.18 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
                />
              </svg>
              Continue with Google
            </button>
          </div>
          {/* Signup Link */}
          <div className="mt-6 border-t border-gray-100 pt-6 text-center">
            <p className="text-sm text-gray-500">
              Don't have an account?{" "}
              <Link
                href="/auth/signup"
                className="font-semibold text-[#C98219] hover:underline"
              >
                Create Account
              </Link>
            </p>
          </div>
        </div>

        <p className="mt-6 text-center text-xs leading-5 text-gray-400">
          Secure access to your Orvesta Global account.
        </p>
      </div>
    </>
  );
};

export default LoginPage;
