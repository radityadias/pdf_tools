import Link from "next/link";

import { cn } from "@/lib/utils";
import { COMPANY_LINKS, LEGAL_LINKS, type NavLink } from "@/lib/nav";
import { SITE } from "@/lib/site";
import { TOOLS } from "@/lib/tools";

interface FooterColumnProps {
  title: string;
  links: NavLink[];
  className?: string;
}

function FooterColumn({ title, links, className }: FooterColumnProps ) {
  return (
    <nav aria-label={title}>
      <h3 className="text-sm font-semibold text-foreground">{title}</h3>
      <ul className={cn("mt-4 space-y-3", className)}>
        {links.map((l) => (
          <li key={l.href}>
            <Link
              href={l.href}
              className="rounded text-sm text-muted-foreground transition hover:text-foreground
                         focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
            >
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default function Footer() {
  const year = new Date().getFullYear();
  const toolLinks: NavLink[] = TOOLS.map((t) => ({ href: `/${t.slug}`, label: t.title }));

  return (
    <footer className="border-t border-border bg-card w-full mt-15">
      <div className="mx-auto justify-center w-full px-5 md:px-25 py-12">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 text-center">
          <div>
            <Link
              href="/"
              className="text-lg font-extrabold tracking-tight text-foreground text-start"
            >
              {SITE.name}
            </Link>
            <p className="mt-3 text-sm text-muted-foreground">
              Free PDF tools that run in your browser. Your files never leave your device.
            </p>
          </div>

          <FooterColumn title="Tools" links={toolLinks} className="grid grid-cols-2 md:w-fit md:mx-auto md:space-x-2" />
          <FooterColumn title="Company" links={COMPANY_LINKS} />
          <FooterColumn title="Legal" links={LEGAL_LINKS} />
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-border pt-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-center">
          <p>
            © {year} {SITE.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}