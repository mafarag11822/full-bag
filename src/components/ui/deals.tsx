import Link from "next/link";
import { ArrowRight, PackageOpen, Sparkles } from "lucide-react";

const deals = [
  {
    eyebrow: "Deal of the Day",
    title: "Everyday tech, upgraded.",
    description: "Save on selected essentials for work, play, and everything between.",
    offer: "40% OFF",
    code: "TECH40",
    action: "Shop the deal",
    href: "/products",
    icon: PackageOpen,
    theme: "dark",
  },
  {
    eyebrow: "New Arrivals",
    title: "Meet your next favorite.",
    description: "Discover fresh picks for your desk, your commute, and your downtime.",
    offer: "25% OFF",
    code: "NEW25",
    action: "Explore products",
    href: "/products",
    icon: Sparkles,
    theme: "sage",
  },
];

export default function Deals() {
  return (
    <section className="py-8 sm:py-10">
      <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-2">
        {deals.map(({ eyebrow, title, description, offer, code, action, href, icon: Icon, theme }) => {
          const isDark = theme === "dark";

          return (
            <article
              key={eyebrow}
              className={`relative isolate overflow-hidden rounded-[24px] p-6 ${
                isDark
                  ? "bg-[#21342c] text-white"
                  : "border border-[#d9e2ce] bg-[#e9efdf] text-[#192321]"
              }`}
            >
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute -right-12 -top-16 size-48 rounded-full border ${
                  isDark ? "border-[#52634b]" : "border-[#cbd5bd]"
                }`}
              />
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute -bottom-12 -left-10 size-36 rounded-full border ${
                  isDark ? "border-[#52634b]" : "border-[#cbd5bd]"
                }`}
              />

              <div className="relative z-10">
                <div
                  className={`mb-4 inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium ${
                    isDark
                      ? "border border-white/15 bg-white/10 text-[#d0ed98]"
                      : "border border-[#d1dcc6] bg-white/70 text-[#526545]"
                  }`}
                >
                  <Icon size={14} aria-hidden="true" />
                  {eyebrow}
                </div>
                <h2
                  className={`text-2xl leading-tight font-semibold tracking-[-0.04em] sm:text-3xl ${
                    isDark ? "text-white" : "text-[#192321]"
                  }`}
                >
                  {title}
                </h2>
                <p
                  className={`mt-2 max-w-md text-sm leading-6 ${
                    isDark ? "text-[#c0ccc3]" : "text-[#596154]"
                  }`}
                >
                  {description}
                </p>

                <div className="my-6 flex flex-wrap items-center gap-x-5 gap-y-2">
                  <span
                    className={`text-3xl font-semibold tracking-tight ${
                      isDark ? "text-[#d0ed98]" : "text-[#405637]"
                    }`}
                  >
                    {offer}
                  </span>
                  <span
                    className={`text-xs ${
                      isDark ? "text-[#c0ccc3]" : "text-[#74796f]"
                    }`}
                  >
                    Use code: <strong className={isDark ? "text-white" : "text-[#192321]"}>{code}</strong>
                  </span>
                </div>

                <Link
                  href={href}
                  className={`inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-colors ${
                    isDark
                      ? "bg-[#d0ed98] text-[#21342c] hover:bg-[#e2f7bb]"
                      : "bg-[#20322a] text-white hover:bg-[#3e5743]"
                  }`}
                >
                  {action}
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
