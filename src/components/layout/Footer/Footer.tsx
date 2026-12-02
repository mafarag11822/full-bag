import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone, ShoppingCart } from "lucide-react";
import BrandLogo from "../Navbar/componants/BrandLogo";

const shopLinks = [
  { label: "All products", href: "/products" },
  { label: "Categories", href: "/categories" },
  { label: "Brands", href: "/brands" },
];

const account = [
  { label: "My Account", href: "/profile" },
  { label: "Order History", href: "/orders" },
  { label: "Shopping cart", href: "/cart" },
  { label: "Wishlist", href: "/wishlist" },
];
const support_legal = [
  { label: "Contact Us", href: "/contact" },
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden mt-auto bg-[#21342c] text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute  -right-14 -top-24 size-76 rounded-full border border-[#52634b]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute  -right-4 -top-14 size-56 rounded-full border border-[#52634b]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute  -left-14 -bottom-24 size-76 rounded-full border border-[#52634b]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute  -left-4 -bottom-14 size-56 rounded-full border border-[#52634b]"
      />
      <div className="mx-auto max-w-7xl px-6 py-12 sm:px-10 lg:px-12 lg:py-14">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <div className="inline-flex rounded-xl bg-white px-4 py-2.5">
              <BrandLogo />
            </div>
            <p className="mt-5 mb-3 max-w-md text-sm leading-6 text-[#c0ccc3]">
              FullCart makes it easy to discover everyday essentials and
              standout finds from brands you love. Browse the collection and
              find your next favorite.
            </p>
            <div className="flex flex-col gap-3 text-sm">
              <Link
                href="tel:+18001234567"
                className="flex items-center gap-1.5 transition-colors text-[#c0ccc3] hover:text-white"
              >
                <Phone size={14} aria-hidden="true" />
                <span>+1 (800) 123-4567</span>
              </Link>
              <Link
                href="mailto:support@fullcart.com"
                className="flex items-center gap-1.5 transition-colors text-[#c0ccc3] hover:text-white"
              >
                <Mail size={14} aria-hidden="true" />
                <span>support@fullcart.com</span>
              </Link>
              <p className="flex items-center gap-1.5 transition-colors text-[#c0ccc3]">
                <MapPin size={14} aria-hidden="true" />
                <span>123 Commerce Street, New York, NY 10001</span>
              </p>
            </div>
            <div className="mt-4 flex gap-1.5">
              <Link
                href="#"
                aria-label="View cart"
                className="inline-flex size-9 items-center justify-center rounded-full text-[#c0ccc3] bg-[#f2f4ef38] transition-colors hover:bg-[#f2f4ef] hover:text-[#326e4f]"
              >
                <svg
                  data-prefix="fab"
                  data-icon="facebook-f"
                  className="svg-inline--fa fa-facebook-f size-4"
                  role="img"
                  viewBox="0 0 320 512"
                  aria-hidden="true"
                >
                  <path
                    fill="currentColor"
                    d="M80 299.3l0 212.7 116 0 0-212.7 86.5 0 18-97.8-104.5 0 0-34.6c0-51.7 20.3-71.5 72.7-71.5 16.3 0 29.4 .4 37 1.2l0-88.7C291.4 4 256.4 0 236.2 0 129.3 0 80 50.5 80 159.4l0 42.1-66 0 0 97.8 66 0z"
                  />
                </svg>
              </Link>
              <Link
                href="#"
                aria-label="View cart"
                className="inline-flex size-9 items-center justify-center rounded-full text-[#c0ccc3] bg-[#f2f4ef38] transition-colors hover:bg-[#f2f4ef] hover:text-[#326e4f]"
              >
                <svg
                  data-prefix="fab"
                  data-icon="twitter"
                  className="svg-inline--fa fa-twitter size-4"
                  role="img"
                  viewBox="0 0 512 512"
                  aria-hidden="true"
                >
                  <path
                    fill="currentColor"
                    d="M459.4 151.7c.3 4.5 .3 9.1 .3 13.6 0 138.7-105.6 298.6-298.6 298.6-59.5 0-114.7-17.2-161.1-47.1 8.4 1 16.6 1.3 25.3 1.3 49.1 0 94.2-16.6 130.3-44.8-46.1-1-84.8-31.2-98.1-72.8 6.5 1 13 1.6 19.8 1.6 9.4 0 18.8-1.3 27.6-3.6-48.1-9.7-84.1-52-84.1-103l0-1.3c14 7.8 30.2 12.7 47.4 13.3-28.3-18.8-46.8-51-46.8-87.4 0-19.5 5.2-37.4 14.3-53 51.7 63.7 129.3 105.3 216.4 109.8-1.6-7.8-2.6-15.9-2.6-24 0-57.8 46.8-104.9 104.9-104.9 30.2 0 57.5 12.7 76.7 33.1 23.7-4.5 46.5-13.3 66.6-25.3-7.8 24.4-24.4 44.8-46.1 57.8 21.1-2.3 41.6-8.1 60.4-16.2-14.3 20.8-32.2 39.3-52.6 54.3z"
                  />
                </svg>
              </Link>
              <Link
                href="#"
                aria-label="View cart"
                className="inline-flex size-9 items-center justify-center rounded-full text-[#c0ccc3] bg-[#f2f4ef38] transition-colors hover:bg-[#f2f4ef] hover:text-[#326e4f]"
              >
                <svg
                  data-prefix="fab"
                  data-icon="instagram"
                  className="svg-inline--fa fa-instagram size-4"
                  role="img"
                  viewBox="0 0 448 512"
                  aria-hidden="true"
                >
                  <path
                    fill="currentColor"
                    d="M224.3 141a115 115 0 1 0 -.6 230 115 115 0 1 0 .6-230zm-.6 40.4a74.6 74.6 0 1 1 .6 149.2 74.6 74.6 0 1 1 -.6-149.2zm93.4-45.1a26.8 26.8 0 1 1 53.6 0 26.8 26.8 0 1 1 -53.6 0zm129.7 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM399 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z"
                  />
                </svg>
              </Link>
              <Link
                href="#"
                aria-label="View cart"
                className="inline-flex size-9 items-center justify-center rounded-full text-[#c0ccc3] bg-[#f2f4ef38] transition-colors hover:bg-[#f2f4ef] hover:text-[#326e4f]"
              >
                <svg
                  data-prefix="fab"
                  data-icon="youtube"
                  className="svg-inline--fa fa-youtube size-4"
                  role="img"
                  viewBox="0 0 576 512"
                  aria-hidden="true"
                >
                  <path
                    fill="currentColor"
                    d="M549.7 124.1C543.5 100.4 524.9 81.8 501.4 75.5 458.9 64 288.1 64 288.1 64S117.3 64 74.7 75.5C51.2 81.8 32.7 100.4 26.4 124.1 15 167 15 256.4 15 256.4s0 89.4 11.4 132.3c6.3 23.6 24.8 41.5 48.3 47.8 42.6 11.5 213.4 11.5 213.4 11.5s170.8 0 213.4-11.5c23.5-6.3 42-24.2 48.3-47.8 11.4-42.9 11.4-132.3 11.4-132.3s0-89.4-11.4-132.3zM232.2 337.6l0-162.4 142.7 81.2-142.7 81.2z"
                  />
                </svg>
              </Link>
            </div>
          </div>

          <FooterLinkGroup
            title="Shop"
            links={shopLinks}
            className="lg:col-span-2 pt-7"
          />
          <FooterLinkGroup
            title="Account"
            links={account}
            className="lg:col-span-2 pt-7"
          />
          <FooterLinkGroup
            title="Support & Legal"
            links={support_legal}
            className="lg:col-span-2 pt-7"
          />
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-6 py-5 text-center text-xs text-[#aebbb1] sm:flex-row sm:items-center sm:justify-between sm:px-10 sm:text-left lg:px-12">
          <p>© 2026 FullCart. All rights reserved.</p>
          <p>Made for everyday shopping.</p>
        </div>
      </div>
    </footer>
  );
}

function FooterLinkGroup({
  title,
  links,
  className,
}: {
  title: string;
  links: { label: string; href: string }[];
  className?: string;
}) {
  return (
    <nav aria-label={title} className={className}>
      <h2 className="text-lg font-semibold">{title}</h2>
      <ul className="mt-5 space-y-3">
        {links.map(({ label, href }) => (
          <li key={label}>
            <Link
              href={href}
              className="text-sm text-[#c0ccc3] transition-colors hover:text-white"
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
