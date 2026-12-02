"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronRight, MapPin, Settings } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import AddressSection from "./componants/AddressSection";
import SettingsSection from "./componants/settingsSection/SettingsSection";

type Section = string;

type SidebarItem = {
  label: string;
  icon: LucideIcon;
  section?: Section;
  href?: string;
};

const sidebarItems: SidebarItem[] = [
  {
    label: "My Addresses",
    section: "addresses",
    href: "/profile/addresses",
    icon: MapPin,
  },
  {
    label: "Settings",
    section: "settings",
    href: "/profile/settings",
    icon: Settings,
  },
];
export default function ProfileSections({
  initialSection = "addresses",
}: {
  initialSection?: Section;
}) {
  const [activeSection, setActiveSection] = useState<Section>(initialSection);

  return (
    <div className="flex flex-col gap-6 lg:flex-row lg:gap-8">
      <aside className="w-full shrink-0 lg:w-72">
        <nav
          aria-label="Account navigation"
          className="overflow-hidden rounded-2xl border border-[#e2e5dc] bg-white shadow-sm"
        >
          <div className="border-b border-[#edf0e9] p-4">
            <h2 className="font-semibold text-[#192321]">My Account</h2>
          </div>
          <ul className="space-y-1 p-2">
            {sidebarItems.map(({ label, section, href, icon: Icon }) => {
              const active = section === activeSection;
              const className = `group flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left transition-colors ${
                active
                  ? "bg-[#edf2e5] text-[#405637]"
                  : "text-[#596154] hover:bg-[#f6f8f2] hover:text-[#405637]"
              }`;

              return (
                <li key={label}>
                  {section && href ? (
                    <Link
                      href={href}
                      aria-current={active ? "page" : undefined}
                      className={className}
                    >
                      <span
                        className={`flex size-9 items-center justify-center rounded-lg transition-colors ${
                          active
                            ? "bg-[#326e4f] text-white"
                            : "bg-[#f0f2ed] text-[#687264] group-hover:bg-[#e9efdf]"
                        }`}
                      >
                        <Icon size={16} aria-hidden="true" />
                      </span>
                      <span className="flex-1 text-sm font-medium">
                        {label}
                      </span>
                      <ChevronRight
                        size={14}
                        className={active ? "text-[#526545]" : "text-[#a0a79b]"}
                        aria-hidden="true"
                      />
                    </Link>
                  ) : (
                    <Link href={href ?? "/"} className={className}>
                      <span className="flex size-9 items-center justify-center rounded-lg bg-[#f0f2ed] text-[#687264] transition-colors group-hover:bg-[#e9efdf]">
                        <Icon size={16} aria-hidden="true" />
                      </span>
                      <span className="flex-1 text-sm font-medium">
                        {label}
                      </span>
                      <ChevronRight
                        size={14}
                        className="text-[#a0a79b]"
                        aria-hidden="true"
                      />
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>
      </aside>

      {activeSection === "addresses" ? <AddressSection /> : <SettingsSection />}
    </div>
  );
}
