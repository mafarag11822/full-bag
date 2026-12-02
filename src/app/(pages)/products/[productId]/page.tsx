import { Package } from "lucide-react";
import PageBanner from "@/components/ui/PageBanner";

export default function ProductDetails() {
  return (
    <main className="min-h-screen bg-[#fafaf8] text-[#192321]">
      <PageBanner
        title="Product Details"
        description="Explore the details and find the right fit for you."
        icon={Package}
      />
      <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 lg:px-12">
        <h2 className="text-2xl font-semibold tracking-tight">
          Product Details
        </h2>
      </div>
    </main>
  );
}
