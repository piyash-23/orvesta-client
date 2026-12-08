import { useTranslations } from "next-intl";
import React from "react";

const CompanyStory = () => {
  const t = useTranslations("companyStory");
  return (
    <section id="company-story" className="bg-white">
      <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
        <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr]">
          <div>
            <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#B49751]">
              {t("subtitle")}
            </span>

            <h2 className="mt-5 text-3xl font-bold leading-tight text-[#102747] md:text-4xl">
              {t("title")}
            </h2>

            <div className="mt-8 h-[2px] w-16 bg-[#B49751]" />
          </div>

          <div className="space-y-6">
            <p className="text-base font-medium leading-8 text-[#102747] md:text-lg">
              {t("titleText")}
            </p>

            <p className="text-sm leading-8 text-gray-500">{t("text1")}</p>

            <p className="text-sm leading-8 text-gray-500">{t("text2")}</p>

            <p className="text-sm leading-8 text-gray-500">{t("text3")}</p>
          </div>
        </div>

        <div className="mt-20 grid gap-6 border-y border-[#102747]/10 py-10 sm:grid-cols-3">
          {[
            {
              title: t("one"),
              text: t("oneText"),
            },
            {
              title: t("shared"),
              text: t("sharedText"),
            },
            {
              title: t("outlook"),
              text: t("outlookText"),
            },
          ].map((item) => (
            <div key={item.title}>
              <h3 className="text-base font-bold text-[#102747]">
                {item.title}
              </h3>
              <p className="mt-3 text-xs leading-7 text-gray-500">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CompanyStory;
