import { Mail, MapPin, Phone } from "lucide-react";
import type { Metadata } from "next";
import { ContactForm } from "@/dashboard/pages/ContactForm";
import { SectionCard } from "@/dashboard/SectionCard";
import { SocialIcons } from "@/dashboard/SocialIcons";
import { staticData } from "@/data/staticData";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Shiam Hossain about a role, project or idea.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const { contact_section } = staticData;
  const items = [
    ...contact_section.email.map((v) => ({ icon: Mail, label: "Email", value: v, href: `mailto:${v}` })),
    ...contact_section.phone.map((v) => ({ icon: Phone, label: "Phone", value: v, href: `tel:${v.replace(/[^+\d]/g, "")}` })),
    ...contact_section.location.map((v) => ({ icon: MapPin, label: "Location", value: v, href: undefined })),
  ];

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
      <SectionCard title={contact_section.section_title} description={contact_section.sub_title} className="lg:col-span-2">
        <ContactForm />
      </SectionCard>
      <SectionCard title="Contact details" contentClassName="flex flex-col gap-5">
        <ul className="flex flex-col gap-4">
          {items.map(({ icon: Icon, label, value, href }) => (
            <li key={value} className="flex items-center gap-3">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                <Icon className="size-4" aria-hidden="true" />
              </span>
              <span className="flex min-w-0 flex-col text-sm">
                <span className="text-xs text-muted-foreground">{label}</span>
                {href ? <a href={href} className="truncate font-medium hover:underline">{value}</a> : <span className="font-medium">{value}</span>}
              </span>
            </li>
          ))}
        </ul>
        <SocialIcons className="mt-auto" />
      </SectionCard>
    </div>
  );
}
