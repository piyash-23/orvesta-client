"use client";

import { useState, useEffect } from "react";
import {
  UserRound,
  Mail,
  Phone,
  LockKeyhole,
  BadgeCheck,
  KeyRound,
  Camera,
  Pencil,
  Save,
  X,
} from "lucide-react";

import { compressProfileImage } from "@/lib/image-compression";
import { authClient, useSession } from "@/lib/auth-client";
import { toast } from "sonner";
import CVSection from "@/components/dashboard/users/CVSection";

export default function UserProfilePage() {
  const { data: session, isPending, error } = useSession();
  const user = session?.user;

  const [editing, setEditing] = useState(false);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  const [profileImage, setProfileImage] = useState(null);
  const [previewImage, setPreviewImage] = useState("");

  const [loading, setLoading] = useState(false);
  const [compressing, setCompressing] = useState(false);

  useEffect(() => {
    if (user) {
      setName(user.name || "");
      setPhone(user.phone || "");
      setPreviewImage(user.image || "");
    }
  }, [user?.name, user?.phone, user?.image]);

  const handleEdit = () => {
    setName(user.name || "");
    setPhone(user.phone || "");
    setPreviewImage(user.image || "");
    setProfileImage(null);
    setEditing(true);
  };

  const handleCancel = () => {
    setName(user.name || "");
    setPhone(user.phone || "");
    setPreviewImage(user.image || "");
    setProfileImage(null);
    setEditing(false);
  };

  const handleImageChange = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      return toast.error("Please select a valid image");
    }

    if (file.size > 10 * 1024 * 1024) {
      return toast.error("Image must be smaller than 10 MB");
    }

    try {
      setCompressing(true);

      const compressed = await compressProfileImage(file, 30);

      setProfileImage(compressed);

      setPreviewImage(URL.createObjectURL(compressed));

      toast.success(
        `Image compressed to ${(compressed.size / 1024).toFixed(1)} KB`,
      );
    } catch (err) {
      toast.error(err.message || "Image compression failed");
    } finally {
      setCompressing(false);
    }
  };

  const handleSave = async () => {
    const cleanName = name.trim();
    const cleanPhone = phone.trim();

    if (cleanName.length < 2) {
      return toast.error("Name must be at least 2 characters");
    }

    if (!cleanPhone || !/^\+?[0-9]{7,15}$/.test(cleanPhone)) {
      return toast.error("Please enter a valid phone number");
    }

    if (compressing) {
      return toast.error("Please wait for image compression");
    }

    setLoading(true);

    try {
      let imageUrl = user.image || "";

      // Upload profile image
      if (profileImage) {
        const formData = new FormData();
        formData.append("photo", profileImage);

        const response = await fetch("/api/profile-image", {
          method: "POST",
          body: formData,
        });

        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.message || "Image upload failed");
        }

        imageUrl = result.imageUrl;
      }
      const updateData = {
        name: cleanName,
        phone: cleanPhone,
      };
      const { error } = await authClient.updateUser(updateData);

      if (error) {
        throw new Error(error.message);
      }

      await authClient.getSession();

      setProfileImage(null);
      setEditing(false);

      toast.success("Profile updated successfully!");
    } catch (err) {
      console.error(err);
      toast.error(err.message || "Profile update failed");
    } finally {
      setLoading(false);
    }
  };

  if (isPending) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center text-[#5B55B3]">
        Loading profile...
      </div>
    );
  }

  if (error || !user) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center text-red-500">
        Please login to view your profile.
      </div>
    );
  }

  return (
    <div className="min-h-screen space-y-6 bg-[#F7F6FC] p-4 sm:p-6 lg:p-8">
      {/* Header */}
      <div>
        <p className="mb-2 text-xs font-semibold text-[#AAA5C9]">
          Dashboard / My Profile
        </p>

        <h1 className="text-2xl font-bold text-[#39345F] sm:text-3xl">
          My Profile
        </h1>

        <p className="mt-2 text-sm text-[#9995B7]">
          Manage your personal information and account settings.
        </p>
      </div>

      {/* Profile Hero */}
      <section className="overflow-hidden rounded-2xl border border-[#EAE7F7] bg-white shadow-sm">
        <div className="relative h-20 overflow-hidden bg-gradient-to-r from-[#514B9F] via-[#746CC4] to-[#B3A8E9]">
          <div className="absolute -right-12 -top-24 h-52 w-52 rounded-full border-[28px] border-white/10" />

          <div className="absolute bottom-4 left-6 text-white">
            <p className="text-xs font-medium tracking-wider text-white/80">
              PERSONAL ACCOUNT
            </p>
          </div>
        </div>

        <div className="px-5 pb-6 sm:px-7">
          <div className="-mt-1 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex flex-wrap items-end gap-4">
              {/* Profile Picture */}
              <div className="group relative flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-2xl border-4 border-white bg-[#EAE7FA] text-3xl font-bold text-[#5B55B3] shadow-md">
                {previewImage ? (
                  <img
                    src={previewImage}
                    alt={user.name}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  user.name?.charAt(0)?.toUpperCase() || "U"
                )}

                {editing && (
                  <label className="absolute inset-0 flex cursor-pointer flex-col items-center justify-center gap-1 bg-black/50 text-white transition hover:bg-black/60">
                    {compressing ? (
                      <span className="text-xs">Processing...</span>
                    ) : (
                      <>
                        <Camera size={22} />
                        <span className="text-[10px] font-semibold">
                          Change Photo
                        </span>
                      </>
                    )}

                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      onChange={handleImageChange}
                      disabled={compressing || loading}
                      className="hidden"
                    />
                  </label>
                )}
              </div>

              <div className="pb-1">
                <h2 className="text-xl font-bold text-[#39345F]">
                  {user.name}
                </h2>

                <p className="text-sm text-[#9995B7]">{user.email}</p>
              </div>
            </div>

            <span className="w-fit rounded-full bg-[#F0EDFC] px-4 py-2 text-xs font-bold capitalize text-[#5B55B3]">
              {user.role || "User"}
            </span>
          </div>
        </div>
      </section>

      {/* Personal Information */}
      <section className="rounded-2xl border border-[#EAE7F7] bg-white p-5 shadow-sm sm:p-6">
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="font-bold text-[#39345F]">Personal Information</h3>

            <p className="mt-1 text-sm text-[#AAA6C4]">
              Update your personal details.
            </p>
          </div>

          {!editing ? (
            <button
              onClick={handleEdit}
              className="flex items-center justify-center gap-2 rounded-xl bg-[#5B55B3] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#494397]"
            >
              <Pencil size={16} />
              Edit Profile
            </button>
          ) : (
            <div className="flex gap-2">
              <button
                onClick={handleCancel}
                disabled={loading}
                className="flex items-center gap-2 rounded-xl border border-[#EAE7F7] px-4 py-2.5 text-sm font-semibold text-[#77739F] transition hover:bg-[#F7F6FC] disabled:opacity-50"
              >
                <X size={16} />
                Cancel
              </button>

              <button
                onClick={handleSave}
                disabled={loading || compressing}
                className="flex items-center gap-2 rounded-xl bg-[#5B55B3] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#494397] disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Save size={16} />
                {loading ? "Saving..." : "Save Changes"}
              </button>
            </div>
          )}
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          {/* Full Name */}
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-sm font-semibold text-[#514B79]">
              <UserRound size={18} />
              Full Name
            </label>

            {editing ? (
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your full name"
                disabled={loading}
                className="w-full rounded-xl border border-[#EAE7F7] bg-[#FAF9FF] px-4 py-3 text-sm text-[#39345F] outline-none transition focus:border-[#5B55B3] focus:ring-2 focus:ring-[#5B55B3]/10"
              />
            ) : (
              <InfoField value={user.name} />
            )}
          </div>

          {/* Email */}
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-sm font-semibold text-[#514B79]">
              <Mail size={18} />
              Email Address
            </label>

            <InfoField value={user.email} />
            <p className="text-xs text-[#AAA6C4]">
              Email cannot be changed here.
            </p>
          </div>

          {/* Phone */}
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-sm font-semibold text-[#514B79]">
              <Phone size={18} />
              Phone Number
            </label>

            {editing ? (
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+8801XXXXXXXXX"
                disabled={loading}
                className="w-full rounded-xl border border-[#EAE7F7] bg-[#FAF9FF] px-4 py-3 text-sm text-[#39345F] outline-none transition focus:border-[#5B55B3] focus:ring-2 focus:ring-[#5B55B3]/10"
              />
            ) : (
              <InfoField value={user.phone} />
            )}
          </div>

          {/* Role */}
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-sm font-semibold text-[#514B79]">
              <LockKeyhole size={18} />
              Account Role
            </label>

            <InfoField value={user.role} />
          </div>
        </div>
      </section>

      {/* CV Section */}
      <CVSection />

      {/* Account Verification */}
      <section className="rounded-2xl border border-[#EAE7F7] bg-white p-5 shadow-sm sm:p-6">
        <h3 className="font-bold text-[#39345F]">Account Verification</h3>

        <p className="mt-1 text-sm text-[#AAA6C4]">
          Keep your account information verified.
        </p>

        <div className="mt-5 space-y-3">
          <VerificationItem
            icon={<Mail size={19} />}
            title="Email Verification"
            description={user.email}
            verified={user.emailVerified}
          />

          <VerificationItem
            icon={<Phone size={19} />}
            title="Phone Verification"
            description={user.phone || "Add your phone number"}
            verified={false}
          />
        </div>
      </section>

      {/* Security */}
      <section className="rounded-2xl border border-[#EAE7F7] bg-white p-5 shadow-sm sm:p-6">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-[#F0EDFC] p-3 text-[#5B55B3]">
            <KeyRound size={21} />
          </div>

          <div>
            <h3 className="font-bold text-[#39345F]">Account Security</h3>

            <p className="text-sm text-[#AAA6C4]">
              Manage your account security and authentication.
            </p>
          </div>
        </div>

        <div className="mt-5 flex flex-col gap-3 rounded-xl bg-[#FAF9FF] p-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold text-[#514B79]">
              Google Authentication
            </p>

            <p className="mt-1 text-xs text-[#AAA6C4]">
              Your account is connected with Google.
            </p>
          </div>

          <span className="flex w-fit items-center gap-1.5 rounded-full bg-[#E5F4ED] px-3 py-2 text-xs font-semibold text-[#399B73]">
            <BadgeCheck size={14} />
            Connected
          </span>
        </div>
      </section>
    </div>
  );
}

function InfoField({ value }) {
  return (
    <div className="flex min-h-[46px] items-center rounded-xl border border-[#F0EDFC] bg-[#FAF9FF] px-4 text-sm text-[#77739F]">
      {value || "Not available"}
    </div>
  );
}

function VerificationItem({ icon, title, description, verified }) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-xl border border-[#F0EDFC] p-4">
      <div className="flex min-w-0 items-center gap-3">
        <div className="rounded-xl bg-[#F0EDFC] p-3 text-[#5B55B3]">{icon}</div>

        <div className="min-w-0">
          <p className="text-sm font-semibold text-[#514B79]">{title}</p>

          <p className="truncate text-xs text-[#AAA6C4]">{description}</p>
        </div>
      </div>

      <span
        className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold ${
          verified
            ? "bg-[#E5F4ED] text-[#399B73]"
            : "bg-[#FFF0E7] text-[#DC8B50]"
        }`}
      >
        {verified ? "Verified" : "Unverified"}
      </span>
    </div>
  );
}
