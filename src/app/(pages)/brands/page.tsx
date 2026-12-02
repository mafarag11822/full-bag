import { Tag } from "lucide-react";
import PageBanner from "@/components/ui/PageBanner";

export default function Brands() {
  return (
    <main className="min-h-screen bg-[#fafaf8] text-[#192321]">
      <PageBanner
        title="Brands"
        description="Explore trusted brands and find products you love."
        icon={Tag}
      />
      <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 lg:px-12">
        <h2 className="text-2xl font-semibold tracking-tight">Brands</h2>
      </div>
    </main>
  );
}
