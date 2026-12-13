import { WorkView, workMetadata } from "@/components/pages/WorkView";

export const metadata = workMetadata("en");

export default function WorkPage() {
  return <WorkView locale="en" />;
}
