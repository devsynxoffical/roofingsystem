import type { Metadata } from "next";
import { LandingPage } from "@/components/landing/LandingPage";
import { internationalHub } from "@/lib/international";
import { pageMeta } from "@/lib/seo";

const doc = internationalHub;
export const metadata: Metadata = pageMeta({ title: doc.title, description: doc.description, path: doc.path });

export default function Page() {
  return <LandingPage doc={doc} />;
}
