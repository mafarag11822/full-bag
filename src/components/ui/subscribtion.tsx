import Link from "next/link";
import {
  ArrowRight,
  Mail,
  PackageCheck,
  ShoppingBasket,
  Sparkles,
  Tag,
} from "lucide-react";
import { FaApple, FaGooglePlay, FaStar } from "react-icons/fa";
import { IoStarSharp } from "react-icons/io5";

const highlights = [
  { label: "New arrivals", icon: Sparkles },
  { label: "Product highlights", icon: PackageCheck },
  { label: "Special offers", icon: Tag },
];

export default function Subscribtion() {
  return (
    <section className="pt-10 sm:pt-12">
      <div className="relative overflow-hidden rounded-[24px] border border-[#e2e5dc] bg-[#e9efdf]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-28 size-80 rounded-full border border-[#cbd5bd]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-12 -top-16 size-56 rounded-full border border-[#cbd5bd]"
        />

        <div className="relative grid gap-8 p-6 sm:p-9 lg:grid-cols-[1.2fr_0.8fr] lg:gap-12 lg:p-12">
          <div className="flex flex-col justify-center">
            <div className="mb-5 flex items-center gap-3">
              <span className="flex size-10 items-center justify-center rounded-full border-2 border-[#5c754b] text-[#5c754b]">
                <Mail size={18} strokeWidth={2} aria-hidden="true" />
              </span>
              <span className="flex flex-col">
                <p className="text-[14px] font-bold tracking-[0.18em] text-[#5c754b]">
                  Newsletter
                </p>
                <p className="text-[10px] font-semibold tracking-[0.18em] text-[#192321]">
                  50,000+ subscribers
                </p>
              </span>
            </div>

            <h2 className="max-w-xl text-3xl leading-tight font-semibold tracking-tighter text-[#192321] sm:text-4xl">
              Good finds, delivered to your inbox.
            </h2>
            <p className="mt-4 max-w-lg text-sm leading-7 text-[#596154]">
              Get occasional updates about new arrivals, product highlights, and
              special offers from FullCart.
            </p>

            <form action="/" className="mt-6">
              <div className="flex flex-col gap-2.5 sm:flex-row">
                <label className="sr-only" htmlFor="subscription-email">
                  Email address
                </label>
                <input
                  id="subscription-email"
                  name="email"
                  type="email"
                  placeholder="Your email address"
                  autoComplete="email"
                  required
                  className="min-w-0 flex-1 rounded-full border border-[#d6dccd] bg-white px-5 py-3.5 text-sm text-[#192321] outline-none transition placeholder:text-[#899084] focus:border-[#91aa75] focus:ring-2 focus:ring-[#91aa75]/20"
                />
                <button
                  type="submit"
                  className="group inline-flex items-center justify-center gap-3 rounded-full bg-[#20322a] px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#3e5743] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#20322a]"
                >
                  Subscribe
                  <ArrowRight
                    size={16}
                    className="transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </button>
              </div>
              <p className="mt-3 pl-1 text-xs text-[#74796f]">
                Unsubscribe anytime.
              </p>
            </form>

            <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
              {highlights.map(({ label, icon: Icon }) => (
                <span
                  key={label}
                  className="inline-flex items-center gap-2 text-xs text-[#596154]"
                >
                  <Icon
                    size={14}
                    className="text-[#5c754b]"
                    aria-hidden="true"
                  />
                  {label}
                </span>
              ))}
            </div>
          </div>

          <aside className="relative flex min-h-64 flex-col justify-between overflow-hidden rounded-[20px] bg-[#21342c] p-7 text-white sm:p-9">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-25 size-56 rounded-full border border-[#52634b]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-6 -top-15 size-36 rounded-full border border-[#52634b]"
            />
            <div className="relative">
              <p className="max-w-xs text-2xl  font-medium  text-[#c8e99e]">
                Shop Faster on Our App
              </p>

              <p className="mt-3 max-w-sm text-sm leading-6 text-[#bac8be]">
                Get app-exclusive deals & 15% off your first order.
              </p>
            </div>
            <div className="relative mt-7 flex flex-wrap gap-3">
              <Link
                href="#"
                className="inline-flex items-center w-full gap-2 rounded-3xl border border-[#728566] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-white/10"
              >
                <FaApple className="size-6" />
                <span className="flex flex-col">
                  <p className="text-[#bac8be]">Download on</p>
                  <p className="text-lg font-bold">App Store</p>
                </span>
              </Link>
              <Link
                href="#"
                className="inline-flex items-center w-full gap-2 rounded-3xl border border-[#728566] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-white/10"
              >
                <FaGooglePlay className="size-5" />
                <span className="flex flex-col">
                  <p className="text-[#bac8be]">Get it on</p>
                  <p className="text-lg font-bold">Google Play</p>
                </span>
              </Link>
            </div>
            <div className="flex items-center gap-3 mt-5">
              <div className="flex flex-row">
                <IoStarSharp size={13} className="text-yellow-500" />
                <IoStarSharp size={13} className="text-yellow-500" />
                <IoStarSharp size={13} className="text-yellow-500" />
                <IoStarSharp size={13} className="text-yellow-500" />
                <IoStarSharp size={13} className="text-yellow-500" />
              </div>
              <span className="text-[#bac8be] text-xs">
                4.9 • 100K+ downloads
              </span>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
