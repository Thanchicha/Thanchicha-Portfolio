import { ArrowUp } from "lucide-react";
import { profile } from "@/content/profile";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-line">
      <div className="container-x flex flex-col gap-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <p className="label">
          © {year} {profile.firstName} {profile.lastName}
        </p>
        <p className="label hidden md:block">
          {profile.location} · Business × Technology × Data × Product
        </p>
        <a
          href="#top"
          className="label group -my-2 inline-flex items-center gap-2 py-2 text-fg transition-colors hover:text-lavender"
        >
          Back to top
          <ArrowUp
            aria-hidden="true"
            className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5"
            strokeWidth={1.5}
          />
        </a>
      </div>
    </footer>
  );
}
