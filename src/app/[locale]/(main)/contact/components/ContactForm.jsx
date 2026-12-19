"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { useTranslations } from "next-intl";

export default function ContactForm() {
  const t = useTranslations("Contact");
  const [status, setStatus] = useState("");

  const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL;

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      division: "",
      subject: "",
      message: "",
    },
  });

  const inputClass =
    "mt-2 w-full border border-slate-200 bg-white px-4 py-3.5 text-sm text-[#10294A] outline-none transition placeholder:text-slate-400 focus:border-[#AD9253]";

  const errorClass = "mt-1.5 text-xs text-red-500";

  const onSubmit = async (data) => {
    setStatus("");

    if (!email) {
      setStatus(t("emailNotConfigured"));
      return;
    }

    const body = `
Name: ${data.name}
Email: ${data.email}
Phone: ${data.phone || "Not provided"}
Division: ${data.division || "Not specified"}

Message:
${data.message}
    `;

    const mailto = `mailto:${email}?subject=${encodeURIComponent(
      data.subject,
    )}&body=${encodeURIComponent(body)}`;

    window.location.href = mailto;

    setStatus(t("emailClientMessage"));
    reset();
  };

  return (
    <section
      id="contact-form"
      className="scroll-mt-20 bg-[#F1F5FA] py-20 md:py-28"
    >
      <div className="mx-auto grid max-w-7xl gap-14 px-6 md:grid-cols-[0.8fr_1.2fr] md:px-10 lg:gap-24">
        {/* Information */}
        <div>
          <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#AD9253]">
            {t("formEyebrow")}
          </span>

          <h2 className="mt-5 text-3xl font-semibold leading-tight sm:text-4xl">
            {t("formTitle")}
          </h2>

          <p className="mt-6 text-sm leading-7 text-slate-500">
            {t("formDescription")}
          </p>

          <div className="mt-12 border-l border-[#AD9253] pl-6">
            <h3 className="text-lg font-semibold">{t("formSideTitle")}</h3>

            <p className="mt-3 text-xs leading-7 text-slate-500">
              {t("formSideDescription")}
            </p>
          </div>

          <div className="mt-10">
            <span className="text-[10px] font-semibold uppercase tracking-widest text-[#AD9253]">
              {t("responseLabel")}
            </span>

            <p className="mt-3 text-sm leading-7 text-slate-500">
              {t("responseDescription")}
            </p>
          </div>
        </div>

        {/* Form */}
        <div className="bg-white p-6 shadow-sm sm:p-10">
          <form onSubmit={handleSubmit(onSubmit)} noValidate>
            <div className="grid gap-6 sm:grid-cols-2">
              {/* Name */}
              <div>
                <label className="text-xs font-semibold">
                  {t("nameLabel")} *
                </label>

                <input
                  {...register("name", {
                    required: t("required"),
                    minLength: {
                      value: 2,
                      message: t("nameError"),
                    },
                  })}
                  placeholder={t("namePlaceholder")}
                  className={inputClass}
                />

                {errors.name && (
                  <p className={errorClass}>{errors.name.message}</p>
                )}
              </div>

              {/* Email */}
              <div>
                <label className="text-xs font-semibold">
                  {t("emailLabel")} *
                </label>

                <input
                  type="email"
                  {...register("email", {
                    required: t("required"),
                    pattern: {
                      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                      message: t("emailError"),
                    },
                  })}
                  placeholder={t("emailPlaceholder")}
                  className={inputClass}
                />

                {errors.email && (
                  <p className={errorClass}>{errors.email.message}</p>
                )}
              </div>

              {/* Phone */}
              <div>
                <label className="text-xs font-semibold">
                  {t("phoneLabel")}
                </label>

                <input
                  type="tel"
                  {...register("phone")}
                  placeholder={t("phonePlaceholder")}
                  className={inputClass}
                />
              </div>

              {/* Division */}
              <div>
                <label className="text-xs font-semibold">
                  {t("divisionLabel")}
                </label>

                <select {...register("division")} className={inputClass}>
                  <option value="">{t("divisionPlaceholder")}</option>

                  <option value="Manpower Supply">
                    {t("divisions.manpower")}
                  </option>

                  <option value="Consulting">
                    {t("divisions.consulting")}
                  </option>

                  <option value="Trading">{t("divisions.trading")}</option>

                  <option value="Investment">
                    {t("divisions.investment")}
                  </option>

                  <option value="Contracting">
                    {t("divisions.contracting")}
                  </option>

                  <option value="Other">{t("divisions.other")}</option>
                </select>
              </div>

              {/* Subject */}
              <div className="sm:col-span-2">
                <label className="text-xs font-semibold">
                  {t("subjectLabel")} *
                </label>

                <input
                  {...register("subject", {
                    required: t("required"),
                  })}
                  placeholder={t("subjectPlaceholder")}
                  className={inputClass}
                />

                {errors.subject && (
                  <p className={errorClass}>{errors.subject.message}</p>
                )}
              </div>

              {/* Message */}
              <div className="sm:col-span-2">
                <label className="text-xs font-semibold">
                  {t("messageLabel")} *
                </label>

                <textarea
                  rows={5}
                  {...register("message", {
                    required: t("required"),
                    minLength: {
                      value: 10,
                      message: t("messageError"),
                    },
                  })}
                  placeholder={t("messagePlaceholder")}
                  className={`${inputClass} resize-y`}
                />

                {errors.message && (
                  <p className={errorClass}>{errors.message.message}</p>
                )}
              </div>
            </div>

            {status && (
              <p
                role="status"
                className="mt-5 border border-[#AD9253]/30 bg-[#F1F5FA] p-4 text-xs leading-6"
              >
                {status}
              </p>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="mt-8 flex w-full items-center justify-center gap-4 bg-[#10294A] px-7 py-4 text-[10px] font-semibold uppercase tracking-widest text-white transition hover:bg-[#AD9253] disabled:opacity-60 sm:w-auto"
            >
              {isSubmitting ? t("sending") : t("submitButton")}
              <span>↗</span>
            </button>

            <p className="mt-5 text-[10px] leading-5 text-slate-400">
              {t("privacyNote")}
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
