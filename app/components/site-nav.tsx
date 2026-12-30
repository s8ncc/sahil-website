import Link from "next/link";
import { LINK_TARGETS } from "../data/portfolio";
import ThemeToggle from "./theme-toggle";

export type ActivePage = "home" | "projects" | "about" | "document";

export default function SiteNav({ active }: { active: ActivePage }) {
  return (
    <header className="site-nav">
      {/* The home page already opens with the name. */}
      {active === "home" ? null : (
        <Link href="/" className="site-nav-home">
          Sahil Singh
        </Link>
      )}
      <nav aria-label="Pages">
        <Link href="/projects" aria-current={active === "projects" ? "page" : undefined}>
          Projects
        </Link>
        <Link href="/about" aria-current={active === "about" ? "page" : undefined}>
          About
        </Link>
        <a href={LINK_TARGETS.resume} target="_blank" rel="noreferrer">
          Résumé
        </a>
      </nav>
      <ThemeToggle />
    </header>
  );
}
