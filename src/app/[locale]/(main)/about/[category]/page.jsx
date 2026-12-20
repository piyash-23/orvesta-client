import Image from "next/image";
import Link from "next/link";
import ActivityList from "@/components/about/ActivityList";
import { Suspense } from "react";

const CategoryDetails = async ({ params }) => {
  const { category, locale } = await params;

  const res = await fetch(
    `${process.env.SERVER_URL}/api/categories/${encodeURIComponent(category)}`,
    {
      cache: "no-store",
    },
  );
  if (!res.ok) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center bg-[#F1F4FA]">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-[#10294B]">
            Category Not Found
          </h1>
          <Link
            href={`/${locale}/about`}
            className="mt-5 inline-block text-sm text-[#A78B48] underline"
          >
            Back to Categories
          </Link>
        </div>
      </div>
    );
  }

  const data = await res.json();

  const title = data.name?.[locale] || data.name?.en || "";
  const description = data.description?.[locale] || data.description?.en || "";

  const activities = data.activities || [];
  const isRTL = locale === "ar";

  return (
    <main className="bg-white text-[#172B45]">
      {/* Hero Section */}
      <section className="bg-[#F1F4FA]">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 md:grid-cols-2 md:py-24">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#A78B48]">
              ORVESTA / BUSINESS PORTFOLIO
            </span>

            <h1 className="mt-4 text-4xl font-bold leading-tight tracking-tight text-[#10294B] md:text-5xl">
              {title}
            </h1>

            <div className="mt-5 h-[2px] w-16 bg-[#B69A55]" />

            <p className="mt-6 max-w-lg text-sm leading-7 text-[#64748B] md:text-base">
              {description}
            </p>

            <a
              href="#activities"
              className="mt-8 inline-flex items-center gap-3 bg-[#10294B] px-6 py-3 text-[10px] font-bold uppercase tracking-wider text-white transition hover:bg-[#1B3C65]"
            >
              Explore Activities
              <span>→</span>
            </a>
          </div>

          {/* Category Image */}
          <div className="relative">
            {data.image ? (
              <div className="relative aspect-[5/4] overflow-hidden">
                <Image
                  src={data.image}
                  alt={title}
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            ) : (
              <div className="flex aspect-[5/4] items-center justify-center bg-[#E5EAF2]">
                <span className="text-5xl font-bold text-[#10294B]">
                  {title.charAt(0)}
                </span>
              </div>
            )}

            <div className="absolute bottom-0 left-0 h-1 w-1/3 bg-[#B69A55]" />
          </div>
        </div>
      </section>

      {/* Overview Section */}
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
          <div className="grid gap-10 md:grid-cols-2 md:items-center">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#A78B48]">
                ABOUT THIS CATEGORY
              </span>

              <h2 className="mt-3 max-w-md text-2xl font-bold leading-snug text-[#10294B] md:text-3xl">
                A comprehensive range of professional activities.
              </h2>

              <p className="mt-5 max-w-lg text-sm leading-7 text-[#718096]">
                {description}
              </p>
            </div>

            <div className="bg-[#10294B] p-7 text-white md:p-9">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#C6AD70]">
                CATEGORY OVERVIEW
              </span>

              <h3 className="mt-4 text-xl font-bold">{title}</h3>

              <p className="mt-3 text-sm leading-7 text-gray-300">
                Explore the full range of registered activities and professional
                services available under this business category.
              </p>

              <div className="mt-7 border-t border-white/20 pt-5">
                <p className="text-3xl font-bold text-[#D2B779]">
                  {activities.length}
                </p>
                <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-gray-300">
                  Registered Activities
                </p>
              </div>
            </div>
          </div>

          {/* Brand Values */}
          <div className="mt-12 grid grid-cols-3 border-y border-[#E7E4DC] py-5">
            {["INTEGRITY", "PROFESSIONALISM", "RELIABILITY"].map((item) => (
              <div
                key={item}
                className="text-center text-[9px] font-bold tracking-wider text-[#10294B] md:text-xs"
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Activities Section */}
      <section id="activities" className="bg-[#F1F4FA] py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-5">
          <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#A78B48]">
                BUSINESS ACTIVITIES
              </span>

              <h2 className="mt-3 text-3xl font-bold text-[#10294B]">
                Activities & Services
              </h2>

              <p className="mt-3 max-w-xl text-sm leading-7 text-[#718096]">
                Explore the complete range of activities associated with {title}
                .
              </p>
            </div>

            <div className="border-l-2 border-[#B69A55] pl-4">
              <p className="text-2xl font-bold text-[#10294B]">
                {String(activities.length).padStart(2, "0")}
              </p>
              <p className="text-[9px] font-bold uppercase tracking-widest text-[#8993A3]">
                Total Activities
              </p>
            </div>
          </div>

          <ActivityList activities={activities} locale={locale} />
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-white py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-5">
          <div className="bg-[#10294B] px-7 py-12 md:px-12">
            <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#C6AD70]">
              LET'S CONNECT
            </span>

            <h2 className="mt-4 text-2xl font-bold text-white md:text-3xl">
              Let&apos;s build what&apos;s next.
            </h2>

            <p className="mt-4 max-w-2xl text-sm leading-7 text-gray-300">
              For business inquiries, partnerships and project discussions,
              explore our other business categories or get in touch with our
              team.
            </p>

            <Link
              href={`/${locale}/about`}
              className="mt-7 inline-flex items-center gap-3 bg-[#B69A55] px-6 py-3 text-[10px] font-bold uppercase tracking-wider text-[#10294B] transition hover:bg-[#D0B875]"
            >
              Explore Our Business
              <span>→</span>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default function CategoryPage({ params }) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[60vh] items-center justify-center">
          <p className="text-sm text-gray-500">Loading category...</p>
        </div>
      }
    >
      <CategoryDetails params={params} />
    </Suspense>
  );
}
