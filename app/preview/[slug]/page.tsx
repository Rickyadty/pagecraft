import { notFound } from "next/navigation";
import type { Metadata } from "next";
import ClientLandingPage from "@/components/client/ClientLandingPage";
import { TEMPLATES, getTemplateBySlug } from "@/lib/data";

export function generateStaticParams() {
  return TEMPLATES.map((t) => ({ slug: t.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const template = getTemplateBySlug(params.slug);
  if (!template) {
    return { title: "Template Tidak Ditemukan | PageCraft" };
  }
  return {
    title: `Live Preview: ${template.name} (${template.category}) | PageCraft`,
    description: template.desc,
  };
}

export default function PreviewTemplatePage({ params }: { params: { slug: string } }) {
  const template = getTemplateBySlug(params.slug);
  if (!template) notFound();

  return <ClientLandingPage template={template} />;
}
