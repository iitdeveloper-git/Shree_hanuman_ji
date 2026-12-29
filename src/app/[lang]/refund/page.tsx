import type { Metadata } from "next";
import { PolicyPage } from "@/components/PolicyPage";
import { policies } from "@/content/policies";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[lang]/refund">): Promise<Metadata> {
  return pageMetadata("refund", (await params).lang, policies.refund.lead);
}

export default async function Refund({ params }: PageProps<"/[lang]/refund">) {
  return <PolicyPage lang={(await params).lang} slug="refund" />;
}
