import Link from "next/link";
import SectionContainer from "../layout/SectionContainer";

import type { ReactNode } from "react";
import { GUIDES } from "@/lib/guides";
import { TOOL_CONTENT } from "@/lib/tool-content";
import { TOOLS } from "@/lib/tools";

function H2({ children }: { children: ReactNode }) {
  return (
    <h2 className="text-2xl font-bold tracking-tight text-foreground">
      {children}
    </h2>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="mt-4 list-disc space-y-2 pl-6 leading-relaxed text-muted-foreground">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export default function ToolContent({ slug }: { slug: string }) {
  const tool = TOOLS.find((t) => t.slug === slug);
  const content = TOOL_CONTENT[slug];
  if (!tool || !content) return null;

  const related = content.related.flatMap((s) =>
    TOOLS.filter((t) => t.slug === s),
  );
  const guides = GUIDES.filter((g) => g.tool === slug);

  return (
    <SectionContainer className="bg-card border-t border-border">
      <div className="mx-auto space-y-14 py-5">
        <div className="space-y-4">
          <h4 className="text-xl font-bold">About {tool.title}</h4>
          {content.intro.map((p) => (
            <p key={p} className="leading-relaxed text-muted-foreground">
              {p}
            </p>
          ))}
        </div>

        <div>
          <h4 className="text-xl font-bold">How to use {tool.title}</h4>
          <ol className="mt-6 space-y-5">
            {content.steps.map((s, i) => (
              <li key={s.title} className="flex gap-2">
                <span className="grid w-7 h-7 md:h-9 md:w-9 shrink-0 place-items-center rounded-full bg-accent font-bold text-accent-foreground">
                  {i + 1}
                </span>
                <div className="flex flex-col gap-2">
                  <h4 className="mt-0.5 md:mt-1.5 font-semibold text-foreground">{s.title}</h4>
                  <p className="leading-relaxed text-muted-foreground">
                    {s.text}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <h4 className="text-xl font-bold">Tips for better results</h4>
            <BulletList items={content.tips} />
          </div>
          <div>
            <h4 className="text-xl font-bold">Good to know</h4>
            <BulletList items={content.limits} />
          </div>
        </div>

        <div>
          <h4 className="text-xl font-bold">Frequently asked questions</h4>
          <div className="mt-6 space-y-4">
            {content.faqs.map((f) => (
              <div
                key={f.q}
                className="rounded-xl border border-border bg-background p-5"
              >
                <h4 className="font-semibold text-lg text-foreground">{f.q}</h4>
                <p className="mt-2 leading-relaxed text-muted-foreground">
                  {f.a}
                </p>
              </div>
            ))}
          </div>
        </div>

        {guides.length > 0 && (
          <div>
            <h4 className="text-xl font-bold">Related guides</h4>
            <ul className="mt-4 space-y-2">
              {guides.map((g) => (
                <li key={g.slug}>
                  <Link
                    href={`/guides/${g.slug}`}
                    className="font-medium text-primary underline underline-offset-2 hover:text-primary-hover"
                  >
                    {g.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}

        {related.length > 0 && (
          <div>
            <h4 className="text-xl font-bold">Related tools</h4>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {related.map(({ slug: s, title, desc, icon: Icon }) => (
                <Link
                  key={s}
                  href={`/${s}`}
                  className="rounded-xl border border-border bg-background p-4 transition hover:border-primary/50 hover:shadow-sm"
                >
                  <Icon className="h-5 w-5 text-primary" aria-hidden />
                  <p className="mt-2 font-semibold text-foreground">{title}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{desc}</p>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </SectionContainer>
  );
}
