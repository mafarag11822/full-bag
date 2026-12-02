import type { Metadata } from "next";
import Image from "next/image";
import {
  ArrowDown,
  ArrowRight,
  AudioLines,
  Check,
  Headphones,
  Laptop,
  Monitor,
  Mouse,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Watch,
  Zap,
} from "lucide-react";
import Subscribtion from "@/components/ui/subscribtion";
import Carusel from "@/components/ui/carusel";
import Deals from "@/components/ui/deals";
// import CounterWrapper from "@/components/home/CounterWrapper";

export const metadata: Metadata = {
  title: "FullCart | A little upgrade. A big difference.",
  description:
    "Discover everyday tech worth getting excited about. Explore headphones, laptops, wearables, and accessories at TechMart.",
};

const products = [
  {
    id: "audio",
    category: "AUDIO",
    name: "Sony WH-1000XM5",
    description: "Your world. Just quieter.",
    image: "photo-1618366712010-f4ae9c647dcb",
    alt: "Black Sony over-ear wireless headphones",
    tag: "The daily essential",
    features:
      "Immersive noise cancellation, crystal-clear calls, and up to 30 hours of battery life. Made for your commute, your focus time, and everything in between.",
  },
  {
    id: "laptops",
    category: "LAPTOPS",
    name: "MacBook Air",
    description: "Light on weight. Big on possibility.",
    image: "photo-1517336714731-489689fd1ca8",
    alt: "Apple MacBook laptop open on a desk",
    tag: "Work, upgraded",
    features:
      "A beautifully portable laptop with a sharp display and a comfortable keyboard. Bring your next big idea to life, wherever the day takes you.",
  },
  {
    id: "wearables",
    category: "WEARABLES",
    name: "Apple Watch",
    description: "A better day starts on your wrist.",
    image: "photo-1434494878577-86c23bcb06b9",
    alt: "Apple Watch with a light sports band",
    tag: "Move your way",
    features:
      "Keep your activity, notifications, and daily goals close at hand. A little motivation for every step of your routine. Requires a compatible iPhone.",
  },
  {
    id: "accessories",
    category: "ACCESSORIES",
    name: "Everyday essentials",
    description: "Small details. Smoother days.",
    image: "photo-1527864550417-7fd91fc51a46",
    alt: "Minimal wireless computer mouse",
    tag: "Complete your setup",
    features:
      "Thoughtful accessories to make your workspace feel like yours. Explore a more comfortable, more connected way to work and play.",
  },
];

const categories = [
  { name: "Laptops", icon: Laptop, href: "#laptops" },
  { name: "Audio", icon: Headphones, href: "#audio" },
  { name: "Wearables", icon: Watch, href: "#wearables" },
  { name: "Accessories", icon: Mouse, href: "#accessories" },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-[#fafaf8] font-sans text-[#192321] selection:bg-[#c8ed79] [&_a]:outline-offset-4 [&_summary]:outline-offset-4">
      <Carusel />
      <main
        id="main-content"
        className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 pt-12"
      >
        <section
          id="categories"
          aria-labelledby="categories-title"
          className="scroll-mt-3 pb-12 sm:pb-16"
        >
          <div className="mb-7 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="mb-2 text-[10px] font-semibold tracking-[0.18em] text-[#6c7c60]">
                FIND YOUR THING
              </p>
              <h2
                id="categories-title"
                className="text-2xl font-semibold tracking-[-0.04em] sm:text-3xl"
              >
                A world of possibilities.
              </h2>
            </div>
            <p className="text-xs text-[#74796f]">
              What&apos;s next on your wish list?
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
            {categories.map(({ name, icon: Icon, href }) => (
              <a
                key={name}
                href={href}
                className="group flex items-center gap-3 rounded-2xl border border-[#e4e7dd] bg-white px-4 py-6 transition-colors hover:border-[#a7bf8a] hover:bg-[#f0f5e8] sm:px-5"
              >
                <Icon
                  size={26}
                  strokeWidth={1.3}
                  className="shrink-0 text-[#526545]"
                />
                <span className="text-sm font-medium">{name}</span>
                <ArrowRight
                  size={14}
                  className="ml-auto text-[#7e8c73] transition-transform group-hover:translate-x-1"
                />
              </a>
            ))}
          </div>
          <Deals/>
        </section>
        <section
          id="collection"
          aria-labelledby="collection-title"
          className="scroll-mt-8 pb-14 sm:pb-18"
        >
          <div className="mb-7 flex items-end justify-between gap-4">
            <div>
              <p className="mb-2 text-[10px] font-semibold tracking-[0.18em] text-[#6c7c60]">
                THE TECHMART EDIT
              </p>
              <h2
                id="collection-title"
                className="text-2xl font-semibold tracking-[-0.04em] sm:text-3xl"
              >
                Meet your next favorites.
              </h2>
            </div>
            <span className="hidden items-center gap-2 text-xs text-[#6a7166] sm:flex">
              <Sparkles size={15} /> Handpicked for your everyday
            </span>
          </div>
          <div className="grid gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((product) => (
              <article
                key={product.id}
                id={product.id}
                className="group min-w-0 scroll-mt-8"
              >
                <div className="relative overflow-hidden rounded-2xl bg-[#eeefeb]">
                  <Image
                    src={`https://images.unsplash.com/${product.image}?auto=format&fit=crop&w=600&q=80`}
                    alt={product.alt}
                    width={600}
                    height={600}
                    unoptimized
                    className="aspect-square w-full object-cover mix-blend-multiply transition-transform duration-500 motion-safe:group-hover:scale-105"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1.5 text-[9px] font-medium backdrop-blur-sm">
                    {product.tag}
                  </span>
                </div>
                <p className="mt-5 text-[9px] font-semibold tracking-[0.17em] text-[#7c856f]">
                  {product.category}
                </p>
                <h3 className="mt-1.5 text-lg font-semibold tracking-tight">
                  {product.name}
                </h3>
                <p className="mt-1 text-xs leading-5 text-[#74796f]">
                  {product.description}
                </p>
                <details className="mt-4 border-t border-[#e2e5dc] pt-3 text-xs">
                  <summary className="flex cursor-pointer list-none items-center justify-between font-medium text-[#405637]">
                    Explore features <ArrowDown size={14} />
                  </summary>
                  <p className="mt-3 leading-6 text-[#74796f]">
                    {product.features}
                  </p>
                </details>
              </article>
            ))}
          </div>
        </section>
        <Subscribtion />
        <section
          id="why-techmart"
          aria-labelledby="why-title"
          className="scroll-mt-8 pt-10 pb-6 sm:pt-12 sm:pb-8"
        >
          <div className="grid gap-8 sm:grid-cols-3">
            {[
              {
                icon: Sparkles,
                title: "Less searching. More discovering.",
                text: "A considered collection of tech that earns its place in your everyday.",
              },
              {
                icon: ShieldCheck,
                title: "Brands you know and love.",
                text: "Explore familiar favorites from names that keep moving technology forward.",
              },
              {
                icon: Zap,
                title: "Something for your kind of day.",
                text: "Work, unwind, create, or connect. Find an upgrade that feels right for you.",
              },
            ].map(({ icon: Icon, title, text }) => (
              <div key={title} className="text-center">
                <span className="mx-auto mb-4 flex size-11 items-center justify-center rounded-full bg-[#edf2e5] text-[#5c754b]">
                  <Icon size={21} strokeWidth={1.5} />
                </span>
                <h3 className="text-sm font-semibold">{title}</h3>
                <p className="mx-auto mt-2 max-w-xs text-xs leading-6 text-[#74796f]">
                  {text}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
