import { getTranslations } from "next-intl/server";

export default async function ContactHero() {
  const t = await getTranslations("Contact");

  const whatsapp = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER;

  return (
    <section className="bg-[#F1F5FA]">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:px-10 lg:py-28">
        <div>
          <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#AD9253]">
            {t("eyebrow")}
          </span>

          <h1 className="mt-5 text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            {t("heroTitle")}
            <span className="block text-[#AD9253]">{t("heroHighlight")}</span>
          </h1>

          <p className="mt-7 max-w-lg text-sm leading-7 text-slate-500 md:text-base">
            {t("heroDescription")}
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <a
              href="#contact-form"
              className="bg-[#10294A] px-6 py-4 text-[10px] font-semibold uppercase tracking-widest text-white transition hover:bg-[#AD9253]"
            >
              {t("heroButton")}
            </a>

            {whatsapp && (
              <a
                href={`https://wa.me/${whatsapp.replace(/\D/g, "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-[#10294A] px-6 py-4 text-[10px] font-semibold uppercase tracking-widest transition hover:border-[#AD9253] hover:text-[#AD9253]"
              >
                WhatsApp ↗
              </a>
            )}
          </div>
        </div>

        <div className="relative overflow-hidden bg-[#10294A] px-8 py-12 sm:px-12 sm:py-16">
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full border border-white/10" />

          <div className="absolute -right-10 -top-10 h-44 w-44 rounded-full border border-[#AD9253]/30" />

          <div className="relative z-10">
            <span className="text-[10px] tracking-[0.3em] text-[#C4AD76]">
              ORVESTA GLOBAL COMPANY
            </span>

            <h2 className="mt-8 max-w-sm text-3xl font-semibold leading-tight text-white sm:text-4xl">
              {t("visualTitle")}
            </h2>

            <p className="mt-5 max-w-sm text-sm leading-7 text-slate-300">
              {t("visualDescription")}
            </p>

            <div className="mt-12 flex items-center gap-3">
              <div className="h-px flex-1 bg-[#AD9253]" />
              <span className="text-[9px] tracking-widest text-[#C4AD76]">
                LET'S CONNECT
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
