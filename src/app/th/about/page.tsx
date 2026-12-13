import { AboutView, aboutMetadata } from "@/components/pages/AboutView";

export const metadata = aboutMetadata("th");

export default function ThaiAboutPage() {
  return <AboutView locale="th" />;
}
