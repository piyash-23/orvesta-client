import { getTranslations } from "next-intl/server";

export default async function ContactDetails() {
  const t = await getTranslations("Contact");

  const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL;
  const whatsapp = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER;
  const facebook = process.env.NEXT_PUBLIC_FACEBOOK_URL;

  const contacts = [
    {
      icon: "✉",
      title: t("emailTitle"),
      description: t("emailDescription"),
      value: email,
      pending: t("emailPending"),
      href: email ? `mailto:${email}` : null,
      action: email,
    },
    {
      icon: "☎",
      title: t("whatsappTitle"),
      description: t("whatsappDescription"),
      value: whatsapp,
      pending: t("whatsappPending"),
      href: whatsapp ? `https://wa.me/${whatsapp.replace(/\D/g, "")}` : null,
      action: t("whatsappAction"),
    },
    {
      icon: "f",
      title: t("facebookTitle"),
      description: t("facebookDescription"),
      value: facebook,
      pending: t("facebookPending"),
      href: facebook,
      action: t("facebookAction"),
    },
  ];

  return (
    <section className="py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="mb-12 max-w-xl">
          <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#AD9253]">
            {t("detailsEyebrow")}
          </span>

          <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">
            {t("detailsTitle")}
          </h2>

          <p className="mt-5 text-sm leading-7 text-slate-500">
            {t("detailsDescription")}
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
          {contacts.map((item) => (
            <div
              key={item.title}
              className="group border border-slate-200 p-7 transition hover:border-[#AD9253]"
            >
              <div className="flex h-12 w-12 items-center justify-center bg-[#F1F5FA] text-xl font-semibold text-[#AD9253]">
                {item.icon}
              </div>

              <h3 className="mt-7 text-lg font-semibold">{item.title}</h3>

              <p className="mt-3 text-xs leading-6 text-slate-500">
                {item.description}
              </p>

              {item.href ? (
                <a
                  href={item.href}
                  target={item.title === t("emailTitle") ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  className="mt-6 inline-block break-all text-sm font-semibold underline decoration-[#AD9253] underline-offset-4"
                >
                  {item.action} ↗
                </a>
              ) : (
                <p className="mt-6 text-xs text-slate-400">{item.pending}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
