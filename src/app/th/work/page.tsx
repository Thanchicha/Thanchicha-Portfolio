import { WorkView, workMetadata } from "@/components/pages/WorkView";

export const metadata = workMetadata("th");

export default function ThaiWorkPage() {
  return <WorkView locale="th" />;
}
