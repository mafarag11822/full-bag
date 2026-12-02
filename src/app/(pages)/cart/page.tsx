import { ShoppingCart } from "lucide-react";
import PageBanner from "@/components/ui/PageBanner";
import SavedProducts from "@/components/ui/SavedProducts";

export default function Cart() {
  return (
    <main className="min-h-screen bg-[#fafaf8] text-[#192321]">
      <PageBanner
        title="Shopping Cart"
        description="Review the items you are planning to take home."
        icon={ShoppingCart}
      />
      <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 lg:px-12">
        <SavedProducts mode="cart" />
      </div>
    </main>
  );
}
