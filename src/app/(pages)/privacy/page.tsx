import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Clock3,
  Cookie,
  Database,
  LockKeyhole,
  Mail,
  Share2,
  Shield,
  ShieldCheck,
  UserCheck,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

const articles = [
  {
    number: 1,
    title: "Information We Collect",
    icon: Database,
    clauses: [
      {
        lead: "Personal Data:",
        text: "Name, email address, phone number, and shipping address.",
      },
      {
        lead: "Payment Data:",
        text: "Credit card information processed securely through our payment providers.",
      },
      {
        lead: "Technical Data:",
        text: "IP address, browser type, device information, and access times.",
      },
      {
        lead: "Usage Data:",
        text: "Pages viewed, products browsed, and actions taken within our platform.",
      },
    ],
  },
  {
    number: 2,
    title: "How We Use Your Information",
    icon: ShieldCheck,
    clauses: [
      { text: "To process and fulfill your orders." },
      { text: "To send order confirmations and shipping updates." },
      { text: "To provide customer support and respond to inquiries." },
      { text: "To improve our products, services, and user experience." },
      { text: "To send promotional communications (with your consent)." },
    ],
  },
  {
    number: 3,
    title: "Data Protection",
    icon: LockKeyhole,
    clauses: [
      { text: "We implement industry-standard encryption (SSL/TLS) for all data transfers." },
      { text: "Payment information is processed by PCI-compliant payment providers." },
      { text: "We conduct regular security audits and vulnerability assessments." },
      { text: "Access to personal data is restricted to authorized personnel only." },
    ],
  },
  {
    number: 4,
    title: "Information Sharing",
    icon: Share2,
    clauses: [
      { text: "We do not sell, trade, or rent your personal information to third parties." },
      { text: "We may share data with trusted service providers who assist in our operations." },
      { text: "We may disclose information when required by law or to protect our rights." },
    ],
  },
  {
    number: 5,
    title: "Your Rights",
    icon: UserCheck,
    clauses: [
      { lead: "Access:", text: "Request a copy of your personal data." },
      { lead: "Rectification:", text: "Request correction of inaccurate data." },
      { lead: "Erasure:", text: "Request deletion of your personal data." },
      { lead: "Portability:", text: "Request your data in a portable format." },
      { lead: "Opt-out:", text: "Unsubscribe from marketing communications at any time." },
    ],
  },
  {
    number: 6,
    title: "Cookies",
    icon: Cookie,
    clauses: [
      { text: "We use cookies to enhance your browsing experience and remember preferences." },
      { text: "You can control cookie settings through your browser preferences." },
      { text: "Disabling cookies may affect the functionality of certain features." },
    ],
  },
  {
    number: 7,
    title: "Data Retention",
    icon: Clock3,
    body: "We retain your personal information only for as long as necessary to fulfill the purposes outlined in this policy, or as required by law. Account data is deleted within 30 days of account closure upon request.",
  },
  {
    number: 8,
    title: "Contact Us",
    icon: Mail,
    body: "For questions about this Privacy Policy or to exercise your rights, contact our Data Protection Officer at",
    email: "privacy@freshcart.com",
  },
];

function PrivacyCard({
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
  clauses?: { lead?: string; text: string }[];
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
          {clauses.map(({ lead, text }, index) => (
            <div
              key={`${number}.${index + 1}`}
              className="flex items-start gap-3 text-sm leading-relaxed text-[#596154]"
            >
              <span className="mt-0.5 shrink-0 rounded-md bg-[#edf2e5] px-2 py-0.5 text-xs font-bold text-[#526545]">
                {number}.{index + 1}
              </span>
              <p>
                {lead && (
                  <strong className="font-semibold text-[#39463c]">
                    {lead} {" "}
                  </strong>
                )}
                {text}
              </p>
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

export default function PrivacyPage() {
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
              Privacy Policy
            </span>
          </nav>
          <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:gap-6">
            <span className="flex size-16 shrink-0 items-center justify-center rounded-2xl border border-[#728566] bg-[#314939] text-[#d0ed98] shadow-xl sm:size-20 sm:rounded-3xl">
              <Shield size={34} strokeWidth={1.5} aria-hidden="true" />
            </span>
            <div>
              <h1 className="text-3xl font-semibold tracking-[-0.05em] sm:text-4xl lg:text-5xl">
                Privacy Policy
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
              <ShieldCheck size={21} aria-hidden="true" />
            </span>
            <div>
              <h2 className="mb-2 text-lg font-semibold text-[#26362c]">
                Your Privacy Matters
              </h2>
              <p className="leading-relaxed text-[#465444]">
                This Privacy Policy describes how FullCart collects, uses, and
                protects your personal information when you use our services.
                We are committed to ensuring that your privacy is protected.
              </p>
            </div>
          </div>
        </section>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2 lg:gap-7">
          {articles.map((article) => (
            <PrivacyCard key={article.number} {...article} />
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
            href="/terms"
            className="inline-flex items-center gap-2 rounded-xl bg-[#326e4f] px-5 py-3 text-sm font-medium text-white shadow-sm transition-colors hover:bg-[#28593f]"
          >
            View Terms of Service <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </main>
  );
}
