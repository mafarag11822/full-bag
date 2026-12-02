import Link from "next/link";
import { Gift, Mail, Phone, ShoppingCart, Truck, User, UserPlus } from "lucide-react";

export default function Information() {
  return (
    <div className="hidden border-b border-[#edf0e9] text-xs lg:block">
      <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-10">
        <div className="flex h-10 items-center justify-between">
          <div className="flex items-center gap-6 text-[#697267]">
            <span className="flex items-center gap-2">
              <Truck size={14} className="text-[#326e4f]" aria-hidden="true" />
              <span>Free shipping on orders over 500 EGP</span>
            </span>
            <span className="flex items-center gap-2">
              <Gift size={14} className="text-[#326e4f]" aria-hidden="true" />
              <span>New arrivals daily</span>
            </span>
          </div>

          <div className="flex items-center gap-5 text-[#596154]">
            <Link
              href="tel:+18001234567"
              className="flex items-center gap-1.5 transition-colors hover:text-[#326e4f]"
            >
              <Phone size={14} aria-hidden="true" />
              <span>+1 (800) 123-4567</span>
            </Link>
            <Link
              href="mailto:support@fullcart.com"
              className="flex items-center gap-1.5 transition-colors hover:text-[#326e4f]"
            >
              <Mail size={14} aria-hidden="true" />
              <span>support@fullcart.com</span>
            </Link>
            <span aria-hidden="true" className="h-4 w-px bg-[#e4e7dd]" />
            <Link
              href="/signin"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[#326e4f]"
            >
              <User  size={14} aria-hidden="true" />
              <span>Sign in</span>
            </Link>
            <Link
              href="/signup"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[#326e4f]"
            >
              <UserPlus size={14} aria-hidden="true" />
              <span>Sign Up</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
