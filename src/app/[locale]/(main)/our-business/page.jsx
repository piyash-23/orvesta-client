import Link from "next/link";
import { useTranslations } from "next-intl";

export default function OurBusinessPage() {
  const t = useTranslations("OurBusiness");

  const divisions = t.raw("divisions");
  const pillars = t.raw("pillars");

  return (
    <main className="overflow-hidden bg-white text-[#10294A]">
      {/* Hero Section */}
      <section className="bg-[#F1F5FA]">
        <div className="mx-auto grid min-h-[480px] max-w-7xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:px-10 lg:py-28">
          <div>
            <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#AD9253]">
              {t("eyebrow")}
            </span>

            <h1 className="mt-5 text-4xl font-semibold leading-[1.15] tracking-tight sm:text-5xl lg:text-[64px]">
              {t("heroTitle")}
              <span className="block text-[#AD9253]">{t("heroHighlight")}</span>
            </h1>

            <p className="mt-7 max-w-lg text-sm leading-7 text-slate-500 md:text-base">
              {t("heroDescription")}
            </p>

            <Link
              href="/contact"
              className="mt-9 inline-flex items-center gap-5 bg-[#10294A] px-6 py-4 text-[10px] font-semibold uppercase tracking-widest text-white transition hover:bg-[#AD9253]"
            >
              {t("heroButton")}
              <span aria-hidden="true">↗</span>
            </Link>
          </div>

          {/* Hero Visual */}
          <div className="relative">
            <div className="relative flex min-h-[340px] items-center justify-center overflow-hidden bg-[#10294A] px-8 py-12 sm:min-h-[390px]">
              <div className="absolute -right-20 -top-24 h-72 w-72 rounded-full border border-white/10" />
              <div className="absolute -right-10 -top-14 h-52 w-52 rounded-full border border-[#AD9253]/30" />
              <div className="absolute -bottom-32 -left-20 h-72 w-72 rounded-full border border-white/10" />

              <div className="relative z-10 w-full max-w-sm">
                <span className="text-[10px] tracking-[0.3em] text-[#C4AD76]">
                  ORVESTA GLOBAL COMPANY
                </span>

                <h2 className="mt-7 text-3xl font-semibold leading-tight text-white sm:text-4xl">
                  {t("visualTitle")}
                </h2>

                <p className="mt-5 text-sm leading-7 text-slate-300">
                  {t("visualDescription")}
                </p>

                <div className="mt-10 flex items-center gap-3">
                  <div className="h-px flex-1 bg-[#AD9253]" />
                  <span className="text-[9px] tracking-widest text-[#C4AD76]">
                    FIVE BUSINESS DIVISIONS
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

      {/* Business Overview */}
      <section className="py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 md:grid-cols-2 md:items-end md:px-10">
          <div>
            <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#AD9253]">
              {t("overviewEyebrow")}
            </span>

            <h2 className="mt-5 max-w-lg text-3xl font-semibold leading-tight sm:text-4xl">
              {t("overviewTitle")}
            </h2>
          </div>

          <p className="max-w-xl text-sm leading-7 text-slate-500">
            {t("overviewDescription")}
          </p>
        </div>

        {/* Division Cards */}
        <div className="mx-auto mt-14 grid max-w-7xl gap-4 px-6 sm:grid-cols-2 md:px-10 lg:grid-cols-3">
          {divisions.map((division, index) => (
            <a
              key={division.slug}
              href={`#${division.slug}`}
              className="group flex min-h-[230px] flex-col border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-[#AD9253] hover:shadow-lg hover:shadow-slate-200/50"
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-semibold tracking-widest text-[#AD9253]">
                  0{index + 1} / {division.category}
                </span>

                <span className="text-xl text-slate-300 transition group-hover:text-[#AD9253]">
                  ↗
                </span>
              </div>

              <h3 className="mt-10 text-xl font-semibold">{division.title}</h3>

              <p className="mt-3 text-xs leading-6 text-slate-500">
                {division.shortDescription}
              </p>

              <div className="mt-auto pt-7">
                <span className="inline-block h-px w-10 bg-[#AD9253] transition-all group-hover:w-full" />
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* Business Divisions Details */}
      <section className="bg-[#F1F5FA] py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="mb-14 max-w-2xl">
            <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#AD9253]">
              {t("divisionsEyebrow")}
            </span>

            <h2 className="mt-4 text-3xl font-semibold leading-tight sm:text-4xl">
              {t("divisionsTitle")}
            </h2>

            <p className="mt-5 text-sm leading-7 text-slate-500">
              {t("divisionsDescription")}
            </p>
          </div>

          <div className="space-y-5">
            {divisions.map((division, index) => (
              <div
                id={division.slug}
                key={division.slug}
                className="scroll-mt-28 grid gap-8 border border-slate-200 bg-white p-7 sm:p-9 md:grid-cols-[100px_1fr_1fr] md:gap-10"
              >
                <div>
                  <span className="text-3xl font-light text-[#AD9253]">
                    0{index + 1}
                  </span>
                  <div className="mt-4 h-px w-10 bg-[#AD9253]" />
                </div>

                <div>
                  <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#AD9253]">
                    {division.category}
                  </span>

                  <h3 className="mt-3 text-2xl font-semibold">
                    {division.title}
                  </h3>

                  <p className="mt-4 text-xs leading-7 text-slate-500">
                    {division.description}
                  </p>
                </div>

                <div className="border-t border-slate-200 pt-6 md:border-l md:border-t-0 md:pl-8 md:pt-0">
                  <h4 className="text-[10px] font-semibold uppercase tracking-widest text-[#10294A]">
                    {t("focusTitle")}
                  </h4>

                  <ul className="mt-5 space-y-4">
                    {division.focusAreas.map((area) => (
                      <li
                        key={area}
                        className="flex items-start gap-3 text-xs leading-6 text-slate-500"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#AD9253]" />
                        {area}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Connected Business Ecosystem */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#AD9253]">
              {t("ecosystemEyebrow")}
            </span>

            <h2 className="mt-5 text-3xl font-semibold leading-tight sm:text-4xl">
              {t("ecosystemTitle")}
            </h2>

            <p className="mt-5 text-sm leading-7 text-slate-500">
              {t("ecosystemDescription")}
            </p>
          </div>

          <div className="bg-[#10294A] px-6 py-12 text-center sm:px-12 sm:py-16">
            <span className="text-[10px] tracking-[0.3em] text-[#C4AD76]">
              ORVESTA GLOBAL COMPANY
            </span>

            <h3 className="mt-5 text-2xl font-semibold text-white sm:text-3xl">
              {t("ecosystemBannerTitle")}
            </h3>

            <p className="mx-auto mt-5 max-w-xl text-xs leading-7 text-slate-300">
              {t("ecosystemBannerDescription")}
            </p>
          </div>

          <div className="grid gap-4 pt-5 sm:grid-cols-3">
            {pillars.map((pillar, index) => (
              <div key={pillar.title} className="border border-slate-200 p-6">
                <span className="text-[10px] font-semibold tracking-widest text-[#AD9253]">
                  0{index + 1}
                </span>

                <h3 className="mt-5 text-lg font-semibold">{pillar.title}</h3>

                <p className="mt-3 text-xs leading-6 text-slate-500">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Business Approach */}
      <section className="bg-[#F1F5FA] py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="mb-12 max-w-2xl">
            <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#AD9253]">
              {t("approachEyebrow")}
            </span>

            <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">
              {t("approachTitle")}
            </h2>

            <p className="mt-5 text-sm leading-7 text-slate-500">
              {t("approachDescription")}
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {t.raw("approachSteps").map((step, index) => (
              <div
                key={step.title}
                className="border border-slate-200 bg-white p-7"
              >
                <span className="text-xs font-semibold tracking-widest text-[#AD9253]">
                  0{index + 1}
                </span>

                <h3 className="mt-8 text-xl font-semibold">{step.title}</h3>

                <p className="mt-4 text-xs leading-7 text-slate-500">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
