"use client";

import { useState, useSyncExternalStore } from "react";
import { Check, Heart, ShoppingCart } from "lucide-react";
import type { ProductCardProps } from "@/interfaces/productCardProps";

type SavedProduct = {
  id: string;
  name: string;
  price: number;
  image: string;
};

type CartItem = SavedProduct & { quantity: number };

const CART_KEY = "fullcart-cart";
const WISHLIST_KEY = "fullcart-wishlist";
const WISHLIST_CHANGE_EVENT = "fullcart-wishlist-change";

function subscribeToWishlist(onStoreChange: () => void) {
  window.addEventListener("storage", onStoreChange);
  window.addEventListener(WISHLIST_CHANGE_EVENT, onStoreChange);

  return () => {
    window.removeEventListener("storage", onStoreChange);
    window.removeEventListener(WISHLIST_CHANGE_EVENT, onStoreChange);
  };
}

function readStoredItems<T>(key: string): T[] {
  try {
    const storedValue = window.localStorage.getItem(key);
    const parsedValue: unknown = storedValue ? JSON.parse(storedValue) : [];
    return Array.isArray(parsedValue) ? (parsedValue as T[]) : [];
  } catch {
    return [];
  }
}

function writeStoredItems<T>(key: string, items: T[]) {
  try {
    window.localStorage.setItem(key, JSON.stringify(items));
    return true;
  } catch {
    return false;
  }
}

function toSavedProduct(product: ProductCardProps): SavedProduct {
  return {
    id: product._id,
    name: product.title,
    price: product.priceAfterDiscount || product.price,
    image: product.imageCover,
  };
}

function isProductWishlisted(productId: string) {
  return readStoredItems<SavedProduct>(WISHLIST_KEY).some(
    (item) => item.id === productId,
  );
}

export default function ProductActions({
  product,
}: {
  product: ProductCardProps;
}) {
  const isWishlisted = useSyncExternalStore(
    subscribeToWishlist,
    () => isProductWishlisted(product._id),
    () => false,
  );
  const [addedToCart, setAddedToCart] = useState(false);

  function addToCart() {
    const items = readStoredItems<CartItem>(CART_KEY);
    const savedProduct = toSavedProduct(product);
    const existingItem = items.find((item) => item.id === savedProduct.id);
    const updatedItems = existingItem
      ? items.map((item) =>
          item.id === savedProduct.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        )
      : [...items, { ...savedProduct, quantity: 1 }];

    if (writeStoredItems(CART_KEY, updatedItems)) {
      setAddedToCart(true);
      window.setTimeout(() => setAddedToCart(false), 1500);
    }
  }

  function toggleWishlist() {
    const items = readStoredItems<SavedProduct>(WISHLIST_KEY);
    const savedProduct = toSavedProduct(product);
    const alreadySaved = items.some((item) => item.id === savedProduct.id);
    const updatedItems = alreadySaved
      ? items.filter((item) => item.id !== savedProduct.id)
      : [...items, savedProduct];

    if (writeStoredItems(WISHLIST_KEY, updatedItems)) {
      window.dispatchEvent(new Event(WISHLIST_CHANGE_EVENT));
    }
  }

  return (
    <div className="mt-4">
      <div className="grid grid-cols-[1fr_auto] items-center gap-2">
        <button
          type="button"
          onClick={addToCart}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#326e4f] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#34855b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#20322a]"
        >
          <ShoppingCart size={15} aria-hidden="true" />
          {addedToCart ? "Added to cart" : "Add"}
          {!addedToCart && <span className="hidden sm:block"> to cart</span>}
        </button>
        <button
          type="button"
          onClick={toggleWishlist}
          aria-pressed={isWishlisted}
          aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
          className={`inline-flex size-7 sm:size-10 items-center justify-center rounded-full border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#526545] ${
            isWishlisted
              ? "border-[#d9e2ce] bg-[#edf2e5] text-[#526545]"
              : "border-[#e2e5dc] bg-white text-[#687264] hover:bg-[#f0f5e8] hover:text-[#526545]"
          }`}
        >
          {isWishlisted ? (
            <Check size={16} aria-hidden="true" />
          ) : (
            <Heart size={16} aria-hidden="true" />
          )}
        </button>
      </div>
    </div>
  );
}
