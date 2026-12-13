import { HomeView } from "@/components/pages/HomeView";
import { pageMetadata } from "@/content/site";

export const metadata = pageMetadata({ path: "/", locale: "th" });

export default function ThaiHome() {
  return <HomeView locale="th" />;
}
