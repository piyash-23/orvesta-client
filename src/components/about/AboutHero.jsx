import { useTranslations } from "next-intl";
import Link from "next/link";
import React from "react";

const AboutHero = () => {
  const t = useTranslations("aboutHero");

  return (
    <section className="overflow-hidden bg-[#F2F5FA]">
      <div className="mx-auto max-w-6xl px-5 pb-16 pt-14 md:px-8 md:pb-24 md:pt-20">
        <div className="mb-12 flex items-center gap-3 text-[10px] uppercase tracking-widest text-gray-500">
          <Link href="/" className="hover:text-[#B49751]">
            {t("home")}
          </Link>
          <span>/</span>
          <span className="text-[#B49751]">{t("about")}</span>
        </div>

        <div className="grid gap-10 lg:grid-cols-[1.3fr_0.7fr] lg:items-end">
          <div>
            <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#B49751]">
              {t("subtitle")}
            </span>

            <h1 className="mt-6 max-w-3xl text-4xl font-bold leading-[1.15] tracking-tight text-[#102747] sm:text-5xl md:text-6xl">
              {t("titleBlack")}
              <span className="block font-normal text-[#B49751]">
                {t("titleColor")}
              </span>
            </h1>
          </div>

          <div className="lg:pb-2">
            <p className="text-sm leading-8 text-gray-600">{t("text")}</p>

            <Link
              href="#company-story"
              className="mt-7 inline-flex items-center gap-3 border-b border-[#B49751] pb-2 text-[10px] font-bold uppercase tracking-widest text-[#102747]"
            >
              {t("btn")}
              <span>↓</span>
            </Link>
          </div>
        </div>

        <div className="relative mt-14 overflow-hidden bg-[#102747] px-6 py-12 sm:px-12 md:py-16">
          <div className="absolute -right-10 -top-20 h-64 w-64 rounded-full border border-white/10" />
          <div className="absolute -right-4 -top-14 h-48 w-48 rounded-full border border-[#C5A34A]/30" />

          <div className="relative z-10 max-w-2xl">
            <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#C5A34A]">
              {t("identity")}
            </span>

            <h2 className="mt-5 text-2xl font-bold leading-snug text-white md:text-4xl">
              {t("idenTitle")}
            </h2>

            <p className="mt-5 max-w-xl text-xs leading-7 text-white/65">
              {t("idenText")}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutHero;
