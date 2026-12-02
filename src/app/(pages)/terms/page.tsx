import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CreditCard,
  FileText,
  Handshake,
  IdCard,
  Mail,
  RotateCcw,
  Scale,
  Truck,
  UserRoundCheck,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

const articles = [
  {
    number: 1,
    title: "Acceptance of Terms",
    icon: Handshake,
    clauses: [
      "By accessing or using the Service, you acknowledge that you have read, understood, and agree to be bound by these Terms.",
      "If you do not agree to these Terms, you must not access or use the Service.",
      "We reserve the right to modify these Terms at any time, and such modifications shall be effective immediately upon posting.",
    ],
  },
  {
    number: 2,
    title: "User Eligibility",
    icon: UserRoundCheck,
    clauses: [
      "The Service is intended for users who are at least eighteen (18) years of age.",
      "By using the Service, you represent and warrant that you are of legal age to form a binding contract.",
      "If you are accessing the Service on behalf of a legal entity, you represent that you have the authority to bind such entity.",
    ],
  },
  {
    number: 3,
    title: "Account Registration",
    icon: IdCard,
    clauses: [
      "You may be required to create an account to access certain features of the Service.",
      "You agree to provide accurate, current, and complete information during registration.",
      "You are solely responsible for maintaining the confidentiality of your account credentials.",
      "You agree to notify us immediately of any unauthorized use of your account.",
    ],
  },
  {
    number: 4,
    title: "Orders and Payments",
    icon: CreditCard,
    clauses: [
      "All orders placed through the Service are subject to acceptance and availability.",
      "Prices are subject to change without notice prior to order confirmation.",
      "Payment must be made in full at the time of purchase through approved payment methods.",
      "We reserve the right to refuse or cancel any order at our sole discretion.",
    ],
  },
  {
    number: 5,
    title: "Shipping and Delivery",
    icon: Truck,
    clauses: [
      "Shipping times are estimates only and are not guaranteed.",
      "Risk of loss and title for items purchased pass to you upon delivery to the carrier.",
      "We are not responsible for delays caused by carriers, customs, or other factors beyond our control.",
    ],
  },
  {
    number: 6,
    title: "Returns and Refunds",
    icon: RotateCcw,
    clauses: [
      "Our return policy allows returns within 14 days of delivery for most items.",
      "Products must be unused and in original packaging.",
      "Refunds will be processed within 5-7 business days after receiving the returned item.",
    ],
  },
  {
    number: 7,
    title: "Limitation of Liability",
    icon: Scale,
    body: "To the maximum extent permitted by applicable law, FullCart shall not be liable for any indirect, incidental, special, consequential, or punitive damages, or any loss of profits or revenues, whether incurred directly or indirectly.",
  },
  {
    number: 8,
    title: "Contact Us",
    icon: Mail,
    body: "If you have any questions about these Terms, please contact us at",
    email: "support@freshcart.com",
  },
];

function TermsCard({
  number,
  title,
  icon: Icon,
  clauses,
  body,
  email,
}: {
  number: number;
  title: string;
  icon: LucideIcon;
  clauses?: string[];
  body?: string;
  email?: string;
}) {
  return (
    <section className="group rounded-3xl border border-[#e2e5dc] bg-white p-6 shadow-sm transition-all duration-300 hover:border-[#cbd5bd] hover:shadow-lg sm:p-8">
      <div className="mb-5 flex items-start gap-4">
        <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-[#edf2e5] text-[#526545] transition-colors duration-300 group-hover:bg-[#d0ed98]">
          <Icon size={21} strokeWidth={1.7} aria-hidden="true" />
        </span>
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#6c7c60]">
            Article {number}
          </span>
          <h2 className="text-xl font-semibold tracking-tight text-[#192321]">
            {title}
          </h2>
        </div>
      </div>

      {clauses ? (
        <div className="space-y-3">
          {clauses.map((clause, index) => (
            <div
              key={clause}
              className="flex items-start gap-3 text-sm leading-relaxed text-[#596154]"
            >
              <span className="mt-0.5 shrink-0 rounded-md bg-[#edf2e5] px-2 py-0.5 text-xs font-bold text-[#526545]">
                {number}.{index + 1}
              </span>
              <p>{clause}</p>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-sm leading-relaxed text-[#596154]">
          {body}{" "}
          {email && (
            <a
              href={`mailto:${email}`}
              className="font-semibold text-[#526545] hover:underline"
            >
              {email}
            </a>
          )}
        </p>
      )}
    </section>
  );
}

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-[#fafaf8] text-[#192321]">
      <header className="relative overflow-hidden bg-[#21342c] text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-36 size-96 rounded-full border border-[#52634b]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-4 -top-20 size-64 rounded-full border border-[#52634b]"
        />
        <div className="relative mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-14 lg:px-12">
          <nav
            aria-label="Breadcrumb"
            className="mb-7 flex items-center gap-2 text-sm text-[#c0ccc3]"
          >
            <Link href="/" className="transition-colors hover:text-white">
              Home
            </Link>
            <span aria-hidden="true" className="text-white/40">
              /
            </span>
            <span aria-current="page" className="font-medium text-white">
              Terms of Service
            </span>
          </nav>
          <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:gap-6">
            <span className="flex size-16 shrink-0 items-center justify-center rounded-2xl border border-[#728566] bg-[#314939] text-[#d0ed98] shadow-xl sm:size-20 sm:rounded-3xl">
              <FileText size={33} strokeWidth={1.5} aria-hidden="true" />
            </span>
            <div>
              <h1 className="text-3xl font-semibold tracking-[-0.05em] sm:text-4xl lg:text-5xl">
                Terms of Service
              </h1>
              <p className="mt-2 text-sm text-[#c0ccc3] sm:text-base">
                Last updated: February 2026
              </p>
            </div>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-5 py-9 sm:px-8 sm:py-12 lg:px-12">
        <section className="mb-9 rounded-3xl border border-[#d9e2ce] bg-[#e9efdf] p-5 sm:mb-12 sm:p-8">
          <div className="flex items-start gap-4">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#d0ed98] text-[#405637]">
              <FileText size={21} aria-hidden="true" />
            </span>
            <div>
              <h2 className="mb-2 text-lg font-semibold text-[#26362c]">
                Important Notice
              </h2>
              <p className="leading-relaxed text-[#465444]">
                By accessing and using FullCart, you accept and agree to be
                bound by the terms and provisions of this agreement. Please
                read these terms carefully before using our services.
              </p>
            </div>
          </div>
        </section>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2 lg:gap-7">
          {articles.map((article) => (
            <TermsCard key={article.number} {...article} />
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-[#e2e5dc] pt-7 sm:flex-row">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-xl bg-[#edf0e9] px-5 py-3 text-sm font-medium text-[#39463c] transition-colors hover:bg-[#e2e7dc]"
          >
            <ArrowLeft size={16} aria-hidden="true" /> Back to Home
          </Link>
          <Link
            href="/privacy"
            className="inline-flex items-center gap-2 rounded-xl bg-[#326e4f] px-5 py-3 text-sm font-medium text-white shadow-sm transition-colors hover:bg-[#28593f]"
          >
            View Privacy Policy <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </main>
  );
}
