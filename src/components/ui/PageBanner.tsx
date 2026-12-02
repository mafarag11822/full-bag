import Link from "next/link";
import type { LucideIcon } from "lucide-react";

export default function PageBanner({
  title,
  description,
  icon: Icon,
}: {
  title: string;
  description: string;
  icon: LucideIcon;
}) {
  return (
    <header className="relative overflow-hidden bg-[#21342c] text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 -top-32 size-80 rounded-full border border-[#52634b]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-5 -top-16 size-56 rounded-full border border-[#52634b]"
      />
      <div className="relative mx-auto max-w-7xl px-5 py-9 sm:px-8 sm:py-11 lg:px-12">
        <nav
          aria-label="Breadcrumb"
          className="mb-6 flex items-center gap-2 text-sm text-[#c0ccc3]"
        >
          <Link href="/" className="transition-colors hover:text-white">
            Home
          </Link>
          <span aria-hidden="true" className="text-white/40">
            /
          </span>
          <span aria-current="page" className="font-medium text-white">
            {title}
          </span>
        </nav>
        <div className="flex items-center gap-4 sm:gap-5">
          <span className="flex size-14 shrink-0 items-center justify-center rounded-2xl border border-[#728566] bg-[#314939] text-[#d0ed98] shadow-xl sm:size-16">
            <Icon size={27} strokeWidth={1.6} aria-hidden="true" />
          </span>
          <div>
            <h1 className="text-2xl font-semibold tracking-[-0.05em] sm:text-3xl">
              {title}
            </h1>
            <p className="mt-1 text-sm text-[#c0ccc3] sm:text-base">
              {description}
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
