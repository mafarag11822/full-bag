import {ShoppingBasket } from "lucide-react";
import Link from "next/link";

export default function BrandLogo() {
  return (
    <Link
      href="/"
      className="inline-flex shrink-0 items-center gap-1.5 text-2xl font-bold tracking-tight"
    >
      <span className="flex size-9 items-center justify-center p-0.5 rounded-full border-2 border-[#326e4f] text-[#326e4f]">
        <ShoppingBasket  size={30} strokeWidth={1.8} aria-hidden="true" />
      </span>
      <span className="text-black">
        Full<span className="text-[#326e4f]">Cart</span>
      </span>
    </Link>
  );
}
