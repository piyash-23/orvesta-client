import { useTranslations } from "next-intl";
import React from "react";

const FutureDirection = () => {
  const t = useTranslations("futureDirection");
  return (
    <section className=" bg-[#F2F5FA]">
      <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
        <div className="relative overflow-hidden p-7 sm:p-12 md:p-16">
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full border border-[#B49751]/20" />

          <div className="relative z-10 max-w-3xl">
            <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#B49751]">
              {t("subtitle")}
            </span>

            <h2 className="mt-6 text-3xl font-bold leading-tight text-[#102747] md:text-5xl">
              {t("title")}
            </h2>

            <p className="mt-7 max-w-2xl text-sm leading-8 text-gray-600">
              {t("text1")}
            </p>

            <p className="mt-5 max-w-2xl text-sm leading-8 text-gray-600">
              {t("text2")}
            </p>

            <div className="mt-10 flex items-center gap-4">
              <div className="h-[2px] w-12 bg-[#B49751]" />
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#102747]">
                {t("foot")}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FutureDirection;
