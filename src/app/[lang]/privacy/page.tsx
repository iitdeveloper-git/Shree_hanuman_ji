import type { Metadata } from "next";
import { PolicyPage } from "@/components/PolicyPage";
import { policies } from "@/content/policies";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[lang]/privacy">): Promise<Metadata> {
  return pageMetadata("privacy", (await params).lang, policies.privacy.lead);
}

export default async function Privacy({ params }: PageProps<"/[lang]/privacy">) {
  return <PolicyPage lang={(await params).lang} slug="privacy" />;
}
