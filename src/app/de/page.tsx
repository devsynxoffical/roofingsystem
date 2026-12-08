import type { Metadata } from "next";
import { LandingPage } from "@/components/landing/LandingPage";
import { deCountry } from "@/lib/internationalDe";
import { pageMeta } from "@/lib/seo";

const doc = deCountry.hub;
export const metadata: Metadata = pageMeta({ title: doc.title, description: doc.description, path: doc.path });

export default function Page() {
  return <LandingPage doc={doc} />;
}
