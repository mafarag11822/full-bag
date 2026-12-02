"use client";
import Link from "next/link";
import { Suspense, useId } from "react";
import {
  CircleUserRound,
  Headset,
  Heart,
  LogOut,
  MapPinned,
  Menu,
  Search,
  Settings,
  ShoppingBag,
  ShoppingCart,
  User,
} from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import BrandLogo from "./componants/BrandLogo";
import NavItems, { navItems } from "./componants/NavItems";
import NavItemsFallback from "./componants/NavItemsFallback";

const accountLinks = [
  { title: "My Profile", href: "/profile", icon: User },
  { title: "My Orders", href: "/orders", icon: ShoppingBag },
  { title: "My wishlist", href: "/wishlist", icon: Heart },
  { title: "Addresses", href: "/profile/addresses", icon: MapPinned },
  { title: "Settings", href: "/profile/settings", icon: Settings },
];

function SearchForm({ className = "" }: { className?: string }) {
  const searchId = useId();

  return (
    <form action="/products" role="search" className={`relative ${className}`}>
      <label htmlFor={searchId} className="sr-only">
        Search products
      </label>
      <input
        id={searchId}
        name="q"
        type="search"
        placeholder="Search products and brands..."
        className="w-full rounded-full border border-[#e4e7dd] bg-[#f8f9f6] py-3 pl-5 pr-12 text-sm outline-none transition placeholder:text-[#899084] focus:border-[#91aa75] focus:bg-white focus:ring-2 focus:ring-[#91aa75]/20"
      />
      <button
        type="submit"
        aria-label="Search"
        className="absolute right-1.5 top-1/2 flex size-9 -translate-y-1/2 items-center justify-center rounded-full bg-[#326e4f] text-white transition-colors hover:bg-[#28593f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#326e4f]"
      >
        <Search size={17} aria-hidden="true" />
      </button>
    </form>
  );
}

export default function NavbarSection() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#edf0e9] bg-white shadow-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 sm:px-8 lg:h-18 lg:gap-8 lg:px-10">
        <BrandLogo />

        <SearchForm className="hidden max-w-2xl flex-1 lg:flex" />

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-5 xl:flex"
        >
          <Suspense fallback={<NavItemsFallback />}>
            <NavItems />
          </Suspense>
        </nav>

        <div className="ml-auto flex shrink-0 items-center gap-1.5">
          <Link
            href="/contact"
            className="hidden items-center gap-2 border-r border-[#e4e7dd] pr-3 mr-3 text-[#526052] transition-opacity hover:opacity-80 lg:flex"
          >
            <span className="flex size-10 items-center justify-center rounded-full bg-[#f0f5e8] text-[#326e4f]">
              <Headset size={18} strokeWidth={1.8} aria-hidden="true" />
            </span>
            <span className="text-xs">
              <span className="block text-[#899084]">Support</span>
              <span className="font-semibold text-[#39463c]">24/7 Help</span>
            </span>
          </Link>
          <Link
            href="/wishlist"
            aria-label="View wishlist"
            className="inline-flex size-10 items-center justify-center rounded-full text-[#526052] transition-colors hover:bg-[#f2f4ef] hover:text-[#326e4f]"
          >
            <Heart size={20} strokeWidth={1.8} aria-hidden="true" />
          </Link>
          <Link
            href="/cart"
            aria-label="View cart"
            className="inline-flex size-10 items-center justify-center rounded-full text-[#526052] transition-colors hover:bg-[#f2f4ef] hover:text-[#326e4f]"
          >
            <ShoppingCart size={20} strokeWidth={1.8} aria-hidden="true" />
          </Link>

          <details className="group relative hidden lg:block">
            <summary className="flex size-10 cursor-pointer list-none items-center justify-center rounded-full text-[#526052] transition-colors hover:bg-[#f2f4ef] hover:text-[#326e4f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#326e4f] [&::-webkit-details-marker]:hidden">
              <CircleUserRound size={21} strokeWidth={1.8} aria-hidden="true" />
              <span className="sr-only">Account menu</span>
            </summary>
            <div className="absolute right-0 top-full z-50 mt-2 w-64 origin-top-right rounded-2xl border border-[#edf0e9] bg-white text-[#39463c] shadow-xl overflow-hidden">
              <div className="border-b border-[#edf0e9] p-4">
                <div className="flex items-center gap-3">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#f0f5e8] text-[#326e4f]">
                    <CircleUserRound size={21} aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold">Your FullCart</p>
                    <p className="mt-0.5 text-xs text-[#899084]">
                      Shopping shortcuts
                    </p>
                  </div>
                </div>
              </div>
              <nav aria-label="Account shortcuts" className="py-2">
                {accountLinks.map(({ title, href, icon: Icon }) => (
                  <Link
                    key={title}
                    href={href}
                    className="flex items-center gap-3 px-4 py-2.5  text-sm text-[#596154] transition-colors hover:bg-[#f0f5e8] hover:text-[#326e4f]"
                  >
                    <Icon
                      size={16}
                      className="text-[#899084]"
                      aria-hidden="true"
                    />
                    {title}
                  </Link>
                ))}
              </nav>
              <div className=" border-t border-[#edf0e9]">
                <span className="flex items-center gap-3 my-2 px-4 py-2.5 text-sm text-[#ff0000] transition-colors hover:bg-[#e7050513]">
                  <LogOut size={16} arie-hidden="true" />
                  Log out
                </span>
              </div>
            </div>
          </details>
          <Link
            href={"/signin"}
            className="bg-[#326e4f] py-2 px-2.5 text-sm text-white rounded-2xl flex items-center gap-1"
          >
            <User size={16} />
            Sign In
          </Link>
          <Sheet>
            <SheetTrigger className="inline-flex size-10 items-center justify-center rounded-full bg-[#326e4f] text-white transition-colors hover:bg-[#28593f] xl:hidden">
              <Menu size={20} aria-hidden="true" />
              <span className="sr-only">Open menu</span>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="flex w-[85%] max-w-sm flex-col overflow-y-auto px-6 py-6"
            >
              <SheetTitle className="pr-10">
                <BrandLogo />
              </SheetTitle>
              <SearchForm className="mt-7" />
              <nav
                aria-label="Mobile navigation"
                className="mt-6 flex flex-col gap-1"
              >
                {[
                  ...navItems,
                  { title: "Categories", href: "/categories" },
                ].map((item) => (
                  <Link
                    key={item.title}
                    href={item.href}
                    className="rounded-lg px-3 py-3 text-base font-medium text-[#39463c] transition-colors hover:bg-[#f0f5e8] hover:text-[#326e4f]"
                  >
                    {item.title}
                  </Link>
                ))}
              </nav>
              <div className="mt-4 border-t border-[#edf0e9] pt-4">
                <Link
                  href="/wishlist"
                  className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-[#39463c] transition-colors hover:bg-[#f0f5e8] hover:text-[#326e4f]"
                >
                  <span className="flex size-9 items-center justify-center rounded-full bg-[#f7eded] text-[#a45a5a]">
                    <Heart size={16} aria-hidden="true" />
                  </span>
                  Wishlist
                </Link>
                <Link
                  href="/cart"
                  className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-[#39463c] transition-colors hover:bg-[#f0f5e8] hover:text-[#326e4f]"
                >
                  <span className="flex size-9 items-center justify-center rounded-full bg-[#edf2e5] text-[#526545]">
                    <ShoppingCart size={16} aria-hidden="true" />
                  </span>
                  Cart
                </Link>
              </div>
              <div className="mt-2 grid grid-cols-2 gap-3 border-t border-[#edf0e9] pt-4">
                <Link
                  href="/signin"
                  className="flex items-center justify-center rounded-xl bg-[#326e4f] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#28593f]"
                >
                  Sign in
                </Link>
                <Link
                  href="/profile"
                  className="flex items-center justify-center rounded-xl border border-[#326e4f] px-4 py-3 text-sm font-semibold text-[#326e4f] transition-colors hover:bg-[#f0f5e8]"
                >
                  My account
                </Link>
              </div>
              <Link
                href="/contact"
                className="mt-4 flex items-center gap-3 rounded-xl border border-[#e2e5dc] bg-[#f8f9f6] p-4 transition-colors hover:bg-[#f0f5e8]"
              >
                <span className="flex size-10 items-center justify-center rounded-full bg-[#edf2e5] text-[#526545]">
                  <Headset size={18} aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-sm font-semibold text-[#39463c]">
                    Need help?
                  </span>
                  <span className="block text-sm text-[#526545]">
                    Contact support
                  </span>
                </span>
              </Link>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
