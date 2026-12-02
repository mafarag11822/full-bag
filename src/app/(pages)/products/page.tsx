
import {ShoppingBag} from "lucide-react";
import PageBanner from "@/components/ui/PageBanner";
import ProductCard from "@/components/product/ProductCard";
import apiServices from "@/services/apiServices";

export default async function Products() {
  const products = (await apiServices.getProducts()).data
  return (
    <main className="min-h-screen bg-[#fafaf8] text-[#192321]">
      <PageBanner
        title="All Products"
        description="Explore the collection and find your next favorite."
        icon={ShoppingBag}
      />
      <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 lg:px-12">
        <div className="mb-6">
          <p className="mb-2 text-[10px] font-semibold tracking-[0.18em] text-[#6c7c60]">
            A LIMITED TIME FIND
          </p>
          <h2 className="text-2xl font-semibold tracking-[-0.04em] sm:text-3xl">
            On sale now
          </h2>
          <p className="mt-2 text-sm text-[#74796f]">
            One featured deal from the FullCart collection.
          </p>
        </div>
        <div className="grid gap-x-5 gap-y-8 grid-cols-2 sm:grid-cols-3 lg:grid-cols-4">
          {products.map((product)=>(<ProductCard {...product} key={product._id}/>))}
        </div>
      </div>
    </main>
  );
}
