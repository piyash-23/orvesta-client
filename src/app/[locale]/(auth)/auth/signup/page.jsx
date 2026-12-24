"use client";

import Link from "next/link";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff } from "lucide-react";
import { signUp, signIn, authClient } from "@/lib/auth-client";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { compressProfileImage } from "@/lib/image-compression";

const signupSchema = z
  .object({
    name: z.string().trim().min(2, "Name must be at least 2 characters"),

    email: z
      .string()
      .trim()
      .min(1, "Email is required")
      .email("Please enter a valid email"),

    phone: z
      .string()
      .trim()
      .min(1, "Phone number is required")
      .regex(/^\+?[0-9\s()-]{7,20}$/, "Please enter a valid phone number"),

    password: z.string().min(8, "Password must be at least 8 characters"),

    confirmPassword: z.string().min(1, "Please confirm your password"),

    terms: z.boolean().refine((value) => value === true, {
      message: "You must accept the Terms & Conditions",
    }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

const SignupPage = () => {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      password: "",
      confirmPassword: "",
      terms: false,
    },
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [profileImage, setProfileImage] = useState(null);
  const [previewImage, setPreviewImage] = useState("");
  const [compressing, setCompressing] = useState(false);

  // image handling
  const handleImageChange = async (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    try {
      setCompressing(true);

      const compressed = await compressProfileImage(file);

      setProfileImage(compressed);
      setPreviewImage(URL.createObjectURL(compressed));

      toast.success(
        `Photo compressed: ${(compressed.size / 1024).toFixed(1)} KB`,
      );
    } catch (error) {
      toast.error(error.message || "Image compression failed");
    } finally {
      setCompressing(false);
    }
  };
  // form submission

  const onSubmit = async (data) => {
    if (compressing) {
      return toast.error("Please wait for image compression");
    }

    const { confirmPassword, terms, ...signupData } = data;

    try {
      // Step 1: Create account

      const result = await signUp.email({
        name: signupData.name,
        email: signupData.email,
        password: signupData.password,
        phone: signupData.phone,
      });

      console.log("SIGNUP RESULT:", result);

      if (result?.error) {
        // console.error("BETTER AUTH ERROR:", {
        //   code: result.error.code,
        //   message: result.error.message,
        //   status: result.error.status,
        //   statusText: result.error.statusText,
        // });

        toast.error(result.error.message || "Signup failed");
        return;
      }

      // Step 2: Upload profile photo

      if (profileImage) {
        try {
          const sessionResult = await authClient.getSession();

          if (!sessionResult?.data?.user) {
            throw new Error("User session not found");
          }

          const formData = new FormData();
          formData.append("photo", profileImage);

          const response = await fetch("/api/profile-image", {
            method: "POST",
            credentials: "same-origin",
            body: formData,
          });

          // Read response as text first
          const responseText = await response.text();

          // console.log("UPLOAD STATUS:", response.status);
          // console.log("UPLOAD RESPONSE:", responseText);

          let uploadResult;

          try {
            uploadResult = JSON.parse(responseText);
          } catch {
            throw new Error(
              `Invalid server response: ${responseText.slice(0, 200)}`,
            );
          }

          if (!response.ok) {
            throw new Error(
              uploadResult.message || "Profile image upload failed",
            );
          }

          toast.success("Profile picture uploaded successfully!");
        } catch (error) {
          console.error("Image upload error:", error);

          toast.error(error.message || "Image upload failed");
        }
      }

      // Step 3: Redirect
      router.replace("/");
    } catch (error) {
      console.error("Signup error:", error);
      toast.error(error.message || "Something went wrong during signup");
    }
  };

  // google signup
  const handleGoogleSignup = async () => {
    try {
      await signIn.social({
        provider: "google",
        callbackURL: "/",
      });
    } catch (error) {
      toast.error(error.message || "Google sign-in failed!");
    }
  };

  const inputClass = (error) =>
    `w-full rounded-lg border ${
      error ? "border-red-500" : "border-gray-200"
    } bg-[#FAFBFC] px-4 py-3 text-sm outline-none transition focus:border-[#C98219] focus:ring-2 focus:ring-[#C98219]/10`;

  const errorMessage = (error) =>
    error && <p className="mt-1 text-xs text-red-500">{error.message}</p>;

  return (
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
        {/* Profile Photo */}
        <div className="mb-6 flex flex-col items-center">
          <label className="mb-3 text-sm font-medium text-[#26364B]">
            Profile Photo
          </label>

          <label className="relative flex h-24 w-24 cursor-pointer items-center justify-center overflow-hidden rounded-full border-2 border-dashed border-gray-300 bg-gray-50 hover:border-[#C98219]">
            {previewImage ? (
              <img
                src={previewImage}
                alt="Profile preview"
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="text-center">
                <span className="text-2xl">+</span>
                <p className="text-[10px] text-gray-500">Add Photo</p>
              </div>
            )}

            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="hidden"
            />
          </label>

          <p className="mt-2 text-xs text-gray-400">
            {compressing
              ? "Compressing photo..."
              : profileImage
                ? `${(profileImage.size / 1024).toFixed(1)} KB`
                : "Optional · Automatically compressed"}
          </p>
        </div>

        {/* Google Signup */}
        <button
          type="button"
          onClick={handleGoogleSignup}
          className="flex w-full items-center justify-center gap-3 rounded-lg border border-gray-200 bg-white px-5 py-3 text-sm font-semibold text-[#26364B] transition hover:bg-gray-50 cursor-pointer"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 48 48"
            className="h-5 w-5"
          >
            <path
              fill="#FFC107"
              d="M43.6 20.5H42V20H24v8h11.3A12 12 0 1 1 32 15.2l5.7-5.7A20 20 0 1 0 44 24c0-1.2-.1-2.4-.4-3.5Z"
            />
            <path
              fill="#FF3D00"
              d="m6.3 14.7 6.6 4.8A12 12 0 0 1 32 15.2l5.7-5.7A20 20 0 0 0 6.3 14.7Z"
            />
            <path
              fill="#4CAF50"
              d="M24 44a20 20 0 0 0 13.7-5.4l-6.3-5.3A12 12 0 0 1 12.9 28l-6.6 5A20 20 0 0 0 24 44Z"
            />
            <path
              fill="#1976D2"
              d="M43.6 20.5H42V20H24v8h11.3a12 12 0 0 1-4 5.3l6.3 5.3A20 20 0 0 0 44 24c0-1.2-.1-2.4-.4-3.5Z"
            />
          </svg>
          Continue with Google
        </button>

        {/* Divider */}
        <div className="my-6 flex items-center gap-4">
          <div className="h-px flex-1 bg-gray-200" />
          <span className="text-xs text-gray-400">OR SIGN UP WITH EMAIL</span>
          <div className="h-px flex-1 bg-gray-200" />
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* Name */}
          <div>
            <label className="mb-2 block text-sm font-medium text-[#26364B]">
              Full Name
            </label>

            <input
              type="text"
              placeholder="Enter your full name"
              {...register("name")}
              className={inputClass(errors.name)}
            />

            {errorMessage(errors.name)}
          </div>

          {/* Email */}
          <div>
            <label className="mb-2 block text-sm font-medium text-[#26364B]">
              Email Address
            </label>

            <input
              type="email"
              placeholder="you@example.com"
              {...register("email")}
              className={inputClass(errors.email)}
            />

            {errorMessage(errors.email)}
          </div>

          {/* Phone */}
          <div>
            <label className="mb-2 block text-sm font-medium text-[#26364B]">
              Phone
            </label>

            <input
              type="tel"
              placeholder="+880 1234567890"
              {...register("phone")}
              className={inputClass(errors.phone)}
            />

            {errorMessage(errors.phone)}
          </div>

          {/* Password */}
          <div>
            <label className="mb-2 block text-sm font-medium text-[#26364B]">
              Password
            </label>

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

            {errorMessage(errors.password)}
          </div>

          {/* Confirm Password */}
          <div>
            <label className="mb-2 block text-sm font-medium text-[#26364B]">
              Confirm Password
            </label>

            <div className="relative">
              <input
                type={showConfirmPassword ? "text" : "password"}
                placeholder="Confirm your password"
                {...register("confirmPassword")}
                className={`${inputClass(errors.confirmPassword)} pr-16`}
              />

              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-medium text-[#C98219] hover:underline"
              >
                {showConfirmPassword ? <EyeOff /> : <Eye />}
              </button>
            </div>

            {errorMessage(errors.confirmPassword)}
          </div>

          {/* Terms */}
          <div className="pt-1">
            <div className="flex items-start gap-2">
              <input
                type="checkbox"
                id="terms"
                {...register("terms")}
                className="mt-1 h-4 w-4 accent-[#102746]"
              />

              <label
                htmlFor="terms"
                className="text-xs leading-5 text-gray-500"
              >
                I agree to the{" "}
                <Link
                  href="/terms"
                  className="font-medium text-[#C98219] hover:underline"
                >
                  Terms & Conditions
                </Link>{" "}
                and Privacy Policy.
              </label>
            </div>

            {errorMessage(errors.terms)}
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-lg bg-[#102746] px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-[#C98219] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? "Creating Account..." : "Create Account"}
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
  );
};

export default SignupPage;
