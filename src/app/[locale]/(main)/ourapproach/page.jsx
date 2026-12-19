import Link from "next/link";
import { useTranslations } from "next-intl";

export default function OurApproachPage() {
  const t = useTranslations("OurApproach");

  const steps = t.raw("steps");
  const principles = t.raw("principles");
  const stages = t.raw("stages");

  return (
    <main className="overflow-hidden bg-white text-[#10294A]">
      {/* Hero Section */}
      <section className="relative bg-[#F1F5FA]">
        <div className="mx-auto grid min-h-[500px] max-w-7xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:px-10 lg:py-28">
          <div>
            <span className="mb-5 block text-[11px] font-semibold uppercase tracking-[0.25em] text-[#AD9253]">
              {t("eyebrow")}
            </span>

            <h1 className="max-w-xl text-4xl font-semibold leading-[1.15] tracking-tight sm:text-5xl lg:text-[64px]">
              {t("heroTitle")}
              <span className="block text-[#AD9253]">{t("heroHighlight")}</span>
            </h1>

            <p className="mt-7 max-w-lg text-sm leading-7 text-slate-500 md:text-base">
              {t("heroDescription")}
            </p>

            <Link
              href="/contact"
              className="mt-9 inline-flex items-center gap-4 bg-[#10294A] px-6 py-4 text-[11px] font-semibold uppercase tracking-wider text-white transition hover:bg-[#AD9253]"
            >
              {t("heroButton")}
              <span aria-hidden="true">↗</span>
            </Link>
          </div>

          {/* Visual Framework */}
          <div className="relative">
            <div className="relative flex min-h-[340px] items-center justify-center overflow-hidden bg-[#10294A] p-8 sm:min-h-[390px]">
              <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full border border-white/10" />
              <div className="absolute -right-12 -top-12 h-52 w-52 rounded-full border border-white/10" />
              <div className="absolute -bottom-32 -left-20 h-72 w-72 rounded-full border border-[#AD9253]/20" />

              <div className="relative z-10 w-full max-w-sm">
                <p className="mb-8 text-[10px] uppercase tracking-[0.3em] text-[#C4AD76]">
                  ORVESTA / OUR APPROACH
                </p>

                <h2 className="text-3xl font-semibold leading-tight text-white sm:text-4xl">
                  {t("visualTitle")}
                </h2>

                <p className="mt-5 text-sm leading-7 text-slate-300">
                  {t("visualDescription")}
                </p>

                <div className="mt-10 flex items-center gap-3">
                  <div className="h-px flex-1 bg-[#AD9253]" />
                  <span className="text-[10px] tracking-widest text-[#C4AD76]">
                    ONE CONNECTED VISION
                  </span>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-5 right-5 bg-[#AD9253] px-5 py-3 text-[10px] font-semibold uppercase tracking-widest text-white sm:right-8">
              {t("visualBadge")}
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 md:grid-cols-2 md:px-10 lg:gap-24">
          <div>
            <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#AD9253]">
              {t("philosophyEyebrow")}
            </span>

            <h2 className="mt-5 max-w-lg text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
              {t("philosophyTitle")}
            </h2>

            <p className="mt-6 max-w-lg text-sm leading-7 text-slate-500">
              {t("philosophyDescription")}
            </p>
          </div>

          <div className="border-l border-[#AD9253] pl-7 md:pl-10">
            <h3 className="text-xl font-semibold">{t("beliefTitle")}</h3>

            <p className="mt-4 text-sm leading-7 text-slate-500">
              {t("beliefDescription")}
            </p>

            <div className="mt-10 grid grid-cols-3 gap-4 border-t border-slate-200 pt-6">
              {t.raw("values").map((value, index) => (
                <div key={index}>
                  <span className="mb-3 block text-[10px] text-[#AD9253]">
                    0{index + 1}
                  </span>
                  <p className="text-xs font-semibold uppercase tracking-wide">
                    {value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Framework Section */}
      <section className="bg-[#F1F5FA] py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="mb-14 max-w-2xl">
            <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#AD9253]">
              {t("frameworkEyebrow")}
            </span>

            <h2 className="mt-4 text-3xl font-semibold leading-tight sm:text-4xl">
              {t("frameworkTitle")}
            </h2>

            <p className="mt-5 text-sm leading-7 text-slate-500">
              {t("frameworkDescription")}
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <div
                key={step.title}
                className="group border border-slate-200 bg-white p-7 transition duration-300 hover:border-[#AD9253] hover:-translate-y-1"
              >
                <div className="mb-12 flex items-center justify-between">
                  <span className="text-xs font-medium tracking-widest text-[#AD9253]">
                    0{index + 1}
                  </span>

                  <span className="text-xl text-slate-300 transition group-hover:text-[#AD9253]">
                    ↗
                  </span>
                </div>

                <h3 className="text-xl font-semibold">{step.title}</h3>

                <p className="mt-4 text-xs leading-6 text-slate-500">
                  {step.description}
                </p>

                <div className="mt-8 h-px w-10 bg-[#AD9253] transition-all group-hover:w-full" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How We Work */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#AD9253]">
                {t("processEyebrow")}
              </span>

              <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">
                {t("processTitle")}
              </h2>
            </div>

            <p className="max-w-md text-sm leading-7 text-slate-500">
              {t("processDescription")}
            </p>
          </div>

          <div className="relative">
            <div className="absolute left-0 right-0 top-7 hidden h-px bg-slate-200 lg:block" />

            <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
              {stages.map((stage, index) => (
                <div key={stage.title} className="relative">
                  <div className="relative z-10 mb-7 flex h-14 w-14 items-center justify-center border border-[#AD9253] bg-white text-sm font-semibold text-[#AD9253]">
                    0{index + 1}
                  </div>

                  <h3 className="text-lg font-semibold">{stage.title}</h3>

                  <p className="mt-3 text-xs leading-6 text-slate-500">
                    {stage.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Principles Section */}
      <section className="bg-[#F1F5FA] py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-14 px-6 md:grid-cols-2 md:px-10">
          <div>
            <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#AD9253]">
              {t("principlesEyebrow")}
            </span>

            <h2 className="mt-5 max-w-md text-3xl font-semibold leading-tight sm:text-4xl">
              {t("principlesTitle")}
            </h2>

            <p className="mt-6 max-w-md text-sm leading-7 text-slate-500">
              {t("principlesDescription")}
            </p>
          </div>

          <div>
            {principles.map((item, index) => (
              <div
                key={item.title}
                className="flex gap-5 border-b border-slate-200 py-6 first:pt-0"
              >
                <span className="pt-1 text-[11px] font-semibold text-[#AD9253]">
                  0{index + 1}
                </span>

                <div>
                  <h3 className="text-base font-semibold">{item.title}</h3>

                  <p className="mt-2 text-xs leading-6 text-slate-500">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Connected Business Section */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#AD9253]">
              {t("businessEyebrow")}
            </span>

            <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">
              {t("businessTitle")}
            </h2>

            <p className="mt-5 text-sm leading-7 text-slate-500">
              {t("businessDescription")}
            </p>
          </div>

          <div className="bg-[#10294A] px-6 py-12 text-center sm:px-12 sm:py-16">
            <span className="text-[10px] tracking-[0.3em] text-[#C4AD76]">
              ORVESTA GLOBAL COMPANY
            </span>

            <h3 className="mt-5 text-2xl font-semibold text-white sm:text-3xl">
              One Vision. Multiple Disciplines.
            </h3>

            <p className="mx-auto mt-4 max-w-lg text-xs leading-6 text-slate-300">
              {t("businessBannerDescription")}
            </p>
          </div>

          <div className="grid grid-cols-2 border-b border-slate-200 sm:grid-cols-3 lg:grid-cols-5">
            {t.raw("businesses").map((business, index) => (
              <div
                key={business}
                className="border-r border-slate-200 px-3 py-6 text-center text-[10px] font-semibold uppercase tracking-wide last:border-r-0 sm:px-5"
              >
                <span className="mb-3 block text-[#AD9253]">0{index + 1}</span>
                {business}
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
