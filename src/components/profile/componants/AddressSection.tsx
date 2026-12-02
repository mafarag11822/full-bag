import { MapPin, Plus } from "lucide-react";

export default function AddressSection() {
  return (
    <section aria-labelledby="addresses-title" className="min-w-0 flex-1">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2
            id="addresses-title"
            className="text-xl font-semibold tracking-tight text-[#192321]"
          >
            My Addresses
          </h2>
          <p className="mt-1 text-sm text-[#74796f]">
            Manage your saved delivery addresses
          </p>
        </div>
        <button
          type="button"
          className="inline-flex items-center justify-center gap-2 self-start rounded-xl bg-[#326e4f] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#28593f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#326e4f] sm:self-auto"
        >
          <Plus size={16} aria-hidden="true" />
          Add Address
        </button>
      </div>

      <div className="rounded-3xl border border-[#e2e5dc] bg-white px-5 py-12 text-center shadow-sm sm:px-8 sm:py-14">
        <span className="mx-auto mb-5 flex size-20 items-center justify-center rounded-full bg-[#f0f2ed] text-[#899084]">
          <MapPin size={31} strokeWidth={1.5} aria-hidden="true" />
        </span>
        <h3 className="mb-2 text-lg font-semibold text-[#192321]">
          No Addresses Yet
        </h3>
        <p className="mx-auto mb-6 max-w-sm text-sm leading-6 text-[#74796f]">
          Add your first delivery address to make checkout faster and easier.
        </p>
        <button
          type="button"
          className="inline-flex items-center gap-2 rounded-xl bg-[#326e4f] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#28593f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#326e4f]"
        >
          <Plus size={16} aria-hidden="true" />
          Add Your First Address
        </button>
      </div>
    </section>
  );
}
