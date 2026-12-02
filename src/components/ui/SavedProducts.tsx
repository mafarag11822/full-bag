"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Heart,
  Minus,
  Plus,
  ShoppingCart,
  Trash2,
} from "lucide-react";

type Product = {
  id: string;
  name: string;
  price: number;
  image: string;
};

type CartItem = Product & { quantity: number };
type Mode = "cart" | "wishlist";

const storageKeys = {
  cart: "fullcart-cart",
  wishlist: "fullcart-wishlist",
} as const;

function readItems<T>(key: string): T[] {
  try {
    const saved = window.localStorage.getItem(key);
    const parsed: unknown = saved ? JSON.parse(saved) : [];
    return Array.isArray(parsed) ? (parsed as T[]) : [];
  } catch {
    return [];
  }
}

export default function SavedProducts({ mode }: { mode: Mode }) {
  const [items, setItems] = useState<CartItem[] | Product[]>([]);
  const [loaded, setLoaded] = useState(false);
  const isCart = mode === "cart";
  const pageItems = items as (CartItem | Product)[];

  useEffect(() => {
    setItems(
      isCart
        ? readItems<CartItem>(storageKeys.cart)
        : readItems<Product>(storageKeys.wishlist),
    );
    setLoaded(true);
  }, [isCart]);

  function saveItems(updatedItems: (CartItem | Product)[]) {
    setItems(updatedItems as CartItem[] | Product[]);
    window.localStorage.setItem(
      storageKeys[mode],
      JSON.stringify(updatedItems),
    );
  }

  function removeItem(id: string) {
    saveItems(pageItems.filter((item) => item.id !== id));
  }

  function changeQuantity(id: string, change: number) {
    const updatedItems = pageItems
      .map((item) => {
        if (item.id !== id || !isCart) return item;
        const cartItem = item as CartItem;
        return { ...cartItem, quantity: cartItem.quantity + change };
      })
      .filter((item) => !isCart || (item as CartItem).quantity > 0);

    saveItems(updatedItems);
  }

  const total = isCart
    ? pageItems.reduce(
        (sum, item) => sum + item.price * (item as CartItem).quantity,
        0,
      )
    : 0;

  if (!loaded) return <div className="min-h-48" aria-busy="true" />;

  if (pageItems.length === 0) {
    return (
      <section className="rounded-2xl border border-[#e2e5dc] bg-white px-6 py-12 text-center sm:py-16">
        <span className="mx-auto flex size-12 items-center justify-center rounded-full bg-[#edf2e5] text-[#526545]">
          {isCart ? (
            <ShoppingCart size={20} aria-hidden="true" />
          ) : (
            <Heart size={20} aria-hidden="true" />
          )}
        </span>
        <h2 className="mt-4 text-lg font-semibold text-[#192321]">
          {isCart ? "Your cart is empty" : "Your wishlist is empty"}
        </h2>
        <p className="mt-2 text-sm text-[#74796f]">
          {isCart
            ? "Add something you love and it will show up here."
            : "Save products here to keep them close."}
        </p>
        <Link
          href="/products"
          className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#20322a] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[#3e5743]"
        >
          Explore products <ArrowRight size={15} aria-hidden="true" />
        </Link>
      </section>
    );
  }

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[1fr_300px]">
      <div className="space-y-3">
        {pageItems.map((item) => (
          <article
            key={item.id}
            className="flex flex-wrap items-center gap-4 rounded-2xl border border-[#e2e5dc] bg-white p-4 sm:flex-nowrap sm:p-5"
          >
            <Link
              href={`/products/${item.id}`}
              className="relative size-24 shrink-0 overflow-hidden rounded-xl bg-[#f5f6f2]"
            >
              <Image
                src={item.image}
                alt={item.name}
                fill
                sizes="96px"
                unoptimized
                className="object-contain p-2"
              />
            </Link>
            <div className="min-w-0 flex-1">
              <Link
                href={`/products/${item.id}`}
                className="line-clamp-2 text-sm font-semibold text-[#192321] hover:text-[#526545]"
              >
                {item.name}
              </Link>
              <p className="mt-2 text-sm font-semibold text-[#526545]">
                {item.price.toLocaleString()} EGP
              </p>
            </div>
            {isCart && (
              <div className="flex items-center gap-2 rounded-full border border-[#e2e5dc] p-1">
                <button
                  type="button"
                  aria-label={`Decrease quantity of ${item.name}`}
                  onClick={() => changeQuantity(item.id, -1)}
                  className="flex size-8 items-center justify-center rounded-full text-[#596154] hover:bg-[#f0f5e8]"
                >
                  <Minus size={14} aria-hidden="true" />
                </button>
                <span className="min-w-5 text-center text-sm font-medium">
                  {(item as CartItem).quantity}
                </span>
                <button
                  type="button"
                  aria-label={`Increase quantity of ${item.name}`}
                  onClick={() => changeQuantity(item.id, 1)}
                  className="flex size-8 items-center justify-center rounded-full text-[#596154] hover:bg-[#f0f5e8]"
                >
                  <Plus size={14} aria-hidden="true" />
                </button>
              </div>
            )}
            <button
              type="button"
              aria-label={`Remove ${item.name} from ${isCart ? "cart" : "wishlist"}`}
              onClick={() => removeItem(item.id)}
              className="flex size-9 shrink-0 items-center justify-center rounded-full text-[#899084] transition-colors hover:bg-red-50 hover:text-red-600"
            >
              <Trash2 size={16} aria-hidden="true" />
            </button>
          </article>
        ))}
      </div>

      {isCart && (
        <aside className="rounded-2xl border border-[#e2e5dc] bg-white p-5">
          <h2 className="text-base font-semibold text-[#192321]">
            Order summary
          </h2>
          <div className="mt-4 flex items-center justify-between border-t border-[#edf0e9] pt-4 text-sm">
            <span className="text-[#596154]">Subtotal</span>
            <span className="font-semibold text-[#192321]">
              {total.toLocaleString()} EGP
            </span>
          </div>
          <p className="mt-2 text-xs leading-5 text-[#899084]">
            Shipping and any applicable fees are calculated at checkout.
          </p>
        </aside>
      )}
    </div>
  );
}
