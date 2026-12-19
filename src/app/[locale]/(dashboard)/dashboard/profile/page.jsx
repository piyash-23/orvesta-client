"use client";

import { useState, useEffect } from "react";
import {
  UserRound,
  Mail,
  Phone,
  ShieldCheck,
  CalendarDays,
  Pencil,
  Save,
  X,
  LockKeyhole,
  BadgeCheck,
  AlertCircle,
  KeyRound,
  FileText,
} from "lucide-react";

import { authClient, useSession } from "@/lib/auth-client";
import { toast } from "sonner";
import CVSection from "@/components/dashboard/users/CVSection";

export default function UserProfilePage() {
  const { data: session, isPending, error } = useSession();
  const user = session?.user;

  const [editing, setEditing] = useState(false);
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) setPhone(user.phone || "");
  }, [user?.phone]);

  const handleSave = async () => {
    const cleanPhone = phone.trim();

    if (!cleanPhone) {
      return toast.error("Phone number is required");
    }

    if (!/^\+?[0-9]{7,15}$/.test(cleanPhone)) {
      return toast.error("Please enter a valid phone number");
    }

    setLoading(true);

    try {
      const { error } = await authClient.updateUser({
        phone: cleanPhone,
      });

      if (error) throw new Error(error.message);

      await authClient.getSession();

      setEditing(false);
      toast.success("Phone number updated successfully!");
    } catch (err) {
      toast.error(err.message || "Failed to update phone");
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

  const formattedDate = user.createdAt
    ? new Date(user.createdAt).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "Not available";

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
        <div className="relative h-15 overflow-hidden bg-gradient-to-r from-[#514B9F] via-[#746CC4] to-[#B3A8E9]">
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
              <div className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-2xl border-4 border-white bg-[#EAE7FA] text-3xl font-bold text-[#5B55B3] shadow-md">
                {user.image ? (
                  <img
                    src={user.image}
                    alt={user.name}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  user.name?.charAt(0)?.toUpperCase() || "U"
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

      {/* Statistics */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <StatCard
          icon={<UserRound size={21} />}
          label="Account Type"
          value={user.role || "Regular User"}
          color="bg-[#EAE7FA] text-[#5B55B3]"
        />

        <StatCard
          icon={<ShieldCheck size={21} />}
          label="Email Status"
          value={user.emailVerified ? "Verified" : "Unverified"}
          color="bg-[#E5F4ED] text-[#399B73]"
        />

        <StatCard
          icon={<CalendarDays size={21} />}
          label="Member Since"
          value={formattedDate}
          color="bg-[#F0EDFC] text-[#897CC7]"
        />
      </div>

      {/* Personal Information */}
      <section className="overflow-hidden rounded-2xl border border-[#EAE7F7] bg-white shadow-sm">
        <div className="flex flex-col gap-3 border-b border-[#F0EDFC] px-5 py-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="font-bold text-[#39345F]">Personal Information</h3>

            <p className="mt-1 text-xs text-[#AAA6C4]">
              Your personal account details.
            </p>
          </div>

          {!editing ? (
            <button
              onClick={() => setEditing(true)}
              className="flex items-center justify-center gap-2 rounded-xl border border-[#EAE7F7] px-4 py-2.5 text-sm font-semibold text-[#5B55B3] hover:bg-[#F7F5FF]"
            >
              <Pencil size={15} />
              Edit Profile
            </button>
          ) : (
            <button
              onClick={() => {
                setEditing(false);
                setPhone(user.phone || "");
              }}
              className="flex items-center justify-center gap-2 rounded-xl border border-[#EAE7F7] px-4 py-2.5 text-sm text-[#77739F]"
            >
              <X size={15} />
              Cancel
            </button>
          )}
        </div>

        <div className="grid gap-6 p-5 sm:grid-cols-2 sm:p-6">
          <InfoField
            icon={<UserRound size={18} />}
            label="Full Name"
            value={user.name}
          />

          <InfoField
            icon={<Mail size={18} />}
            label="Email Address"
            value={user.email}
          />

          <div className="space-y-2">
            <label className="flex items-center gap-2 text-sm font-semibold text-[#514B79]">
              <Phone size={17} />
              Phone Number
            </label>

            {editing ? (
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+8801XXXXXXXXX"
                className="w-full rounded-xl border border-[#EAE7F7] bg-[#FAF9FF] px-4 py-3 text-sm outline-none focus:border-[#8B83D2] focus:ring-4 focus:ring-[#5B55B3]/10"
              />
            ) : (
              <div className="flex min-h-[46px] items-center rounded-xl border border-[#F0EDFC] bg-[#FAF9FF] px-4 text-sm text-[#77739F]">
                {user.phone || "Not added yet"}
              </div>
            )}

            {!user.phone && (
              <p className="flex items-center gap-1 text-xs text-orange-500">
                <AlertCircle size={13} />
                Phone number is not added.
              </p>
            )}
          </div>

          <InfoField
            icon={<LockKeyhole size={18} />}
            label="Account Role"
            value={user.role}
          />
        </div>

        {editing && (
          <div className="flex justify-end border-t border-[#F0EDFC] px-5 py-5 sm:px-6">
            <button
              onClick={handleSave}
              disabled={loading}
              className="flex items-center gap-2 rounded-xl bg-[#5B55B3] px-6 py-3 text-sm font-bold text-white shadow-md hover:bg-[#4F49A5] disabled:opacity-50"
            >
              <Save size={17} />
              {loading ? "Saving..." : "Save Changes"}
            </button>
          </div>
        )}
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

function StatCard({ icon, label, value, color }) {
  return (
    <div className="flex items-center gap-4 rounded-2xl border border-[#EAE7F7] bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <div className={`rounded-xl p-3 ${color}`}>{icon}</div>

      <div className="min-w-0">
        <p className="text-xs text-[#9995B7]">{label}</p>
        <p className="mt-1 truncate text-sm font-bold capitalize text-[#39345F]">
          {value}
        </p>
      </div>
    </div>
  );
}

function InfoField({ icon, label, value }) {
  return (
    <div className="space-y-2">
      <label className="flex items-center gap-2 text-sm font-semibold text-[#514B79]">
        {icon}
        {label}
      </label>

      <div className="flex min-h-[46px] items-center rounded-xl border border-[#F0EDFC] bg-[#FAF9FF] px-4 text-sm text-[#77739F]">
        {value || "Not available"}
      </div>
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
