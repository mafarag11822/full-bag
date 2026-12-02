"use client";
import { cn } from "cn";
import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
export const navItems = [
  { title: "Shop", href: "/products" },
  { title: "Brands", href: "/brands" },
];
export default function NavItems() {
  const pathName = usePathname();
  return (
    <>
      {navItems.map((item) => (
        <Link
          key={item.title}
          href={item.href}
          className={cn(
            "text-sm font-medium text-[#4c5549] transition-colors hover:text-[#326e4f]",
            pathName.includes(item.href) ? "text-[#326e4f] font-black" : "",
          )}
        >
          {item.title}
        </Link>
      ))}
      <details className="group relative">
        <summary className="flex cursor-pointer list-none items-center gap-1.5 py-3 text-sm font-medium text-[#4c5549] transition-colors hover:text-[#326e4f] [&::-webkit-details-marker]:hidden">
          Categories
          <ChevronDown
            size={14}
            className="transition-transform group-open:rotate-180"
            aria-hidden="true"
          />
        </summary>
        <div className="absolute left-0 top-full min-w-48 rounded-xl border border-[#edf0e9] bg-white py-2 shadow-xl">
          <Link
            href="/categories"
            className="block px-4 py-2.5 text-sm text-[#596154] transition-colors hover:bg-[#f0f5e8] hover:text-[#326e4f]"
          >
            All categories
          </Link>
        </div>
      </details>
    </>
  );
}
