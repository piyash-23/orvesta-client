"use client";

import { useRef, useState, useEffect } from "react";

import {
  FileText,
  Upload,
  Download,
  Trash2,
  CloudUpload,
  RefreshCw,
  CheckCircle2,
  File,
  ShieldCheck,
  AlertCircle,
} from "lucide-react";

import { toast } from "sonner";
import { apiFetch } from "@/lib/api";

const API_URL = process.env.NEXT_PUBLIC_SERVER_URL || "";

export default function CVSection() {
  const fileInputRef = useRef(null);

  const [cv, setCv] = useState(null);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [downloading, setDownloading] = useState(false);

  // Load existing CV

  const fetchCV = async () => {
    try {
      setLoading(true);

      const data = await apiFetch("/api/profile");

      setCv(data.cv || null);
    } catch (error) {
      toast.error(error.message || "Unable to load CV");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCV();
  }, []);

  // Upload CV
  const handleUpload = async (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    const allowedTypes = [
      "application/pdf",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ];

    if (!allowedTypes.includes(file.type)) {
      toast.error("Only PDF, DOC and DOCX files are allowed");
      e.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error("Maximum CV size is 5 MB");
      e.target.value = "";
      return;
    }

    const formData = new FormData();
    formData.append("cv", file);

    try {
      setUploading(true);

      const data = await apiFetch("/api/profile/cv", {
        method: "POST",
        body: formData,
      });

      setCv(data.cv);

      toast.success("CV uploaded successfully!");
    } catch (error) {
      toast.error(error.message || "Failed to upload CV");
    } finally {
      setUploading(false);

      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  };

  // Download CV
  const handleDownload = async () => {
    try {
      setDownloading(true);

      const data = await apiFetch("/api/profile/cv/download");

      if (!data.url) {
        throw new Error("Download URL not found");
      }

      const link = document.createElement("a");

      link.href = data.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";

      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (error) {
      toast.error(error.message || "Failed to download CV");
    } finally {
      setDownloading(false);
    }
  };

  // Delete CV
  const handleDelete = async () => {
    const confirmed = window.confirm(
      "Are you sure you want to delete your CV?",
    );

    if (!confirmed) return;

    try {
      setDeleting(true);

      await apiFetch("/api/profile/cv", {
        method: "DELETE",
      });

      setCv(null);

      toast.success("CV deleted successfully!");
    } catch (error) {
      toast.error(error.message || "Failed to delete CV");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <section className="overflow-hidden rounded-2xl border border-[#EAE7F7] bg-white shadow-sm">
      {/* Header */}
      <div className="border-b border-[#F0EDFC] px-5 py-5 sm:px-6">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EAE7FA] text-[#5B55B3]">
            <FileText size={22} />
          </div>

          <div>
            <h3 className="font-bold text-[#39345F]">My Resume / CV</h3>

            <p className="mt-1 text-xs text-[#AAA6C4]">
              Upload and manage your professional CV.
            </p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 sm:p-6">
        {loading ? (
          <div className="flex items-center justify-center gap-3 py-10">
            <RefreshCw size={20} className="animate-spin text-[#5B55B3]" />

            <span className="text-sm text-[#9691B9]">Loading CV...</span>
          </div>
        ) : cv ? (
          /* Uploaded CV */
          <div className="rounded-2xl border border-[#EAE7F7] bg-[#FAF9FF] p-4 sm:p-5">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#EAE7FA] text-[#5B55B3]">
                  <File size={25} />
                </div>

                <div className="min-w-0">
                  <p className="truncate text-sm font-bold text-[#39345F]">
                    {cv.fileName}
                  </p>

                  <p className="mt-1 text-xs text-[#AAA6C4]">
                    {cv.size
                      ? `${(cv.size / (1024 * 1024)).toFixed(2)} MB`
                      : "CV uploaded"}
                    {" · "}
                    {cv.uploadedAt
                      ? new Date(cv.uploadedAt).toLocaleDateString()
                      : "Uploaded"}
                  </p>

                  <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#399B73]">
                    <CheckCircle2 size={13} />
                    Uploaded successfully
                  </span>
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={handleDownload}
                  disabled={downloading}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#5B55B3] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#4F49A5] disabled:opacity-50 sm:flex-none"
                >
                  {downloading ? (
                    <RefreshCw size={15} className="animate-spin" />
                  ) : (
                    <Download size={15} />
                  )}

                  {downloading ? "Loading..." : "Download"}
                </button>

                <button
                  onClick={handleDelete}
                  disabled={deleting}
                  className="flex items-center justify-center gap-2 rounded-xl border border-red-100 bg-red-50 px-3 py-2.5 text-xs font-semibold text-red-500 transition hover:bg-red-100 disabled:opacity-50"
                >
                  {deleting ? (
                    <RefreshCw size={15} className="animate-spin" />
                  ) : (
                    <Trash2 size={15} />
                  )}

                  {deleting ? "Deleting..." : "Delete"}
                </button>
              </div>
            </div>
          </div>
        ) : (
          /* Empty State */
          <div className="rounded-2xl border-2 border-dashed border-[#DCD7F2] bg-[#FAF9FF] px-5 py-10 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#EAE7FA] text-[#5B55B3]">
              <CloudUpload size={30} />
            </div>

            <h4 className="mt-4 font-bold text-[#39345F]">Upload Your CV</h4>

            <p className="mx-auto mt-2 max-w-sm text-xs leading-6 text-[#AAA6C4]">
              Upload your latest resume to keep your professional information
              updated.
            </p>

            <div className="mt-4 flex items-center justify-center gap-1 text-xs text-[#AAA6C4]">
              <AlertCircle size={13} />
              No CV uploaded yet
            </div>
          </div>
        )}

        {/* File Input */}
        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf,.doc,.docx"
          onChange={handleUpload}
          className="hidden"
        />

        {/* Upload Button */}
        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-semibold text-[#77739F]">
              Supported formats: PDF, DOC, DOCX
            </p>

            <p className="mt-1 text-xs text-[#AAA6C4]">
              Maximum file size: 5 MB
            </p>
          </div>

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            disabled={uploading || loading}
            className="flex items-center justify-center gap-2 rounded-xl bg-[#5B55B3] px-5 py-3 text-sm font-bold text-white shadow-md transition hover:bg-[#4F49A5] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {uploading ? (
              <>
                <RefreshCw size={17} className="animate-spin" />
                Uploading...
              </>
            ) : (
              <>
                <Upload size={17} />
                {cv ? "Replace CV" : "Upload CV"}
              </>
            )}
          </button>
        </div>

        {/* Security Info */}
        <div className="mt-5 flex items-start gap-2 rounded-xl bg-[#F0EDFC] p-3">
          <ShieldCheck size={17} className="mt-0.5 shrink-0 text-[#5B55B3]" />

          <p className="text-xs leading-5 text-[#77739F]">
            Your CV is securely stored in Cloudflare R2. Your download link is
            generated through the backend for authenticated access.
          </p>
        </div>
      </div>
    </section>
  );
}
