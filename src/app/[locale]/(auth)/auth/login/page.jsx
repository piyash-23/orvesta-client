import Link from "next/link";
import React from "react";

const LoginPage = () => {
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
          <form className="space-y-5">
            {/* Email */}
            <div>
              <label className="mb-2 block text-sm font-medium text-[#26364B]">
                Email Address
              </label>

              <input
                type="email"
                name="email"
                placeholder="you@example.com"
                required
                className="w-full rounded-lg border border-gray-200 bg-[#FAFBFC] px-4 py-3 text-sm outline-none transition placeholder:text-gray-400 focus:border-[#C98219] focus:ring-2 focus:ring-[#C98219]/10"
              />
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

              <input
                type="password"
                name="password"
                placeholder="Enter your password"
                required
                className="w-full rounded-lg border border-gray-200 bg-[#FAFBFC] px-4 py-3 text-sm outline-none transition placeholder:text-gray-400 focus:border-[#C98219] focus:ring-2 focus:ring-[#C98219]/10"
              />
            </div>

            {/* Remember Me */}
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="remember"
                className="h-4 w-4 accent-[#102746]"
              />
              <label htmlFor="remember" className="text-xs text-gray-500">
                Remember me
              </label>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full rounded-lg bg-[#102746] px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-[#C98219]"
            >
              Sign In
            </button>
          </form>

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
