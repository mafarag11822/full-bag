"use client";
import Image from "next/image";
import { Eye, Star } from "lucide-react";
import ProductActions from "../ui/ProductActions";
import Link from "next/link";
import { ProductCardProps } from "@/interfaces/productCardProps";
import { cn } from "cn";
import { formatPrice } from "@/lib/utils";

export default function ProductCard({
  title,
  price,
  priceAfterDiscount,
  ratingsAverage,
  ratingsQuantity,
  images,
  imageCover,
  category,
  _id,
}: ProductCardProps) {
  function discountPercent(
    originalPrice: number,
    discountedPrice: number,
  ): number {
    if (!originalPrice || originalPrice <= 0) return 0;
    const percent = ((originalPrice - discountedPrice) / originalPrice) * 100;
    return Math.round(percent);
  }

  return (
    <article className="group max-w-sm overflow-hidden rounded-2xl border border-[#e2e5dc] bg-white shadow-sm transition-all hover:-translate-y-1 hover:border-[#cbd5bd] hover:shadow-lg">
      <Link
        href={"/products/" + _id}
        aria-label={title}
        className="relative block overflow-hidden bg-[#f5f6f2] "
      >
        <span
          className={cn(
            "absolute left-4 top-4 z-10 rounded-full bg-[#326e4f] px-3 py-1.5 text-[10px] font-semibold tracking-wide text-white",
            priceAfterDiscount > 0 ? "block" : "hidden",
          )}
        >
          {discountPercent(price, priceAfterDiscount) + "%"}
        </span>
        <Image
          src={imageCover}
          alt={title}
          width={600}
          height={450}
          unoptimized
          className="aspect-4/3 w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </Link>

      <div className="p-5">
        <p className="text-[10px] font-semibold tracking-[0.16em] text-[#7c856f]">
          {category.name}
        </p>
        <h3 className="mt-2 line-clamp-2 min-h-12 text-base leading-6 font-semibold text-[#192321]">
          {title}
        </h3>
        <div
          className="mt-3 flex items-center gap-1.5 text-[#d6a315]"
          aria-label="Rated 4.1 out of 5 from 10 reviews"
        >
          <Star size={14} fill="currentColor" aria-hidden="true" />
          <span className="text-xs font-medium">{ratingsAverage}</span>
          <span className="text-xs text-[#899084]">({ratingsQuantity})</span>
        </div>
        <div className="mt-4 flex items-start justify-between gap-4 border-t border-[#edf0e9] pt-4">
          <div>
            <p
              className={cn(
                priceAfterDiscount > 0
                  ? "text-sm sm:text-lg font-bold text-[#326e4f]"
                  : "hidden",
              )}
            >
              {formatPrice(priceAfterDiscount)}
            </p>
            <p
              className={cn(
                priceAfterDiscount > 0
                  ? "text-xs text-[#899084] line-through"
                  : "text-sm sm:text-lg font-bold",
              )}
            >
              {formatPrice(price)}
            </p>
          </div>
          <Link
            href={"/products/" + _id}
            className="inline-flex size-7 sm:size-10 items-center justify-center rounded-full border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#526545] border-[#e2e5dc] bg-white text-[#687264] hover:bg-[#f0f5e8] hover:text-[#526545]"
          >
            <Eye className="size-4 sm:size-5" aria-hidden="true" />
          </Link>
        </div>
        <ProductActions
          product={{
            title,
            price,
            priceAfterDiscount,
            ratingsAverage,
            ratingsQuantity,
            images,
            imageCover,
            category,
            _id,
          }}
        />
      </div>
    </article>
  );
}
