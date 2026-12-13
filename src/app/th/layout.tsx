// Thai pages (/th/*). The root <html> stays lang="en", so the Thai subtree is marked here
// for screen readers, hyphenation and the Thai typography rules in globals.css.
export default function ThaiLayout({ children }: LayoutProps<"/th">) {
  return <div lang="th">{children}</div>;
}
