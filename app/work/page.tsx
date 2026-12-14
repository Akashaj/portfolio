import type { Metadata } from "next";
import Link from "next/link";
import { work } from "@/content/work";
import { Container, Tag } from "@/components/ui";
import { ArrowLeft, ArrowUpRight } from "@/components/icons";

export const metadata: Metadata = {
  title: "All work",
  description:
    "Case studies across offline-first POS, ride-hailing, driving-school, public-art and workforce apps: the problem, my role and the technology behind each.",
  alternates: { canonical: "/work" },
};

export default function WorkIndex() {
  return (
    <>
      <header className="relative overflow-hidden border-b border-line">
        <div className="hero-glow pointer-events-none absolute inset-0" aria-hidden />
        <Container className="relative py-14 sm:py-20">
          <Link href="/#work" className="fade-up inline-flex items-center gap-1.5 text-sm text-muted hover:text-fg">
            <ArrowLeft className="size-4" /> Home
          </Link>
          <p className="fade-up delay-1 mt-8 font-mono text-xs uppercase tracking-[0.16em] text-accent">All work</p>
          <h1 className="fade-up delay-1 mt-3 max-w-4xl text-3xl font-semibold tracking-tight text-balance sm:text-5xl">
            {work.length} case studies, from the device to the database.
          </h1>
          <p className="fade-up delay-2 mt-5 max-w-3xl text-lg leading-relaxed text-pretty text-muted">
            What each project needed, what I built and the technology behind it. Proprietary work is described at the
            system level, without internal code.
          </p>
        </Container>
      </header>

      <Container className="py-14 sm:py-20">
        <div className="grid gap-5 md:grid-cols-2">
          {work.map((w, i) => (
            <Link
              key={w.slug}
              href={`/work/${w.slug}`}
              data-reveal
              style={{ "--d": `${(i % 2) * 110}ms` } as React.CSSProperties}
              className="spotlight group flex flex-col rounded-2xl border border-line bg-surface p-6 transition-all hover:-translate-y-0.5 hover:border-accent hover:shadow-lg sm:p-7"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent">{w.kicker}</p>
                  <p className="mt-1 text-xs text-subtle">
                    {w.client} · {w.period}
                  </p>
                </div>
                <ArrowUpRight className="size-5 shrink-0 text-subtle transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
              </div>
              <h2 className="mt-4 text-xl font-semibold tracking-tight text-balance">{w.title}</h2>
              <p className="mt-2 text-xs font-medium text-fg/80">{w.role}</p>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{w.summary}</p>
              <div className="mt-5 flex flex-wrap gap-1.5">
                {w.stack.map((s) => (
                  <Tag key={s}>{s}</Tag>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </>
  );
}
