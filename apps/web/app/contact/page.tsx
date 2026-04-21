import type { Metadata } from "next";
import ContactPageSection from "@/components/sections/ContactPage";
import { getContactPage } from "@/lib/queries";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const page = await getContactPage();
  return buildMetadata(page?.seo);
}

export default async function ContactRoute() {
  const page = await getContactPage();
  return <ContactPageSection data={page} />;
}
