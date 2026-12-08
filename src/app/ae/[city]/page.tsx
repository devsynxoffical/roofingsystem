import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LandingPage } from "@/components/landing/LandingPage";
import { intlCountries } from "@/lib/international";
import { pageMeta } from "@/lib/seo";

export const dynamicParams = false;
const cities = intlCountries.ae.cities;
const find = (slug: string) => cities.find((c) => c.slug === slug);

export function generateStaticParams() {
  return cities.map((c) => ({ city: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ city: string }> }): Promise<Metadata> {
  const doc = find((await params).city);
  if (!doc) return {};
  return pageMeta({ title: doc.title, description: doc.description, path: doc.path });
}

export default async function Page({ params }: { params: Promise<{ city: string }> }) {
  const doc = find((await params).city);
  if (!doc) notFound();
  return <LandingPage doc={doc} />;
}
