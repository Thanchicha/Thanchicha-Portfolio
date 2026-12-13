import type { Metadata } from "next";
import { CaseStudyView, caseStudyMetadata, caseStudyParams } from "@/components/pages/CaseStudyView";

export const dynamicParams = false;
export const generateStaticParams = caseStudyParams;

export async function generateMetadata(props: PageProps<"/th/work/[slug]">): Promise<Metadata> {
  return caseStudyMetadata((await props.params).slug, "th");
}

export default async function ThaiCaseStudyPage(props: PageProps<"/th/work/[slug]">) {
  return <CaseStudyView slug={(await props.params).slug} locale="th" />;
}
