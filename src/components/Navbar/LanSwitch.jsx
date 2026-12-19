"use client";

import React, { useState, Suspense } from "react";
import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";

const languages = [
  { code: "en", label: "English", flag: "🇬🇧" },
  { code: "bn", label: "বাংলা", flag: "🇧🇩" },
  { code: "ar", label: "العربية", flag: "🇸🇦" },
];

const LanSwitchContent = () => {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  const [isOpen, setIsOpen] = useState(false);

  const activeLanguage =
    languages.find((lang) => lang.code === locale) || languages[0];

  const switchLang = (nextLocale) => {
    if (nextLocale === locale) {
      setIsOpen(false);
      return;
    }

    router.replace(pathname, {
      locale: nextLocale,
      scroll: false,
    });

    setIsOpen(false);
  };

  return (
    <div className="relative w-fit">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-haspopup="true"
        aria-label="Change language"
        className="group flex items-center gap-2.5 rounded-lg border border-[#d18b25]/50 bg-white px-4 py-2.5 text-sm font-medium text-[#26364b] shadow-sm transition-all duration-300 hover:border-[#d18b25] hover:bg-[#d18b25]/5"
      >
        <span className="text-lg leading-none">{activeLanguage.flag}</span>

        <span>{activeLanguage.label}</span>

        <svg
          className={`h-4 w-4 text-[#d18b25] transition-transform duration-300 ${
            isOpen ? "rotate-180" : ""
          }`}
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
        >
          <path
            d="m5 7.5 5 5 5-5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
          />

          <div className="absolute right-0 top-full z-50 mt-2 min-w-[175px] overflow-hidden rounded-xl border border-gray-200 bg-white p-1.5 shadow-xl animate-in fade-in slide-in-from-top-2 duration-200">
            <div className="px-3 py-2">
              <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-gray-400">
                Select Language
              </p>
            </div>

            {languages.map((lang) => {
              const isActive = locale === lang.code;

              return (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => switchLang(lang.code)}
                  aria-current={isActive ? "true" : undefined}
                  className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-sm transition-all duration-200 ${
                    isActive
                      ? "bg-[#d18b25]/10 font-semibold text-[#b87516]"
                      : "text-[#26364b] hover:bg-gray-50"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <span className="text-lg leading-none">{lang.flag}</span>
                    <span>{lang.label}</span>
                  </span>

                  {isActive && (
                    <svg
                      className="h-4 w-4 text-[#d18b25]"
                      viewBox="0 0 20 20"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path
                        d="m5 10 3 3 7-7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  )}
                </button>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
};

const LanSwitch = () => {
  return (
    <Suspense fallback={null}>
      <LanSwitchContent />
    </Suspense>
  );
};

export default LanSwitch;
