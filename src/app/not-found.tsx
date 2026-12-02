"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Camera,
  Headphones,
  House,
  Laptop,
  ShoppingBasket,
  Smartphone,
  Watch,
} from "lucide-react";

const destinations = [
  { label: "All Products", href: "/products" },
  { label: "Categories", href: "/categories" },
  { label: "Brands", href: "/brands" },
  { label: "Contact Us", href: "/contact" },
];

export default function NotFound() {
  const router = useRouter();

  return (
    <main className="relative flex min-h-[70vh] items-center justify-center overflow-hidden bg-[#fafaf8] px-5 py-12 text-[#192321] sm:px-8">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -right-32 -top-40 size-115 rounded-full border border-[#e2e8dc]" />
        <div className="absolute -right-16 -top-24 size-82.5 rounded-full border border-[#e2e8dc]" />
        <div className="absolute -bottom-44 -left-32 size-120 rounded-full border border-[#e2e8dc]" />
        <span className="absolute left-[8%] top-[18%] -rotate-12 text-[#b9c9aa]/60">
          <Headphones size={34} strokeWidth={1.2} />
        </span>
        <span className="absolute right-[12%] top-[28%] rotate-12 text-[#b9c9aa]/60">
          <Camera size={29} strokeWidth={1.2} />
        </span>
        <span className="absolute bottom-[22%] left-[14%] rotate-12 text-[#b9c9aa]/60">
          <Watch size={31} strokeWidth={1.2} />
        </span>
        <span className="absolute bottom-[18%] right-[10%] rotate-[-10deg] text-[#b9c9aa]/60">
          <Smartphone size={30} strokeWidth={1.2} />
        </span>
        <span className="absolute left-[20%] top-[48%] text-[#d1dcc6]/80">
          <Laptop size={24} strokeWidth={1.2} />
        </span>
      </div>

      <div className="relative z-10 w-full max-w-2xl">
        <div className="mb-8 flex justify-center sm:mb-10">
          <div className="relative flex h-48 w-60 items-center justify-center sm:h-56 sm:w-72">
            <div className="absolute inset-4 rounded-full bg-[#e9efdf] blur-2xl" />
            <div className="relative flex h-40 w-52 items-center justify-center overflow-hidden rounded-3xl border border-[#e2e5dc] bg-white shadow-xl shadow-[#21342c]/10 sm:h-44 sm:w-60">
              <div className="absolute inset-0 bg-linear-to-br from-[#f0f5e8] via-transparent to-[#e9efdf]" />
              <ShoppingBasket
                size={86}
                strokeWidth={1.2}
                className="relative border-4 rounded-full border-[#3c8660] text-[#3c8660] sm:size-24"
                aria-hidden="true"
              />
            </div>
            <div className="absolute -right-1 top-0 flex size-16 items-center justify-center rounded-full border-4 border-white bg-[#326e4f] text-xl font-black tracking-tight text-white shadow-lg shadow-[#326e4f]/20 sm:size-20 sm:text-2xl">
              404
            </div>
          </div>
        </div>

        <div className="mb-8 text-center">
          <h1 className="text-3xl leading-tight font-semibold tracking-[-0.055em] text-[#192321] sm:text-5xl">
            Oops! Nothing Here
          </h1>
          <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-[#74796f] sm:text-base">
            Looks like this page went out of stock. There&apos;s plenty more tech
            to explore at FullCart.
          </p>
        </div>

        <div className="mb-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="group inline-flex w-full items-center justify-center gap-3 rounded-2xl bg-[#20322a] px-7 py-3.5 text-sm font-semibold text-white shadow-md shadow-[#20322a]/15 transition-all hover:-translate-y-0.5 hover:bg-[#3e5743] sm:w-auto"
          >
            <House size={17} className="transition-transform group-hover:scale-110" aria-hidden="true" />
            Go to Homepage
          </Link>
          <button
            type="button"
            onClick={() => router.back()}
            className="group inline-flex w-full items-center justify-center gap-3 rounded-2xl border border-[#e2e5dc] bg-white px-7 py-3.5 text-sm font-semibold text-[#39463c] shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#f6f8f2] sm:w-auto"
          >
            <ArrowLeft size={17} className="transition-transform group-hover:-translate-x-1" aria-hidden="true" />
            Go Back
          </button>
        </div>

        <nav
          aria-label="Popular destinations"
          className="rounded-3xl border border-[#e2e5dc] bg-white p-5 shadow-sm sm:p-6"
        >
          <p className="mb-4 text-center text-[10px] font-semibold uppercase tracking-[0.17em] text-[#899084]">
            Popular Destinations
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            {destinations.map(({ label, href }, index) => (
              <Link
                key={label}
                href={href}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition-colors ${
                  index === 0
                    ? "bg-[#edf2e5] text-[#405637] hover:bg-[#dfe9d4]"
                    : "bg-[#f4f5f1] text-[#596154] hover:bg-[#e9efdf]"
                }`}
              >
                {label}
                <ArrowRight size={13} aria-hidden="true" />
              </Link>
            ))}
          </div>
        </nav>
      </div>
    </main>
  );
}
