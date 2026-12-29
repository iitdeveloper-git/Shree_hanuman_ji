import type { Metadata } from "next";
import { PolicyPage } from "@/components/PolicyPage";
import { policies } from "@/content/policies";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[lang]/terms">): Promise<Metadata> {
  return pageMetadata("terms", (await params).lang, policies.terms.lead);
}

export default async function Terms({ params }: PageProps<"/[lang]/terms">) {
  return <PolicyPage lang={(await params).lang} slug="terms" />;
}
