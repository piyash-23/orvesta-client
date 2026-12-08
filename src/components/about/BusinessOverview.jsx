import { useTranslations } from "next-intl";
import Link from "next/link";
import React from "react";

const BusinessOverview = () => {
  const t = useTranslations("businessOverview");
  const areas = [
    { slug: "manpower", name: t("manpower"), label: t("manText") },
    { slug: "consulting", name: t("consulting"), label: t("consultText") },
    { slug: "trading", name: t("trading"), label: t("tradeText") },
    { slug: "investment", name: t("investment"), label: t("investText") },
    { slug: "contracting", name: t("contracting"), label: t("contractText") },
  ];
  return (
    <section className="bg-[#F2F5FA]">
      <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-24">
        <div className="grid gap-8 md:grid-cols-2 md:items-end">
          <div>
            <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#B49751]">
              {t("subtitle")}
            </span>

            <h2 className="mt-5 text-3xl font-bold text-[#102747] md:text-4xl">
              {t("title")}
            </h2>
          </div>

          <p className="text-xs leading-7 text-gray-500">{t("text")}</p>
        </div>

        <div className="mt-12 border-t border-[#102747]/15">
          {areas.map((area, index) => (
            <Link
              key={area.slug}
              href={`/about/${area.slug}`}
              className="group grid items-center gap-3 border-b border-[#102747]/15 py-6 transition hover:bg-white/70 sm:grid-cols-[55px_1fr_1fr_40px] sm:px-4"
            >
              <span className="text-xs font-semibold text-[#B49751]">
                0{index + 1}
              </span>

              <h3 className="text-lg font-bold text-[#102747] transition group-hover:text-[#B49751]">
                {area.name}
              </h3>

              <span className="text-[9px] font-semibold tracking-[0.15em] text-gray-400">
                {area.label}
              </span>

              <span className="text-xl text-[#B49751] transition-transform group-hover:translate-x-2">
                →
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BusinessOverview;
