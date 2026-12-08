import { useTranslations } from "next-intl";
import React from "react";

const CorporateIdentity = () => {
  const t = useTranslations("corporateIdentity");
  const areas = [
    t("manpower"),
    t("consulting"),
    t("trading"),
    t("investment"),
    t("contracting"),
  ];
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
        <div className="max-w-2xl">
          <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#B49751]">
            {t("subtitle")}
          </span>

          <h2 className="mt-5 text-3xl font-bold leading-tight text-[#102747] md:text-4xl">
            {t("titleBlack")}
            <span className="block text-[#B49751]">{t("titleColor")}</span>
          </h2>

          <p className="mt-5 text-sm leading-8 text-gray-500">{t("text")}</p>
        </div>

        <div className="mt-14 overflow-hidden border border-[#102747]/10">
          <div className="bg-[#102747] px-6 py-12 text-center md:py-16">
            <p className="text-[10px] uppercase tracking-[0.3em] text-[#C5A34A]">
              Corporate Organization
            </p>

            <h3 className="mt-4 text-3xl font-bold tracking-wide text-white md:text-5xl">
              ORVESTA
            </h3>

            <p className="mt-2 text-[10px] tracking-[0.35em] text-white/60">
              GLOBAL COMPANY
            </p>

            <div className="mx-auto mt-6 h-[2px] w-16 bg-[#C5A34A]" />

            <p className="mt-5 text-xs text-white/65">
              A Unified Corporate Identity
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-5">
            {areas.map((area, index) => (
              <div
                key={area}
                className="border-b border-r border-[#102747]/10 px-4 py-8 text-center last:border-r-0"
              >
                <span className="text-[10px] tracking-widest text-[#B49751]">
                  0{index + 1}
                </span>

                <h4 className="mt-3 text-xs font-bold text-[#102747]">
                  {area}
                </h4>
              </div>
            ))}
          </div>
        </div>

        <p className="mt-6 text-center text-[10px] leading-6 text-gray-400">
          Explore individual business areas to learn more about their activities
          and scope.
        </p>
      </div>
    </section>
  );
};

export default CorporateIdentity;
