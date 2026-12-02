import { MapPin } from "lucide-react";
import ProfileSections from "@/components/profile/ProfileSections";
import PageBanner from "@/components/ui/PageBanner";

export default function ProfileAddressesPage() {
  return (
    <main className="min-h-screen bg-[#fafaf8] text-[#192321]">
      <PageBanner
        title="My Account"
        description="Manage your addresses and account settings"
        icon={MapPin}
      />
      <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8 lg:px-12">
        <ProfileSections initialSection="addresses" />
      </div>
    </main>
  );
}
