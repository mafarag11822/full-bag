import Link from "next/link";
import type { ReactNode } from "react";
import {
  ArrowRight,
  Clock3,
  HelpCircle,
  Headset,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaXTwitter,
} from "react-icons/fa6";

const socialLinks = [
  { label: "Facebook", icon: FaFacebookF },
  { label: "Twitter", icon: FaXTwitter },
  { label: "Instagram", icon: FaInstagram },
  { label: "LinkedIn", icon: FaLinkedinIn },
];

function ContactCard({
  icon: Icon,
  title,
  children,
}: {
  icon: LucideIcon;
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="rounded-2xl border border-[#e2e5dc] bg-white p-5 shadow-[0_8px_24px_-18px_rgba(33,52,44,0.35)] sm:p-6">
      <div className="flex items-start gap-4">
        <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#edf2e5] text-[#526545]">
          <Icon size={19} strokeWidth={1.7} aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <h2 className="mb-1 text-sm font-semibold text-[#192321]">{title}</h2>
          {children}
        </div>
      </div>
    </section>
  );
}

const fieldClassName =
  "w-full rounded-xl border border-[#dfe4d9] bg-white px-4 py-3 text-sm text-[#192321] outline-none transition placeholder:text-[#899084] focus:border-[#91aa75] focus:ring-2 focus:ring-[#91aa75]/20";

export default function ContactPage() {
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
        <div className="relative mx-auto max-w-7xl px-5 py-9 sm:px-8 sm:py-12 lg:px-12">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex flex-wrap items-center gap-2 text-xs text-[#c0ccc3]"
          >
            <Link href="/" className="transition-colors hover:text-white">
              Home
            </Link>
            <span aria-hidden="true" className="text-white/40">
              /
            </span>
            <span aria-current="page" className="font-medium text-white">
              Contact Us
            </span>
          </nav>
          <div className="flex items-center gap-4 sm:gap-5">
            <span className="flex size-14 shrink-0 items-center justify-center rounded-2xl border border-[#728566] bg-[#314939] text-[#d0ed98] shadow-lg sm:size-16">
              <Headset size={27} strokeWidth={1.6} aria-hidden="true" />
            </span>
            <div>
              <h1 className="text-3xl font-semibold tracking-tighter sm:text-4xl">
                Contact Us
              </h1>
              <p className="mt-1 text-sm text-[#c0ccc3] sm:text-base">
                We&apos;d love to hear from you. Get in touch with our team.
              </p>
            </div>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-5 py-9 sm:px-8 sm:py-12 lg:px-12">
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-3 lg:gap-8">
          <aside className="space-y-4 lg:col-span-1">
            <ContactCard icon={Phone} title="Phone">
              <p className="mb-2 text-xs text-[#74796f]">
                Sun-Wen from 8am to 6pm
              </p>
              <a
                href="tel:+18001234567"
                className="text-sm font-medium text-[#526545] hover:underline"
              >
                +1 (800) 123-4567
              </a>
            </ContactCard>

            <ContactCard icon={Mail} title="Email">
              <p className="mb-2 text-xs text-[#74796f]">
                We&apos;ll respond within 24 hours
              </p>
              <a
                href="mailto:support@freshcart.com"
                className="break-all text-sm font-medium text-[#526545] hover:underline"
              >
                support@fullcart.com
              </a>
            </ContactCard>

            <ContactCard icon={MapPin} title="Office">
              <p className="text-sm leading-6 text-[#74796f]">
                123 Commerce Street
                <br />
                New York, NY 10001
                <br />
                United States
              </p>
            </ContactCard>

            <ContactCard icon={Clock3} title="Business Hours">
              <p className="text-sm leading-6 text-[#74796f]">
                Sunday - Wensday: 8am - 6pm
                <br />
                Thrusday: 9am - 4pm
                <br />
                Friday: Closed
              </p>
            </ContactCard>

            <section className="rounded-2xl border border-[#e2e5dc] bg-white p-5 shadow-[0_8px_24px_-18px_rgba(33,52,44,0.35)] sm:p-6">
              <h2 className="mb-4 text-sm font-semibold text-[#192321]">
                Follow Us
              </h2>
              <div className="flex items-center gap-3">
                {socialLinks.map(({ label, icon: Icon }) => (
                  <a
                    key={label}
                    href="#"
                    aria-label={label}
                    className="flex size-10 items-center justify-center rounded-full bg-[#f0f2ed] text-sm font-semibold text-[#687264] transition-colors hover:bg-[#21342c] hover:text-white"
                  >
                    <Icon size={16} aria-hidden="true" />
                  </a>
                ))}
              </div>
            </section>
          </aside>

          <div className="space-y-5 lg:col-span-2">
            <section className="rounded-2xl border border-[#e2e5dc] bg-white p-5 shadow-[0_8px_24px_-18px_rgba(33,52,44,0.35)] sm:p-7 lg:p-8">
              <div className="mb-6 flex items-center gap-3">
                <span className="flex size-11 items-center justify-center rounded-xl bg-[#edf2e5] text-[#526545]">
                  <Headset size={19} strokeWidth={1.7} aria-hidden="true" />
                </span>
                <div>
                  <h2 className="text-lg font-semibold tracking-tight text-[#192321]">
                    Send us a Message
                  </h2>
                  <p className="text-sm text-[#74796f]">
                    Fill out the form and we&apos;ll get back to you
                  </p>
                </div>
              </div>

              <form className="space-y-5">
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                  <div>
                    <label
                      htmlFor="name"
                      className="mb-2 block text-sm font-medium text-[#39463c]"
                    >
                      Full Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      placeholder="ُEnter full name"
                      className={fieldClassName}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="mb-2 block text-sm font-medium text-[#39463c]"
                    >
                      Email Address
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      placeholder="email@example.com"
                      className={fieldClassName}
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="subject"
                    className="mb-2 block text-sm font-medium text-[#39463c]"
                  >
                    Subject
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    required
                    defaultValue=""
                    className={`${fieldClassName} bg-white`}
                  >
                    <option value="">Select a subject</option>
                    <option value="general">General Inquiry</option>
                    <option value="order">Order Support</option>
                    <option value="shipping">Shipping Question</option>
                    <option value="returns">Returns &amp; Refunds</option>
                    <option value="product">Product Information</option>
                    <option value="feedback">Feedback &amp; Suggestions</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="mb-2 block text-sm font-medium text-[#39463c]"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    placeholder="How can we help you?"
                    className={`${fieldClassName} resize-none`}
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#20322a] px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#3e5743] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#20322a] disabled:cursor-not-allowed disabled:opacity-70 md:w-auto"
                >
                  <Send size={16} aria-hidden="true" />
                  Send Message
                </button>
              </form>
            </section>

            <section className="rounded-2xl border border-[#d9e2ce] bg-[#e9efdf] p-5 sm:p-6">
              <div className="flex items-start gap-4">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#526545] shadow-sm">
                  <HelpCircle size={21} strokeWidth={1.7} aria-hidden="true" />
                </span>
                <div>
                  <h2 className="mb-1 text-sm font-semibold text-[#192321]">
                    Looking for quick answers?
                  </h2>
                  <p className="mb-3 text-sm leading-6 text-[#596154]">
                    Check out our Help Center for frequently asked questions
                    about orders, shipping, returns, and more.
                  </p>
                  <Link
                    href="/help"
                    className="inline-flex items-center gap-1 text-sm font-medium text-[#526545] hover:underline"
                  >
                    Visit Help Center <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}
