import type { Metadata } from "next";
import { PagePlaceholder } from "@/dashboard/PagePlaceholder";

export const metadata: Metadata = { title: "Education" };

export default function Page() {
  return <PagePlaceholder title="Education" />;
}
