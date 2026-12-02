import { Heart } from "lucide-react";
import PageBanner from "@/components/ui/PageBanner";
import SavedProducts from "@/components/ui/SavedProducts";

export default function Wishlist() {
  return (
    <main className="min-h-screen bg-[#fafaf8] text-[#192321]">
      <PageBanner
        title="My Wishlist"
        description="Keep the products you love close at hand."
        icon={Heart}
      />
      <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 lg:px-12">
        <SavedProducts mode="wishlist" />
      </div>
    </main>
  );
}
