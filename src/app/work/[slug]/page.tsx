import type { Metadata } from "next";
import { CaseStudyView, caseStudyMetadata, caseStudyParams } from "@/components/pages/CaseStudyView";

// Static export: only the known project slugs exist.
export const dynamicParams = false;
export const generateStaticParams = caseStudyParams;

export async function generateMetadata(props: PageProps<"/work/[slug]">): Promise<Metadata> {
  return caseStudyMetadata((await props.params).slug, "en");
}

export default async function CaseStudyPage(props: PageProps<"/work/[slug]">) {
  return <CaseStudyView slug={(await props.params).slug} locale="en" />;
}
