import Link from "next/link";
import React from "react";

const SignupPage = () => {
  return (
    <>
      <div>
        {/* Heading */}
        <div className="mb-7">
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C98219]">
            Join Orvesta
          </p>

          <h2 className="text-3xl font-bold tracking-tight text-[#102746]">
            Create your account
          </h2>

          <p className="mt-3 text-sm leading-6 text-gray-500">
            Get started with Orvesta Global and stay connected with our business
            network.
          </p>
        </div>

        {/* Signup Card */}
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
          <form className="space-y-4">
            {/* Name */}
            <div>
              <label className="mb-2 block text-sm font-medium text-[#26364B]">
                Full Name
              </label>

              <input
                type="text"
                name="name"
                placeholder="Enter your full name"
                required
                className="w-full rounded-lg border border-gray-200 bg-[#FAFBFC] px-4 py-3 text-sm outline-none transition focus:border-[#C98219] focus:ring-2 focus:ring-[#C98219]/10"
              />
            </div>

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
                className="w-full rounded-lg border border-gray-200 bg-[#FAFBFC] px-4 py-3 text-sm outline-none transition focus:border-[#C98219] focus:ring-2 focus:ring-[#C98219]/10"
              />
            </div>

            {/* Password */}
            <div>
              <label className="mb-2 block text-sm font-medium text-[#26364B]">
                Password
              </label>

              <input
                type="password"
                name="password"
                placeholder="Create a password"
                required
                className="w-full rounded-lg border border-gray-200 bg-[#FAFBFC] px-4 py-3 text-sm outline-none transition focus:border-[#C98219] focus:ring-2 focus:ring-[#C98219]/10"
              />
            </div>

            {/* Confirm Password */}
            <div>
              <label className="mb-2 block text-sm font-medium text-[#26364B]">
                Confirm Password
              </label>

              <input
                type="password"
                name="confirmPassword"
                placeholder="Confirm your password"
                required
                className="w-full rounded-lg border border-gray-200 bg-[#FAFBFC] px-4 py-3 text-sm outline-none transition focus:border-[#C98219] focus:ring-2 focus:ring-[#C98219]/10"
              />
            </div>

            {/* Terms */}
            <div className="flex items-start gap-2 pt-1">
              <input
                type="checkbox"
                id="terms"
                required
                className="mt-1 h-4 w-4 accent-[#102746]"
              />

              <label
                htmlFor="terms"
                className="text-xs leading-5 text-gray-500"
              >
                I agree to the{" "}
                <Link href="/terms" className="font-medium text-[#C98219]">
                  Terms & Conditions
                </Link>{" "}
                and Privacy Policy.
              </label>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full rounded-lg bg-[#102746] px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-[#C98219]"
            >
              Create Account
            </button>
          </form>

          {/* Login Link */}
          <div className="mt-6 border-t border-gray-100 pt-6 text-center">
            <p className="text-sm text-gray-500">
              Already have an account?{" "}
              <Link
                href="/auth/login"
                className="font-semibold text-[#C98219] hover:underline"
              >
                Sign In
              </Link>
            </p>
          </div>
        </div>

        <p className="mt-5 text-center text-xs text-gray-400">
          Join us in building a better tomorrow.
        </p>
      </div>
    </>
  );
};

export default SignupPage;
