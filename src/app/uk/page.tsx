import type { Metadata } from "next";
import { LandingPage } from "@/components/landing/LandingPage";
import { intlCountries } from "@/lib/international";
import { pageMeta } from "@/lib/seo";

const doc = intlCountries.uk.hub;
export const metadata: Metadata = pageMeta({ title: doc.title, description: doc.description, path: doc.path });

export default function Page() {
  return <LandingPage doc={doc} />;
}
