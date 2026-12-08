import { useTranslations } from "next-intl";
import React from "react";

const CompanyPhilosophy = () => {
  const t = useTranslations("companyPhilosophy");
  const principles = [
    {
      number: "01",
      title: t("trust"),
      text: t("trustText"),
    },
    {
      number: "02",
      title: t("responsible"),
      text: t("responsibleText"),
    },
    {
      number: "03",
      title: t("long"),
      text: t("longText"),
    },
    {
      number: "04",
      title: t("integrity"),
      text: t("integrityText"),
    },
  ];
  return (
    <section className="bg-[#F2F5FA]">
      <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="lg:sticky lg:top-24 lg:self-start">
            <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#B49751]">
              {t("subtitle")}
            </span>

            <h2 className="mt-5 text-3xl font-bold leading-tight text-[#102747] md:text-4xl">
              {t("title")}
            </h2>

            <p className="mt-6 max-w-sm text-sm leading-8 text-gray-500">
              {t("text")}
            </p>
          </div>

          <div className="divide-y divide-[#102747]/10 border-t border-[#102747]/10">
            {principles.map((item) => (
              <div
                key={item.number}
                className="grid gap-4 py-7 sm:grid-cols-[60px_1fr]"
              >
                <span className="text-xs font-semibold tracking-widest text-[#B49751]">
                  {item.number}
                </span>

                <div>
                  <h3 className="text-lg font-bold text-[#102747]">
                    {item.title}
                  </h3>

                  <p className="mt-3 max-w-lg text-xs leading-7 text-gray-500">
                    {item.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CompanyPhilosophy;
