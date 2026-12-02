import { LayoutGrid } from "lucide-react";
import PageBanner from "@/components/ui/PageBanner";

export default function Categories() {
  return (
    <main className="min-h-screen bg-[#fafaf8] text-[#192321]">
      <PageBanner
        title="Categories"
        description="Browse by category and discover something new."
        icon={LayoutGrid}
      />
      <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 lg:px-12">
        <h2 className="text-2xl font-semibold tracking-tight">Categories</h2>
      </div>
    </main>
  );
}
