import Link from "next/link";
import { AccentGradientText, CardRings, HeroProfileCard, HeroRotatingText, ThemedSpotlightCard } from "@/components/reactbits/themed";
import { capabilities, leadership, metrics, profile, skills } from "@/content/profile";
import { apps } from "@/content/apps";
import { experience, education } from "@/content/experience";
import { featuredWork, work } from "@/content/work";
import { Container, SectionHeading, StoreLinks, Tag } from "@/components/ui";
import { CountUp } from "@/components/CountUp";
import {
  ArrowRight,
  ArrowUpRight,
  DownloadIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
} from "@/components/icons";

export default function Home() {
  return (
    <>
      <Hero />
      <Metrics />
      <StackMarquee />
      <Capabilities />
      <SelectedWork />
      <Apps />
      <Leadership />
      <Experience />
      <Skills />
      <Contact />
    </>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden" aria-labelledby="hero-title">
      <div className="hero-glow pointer-events-none absolute inset-0" aria-hidden />
      <div className="grid-lines pointer-events-none absolute inset-0" aria-hidden />
      <Container className="relative grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
        <div>
          <p className="fade-up mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-surface/70 px-3 py-1 text-xs text-muted backdrop-blur">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:animate-none" />
              <span className="relative inline-flex size-2 rounded-full bg-accent" />
            </span>
            {profile.role} · Foodhub
          </p>
          <h1 id="hero-title" className="fade-up delay-1 text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
            {profile.name}
            <span className="mt-3 block text-2xl font-medium text-muted sm:text-3xl lg:text-[2.1rem]">
              <AccentGradientText animationSpeed={6} className="font-semibold">Mobile architect</AccentGradientText> &amp; full-stack engineer.
              <span className="mt-2 flex flex-wrap items-center gap-x-2 text-lg font-normal sm:text-xl">
                Building with
                <HeroRotatingText
                  texts={["React Native", "TypeScript", "the New Architecture", "Node.js & Express", "Next.js", "offline-first sync"]}
                  rotationInterval={2200}
                  staggerDuration={0.02}
                  effect="slide"
                  mainClassName="inline-flex overflow-hidden rounded-md bg-accent px-2 py-0.5 font-medium text-accent-fg"
                  splitLevelClassName="overflow-hidden"
                />
              </span>
            </span>
          </h1>
          <p className="fade-up delay-2 mt-6 max-w-xl text-lg leading-relaxed text-pretty text-muted">
            {profile.summaryShort}
          </p>
          <p className="fade-up delay-2 mt-4 font-mono text-xs text-subtle">{profile.stackLine}</p>

          <div className="fade-up delay-3 mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="#work"
              className="btn-shine inline-flex h-11 items-center gap-2 rounded-lg bg-accent px-5 text-sm font-medium text-accent-fg transition-colors hover:bg-accent-strong"
            >
              View my work <ArrowRight className="size-4" />
            </Link>
            <a
              href={profile.resume}
              download
              className="inline-flex h-11 items-center gap-2 rounded-lg border border-line-strong bg-surface px-5 text-sm font-medium transition-colors hover:border-fg"
            >
              <DownloadIcon className="size-4" /> Resume
            </a>
            <div className="ml-1 flex items-center gap-1">
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="rounded-lg p-2.5 text-muted transition-colors hover:text-accent">
                <LinkedInIcon className="size-5" />
              </a>
              <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="rounded-lg p-2.5 text-muted transition-colors hover:text-accent">
                <GitHubIcon className="size-5" />
              </a>
              <a href={`mailto:${profile.email}`} aria-label="Email" className="rounded-lg p-2.5 text-muted transition-colors hover:text-accent">
                <MailIcon className="size-5" />
              </a>
              <a href={profile.phoneHref} aria-label={`Call ${profile.phone}`} className="rounded-lg p-2.5 text-muted transition-colors hover:text-accent">
                <PhoneIcon className="size-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="fade-up delay-2 relative mx-auto w-full max-w-sm lg:max-w-none">
          <div className="relative isolate flex justify-center lg:justify-end">
            <div className="relative w-[360px] max-w-full">
            <CardRings />
            <HeroProfileCard
              avatarUrl="/images/akash-portrait.jpg"
              miniAvatarUrl="/images/akash-square.jpg"
              name={profile.name}
              title="Mobile Architect & Full-Stack Engineer"
              handle="akash-j"
              status="Staff Engineer · Foodhub"
              statusColor="#22c55e"
              contactText="Contact"
              contactHref="#contact"
              radius={20}
              holo={0.7}
              glare={0.45}
              tiltStrength={10}
              className="w-[360px]"
            />
            </div>
          </div>
          <div className="mx-auto mt-5 max-w-[360px] rounded-2xl border border-line bg-surface/80 p-4 backdrop-blur lg:mr-0">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-subtle">{profile.now.label}</p>
            <p className="mt-1 text-sm leading-snug">{profile.now.text}</p>
          </div>
          <p className="mt-4 flex items-center justify-center gap-1.5 text-sm text-subtle lg:justify-end">
            <MapPinIcon className="size-4" /> {profile.location}
          </p>
        </div>
      </Container>
    </section>
  );
}

function Metrics() {
  return (
    <section aria-label="Impact" className="border-y border-line bg-surface">
      <Container className="grid grid-cols-2 lg:grid-cols-4">
        {metrics.map((m, i) => (
          <div
            key={m.label}
            data-reveal
            style={{ "--d": `${i * 90}ms` } as React.CSSProperties}
            className={`px-2 py-8 sm:px-6 ${i % 2 === 1 ? "border-l border-line" : ""} ${i >= 2 ? "border-t border-line lg:border-t-0" : ""} ${i === 2 ? "lg:border-l" : ""}`}
          >
            <p className="font-mono text-3xl font-semibold tracking-tight text-accent sm:text-4xl">
              <CountUp value={m.value} />
            </p>
            <p className="mt-2 text-sm font-medium">{m.label}</p>
            <p className="mt-1 text-xs text-subtle">{m.detail}</p>
          </div>
        ))}
      </Container>
    </section>
  );
}

function Capabilities() {
  return (
    <section className="py-20 sm:py-28" aria-labelledby="cap-title">
      <Container>
        <div id="cap-title">
          <SectionHeading
            eyebrow="What I do"
            title="From the device to the database."
            lead="I design mobile systems that keep working when the network doesn't, and the backend services that keep them honest."
          />
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {capabilities.map((c, i) => (
            <ThemedSpotlightCard
              key={c.title}
              data-reveal
              style={{ "--d": `${i * 110}ms` } as React.CSSProperties}
              className="flex flex-col !rounded-2xl !p-6"
              spotlightSize={280}
              intensity={0.2}
            >
              <span className="font-mono text-xs text-accent">0{i + 1}</span>
              <h3 className="mt-3 text-lg font-semibold">{c.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{c.body}</p>
              <div className="mt-5 flex flex-wrap gap-1.5">
                {c.tags.map((t) => (
                  <Tag key={t}>{t}</Tag>
                ))}
              </div>
            </ThemedSpotlightCard>
          ))}
        </div>
      </Container>
    </section>
  );
}

function SelectedWork() {
  return (
    <section id="work" className="border-t border-line bg-surface/50 py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Selected work"
          title="Case studies"
          lead="The problem, the architecture and the outcome. Open any card for the full case study; proprietary work is described at the system level, without internal code."
        />
        <div className="grid gap-5 md:grid-cols-2">
          {featuredWork.map((w, i) => (
            <Link
              key={w.slug}
              href={`/work/${w.slug}`}
              data-reveal
              style={{ "--d": `${(i % 2) * 110}ms` } as React.CSSProperties}
              className={`spotlight group relative flex flex-col overflow-hidden rounded-2xl border border-line bg-surface p-6 transition-all hover:-translate-y-0.5 hover:border-accent hover:shadow-lg sm:p-8 ${i === 0 ? "md:col-span-2" : ""}`}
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
              <h3 className={`mt-4 font-semibold tracking-tight text-balance ${i === 0 ? "text-2xl sm:text-3xl" : "text-xl"}`}>
                {w.title}
              </h3>
              <p className={`mt-3 text-sm leading-relaxed text-muted ${i === 0 ? "max-w-3xl" : ""}`}>{w.summary}</p>
              <dl className="mt-6 flex flex-wrap gap-x-8 gap-y-3 border-t border-line pt-5">
                {w.metrics.map((m) => (
                  <div key={m.label}>
                    <dt className="sr-only">{m.label}</dt>
                    <dd className="font-mono text-lg font-semibold">{m.value}</dd>
                    <dd className="text-xs text-subtle">{m.label}</dd>
                  </div>
                ))}
              </dl>
              <span className="mt-6 inline-flex items-center gap-1.5 self-start rounded-lg bg-accent-soft px-3 py-2 text-sm font-medium text-accent-soft-fg transition-colors group-hover:bg-accent group-hover:text-accent-fg">
                Read case study <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          ))}
        </div>
        <div className="mt-8 flex justify-center" data-reveal>
          <Link
            href="/work"
            className="group inline-flex h-11 items-center gap-2 rounded-lg border border-line-strong bg-surface px-5 text-sm font-medium transition-colors hover:border-accent hover:text-accent"
          >
            All {work.length} case studies
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </Container>
    </section>
  );
}

function Apps() {
  return (
    <section id="apps" className="border-t border-line py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Shipped apps"
          title="Apps in production"
          lead="Apps I've built, rebuilt or owned. Each card says what my role was; open any card for the full story and the technology behind it."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {apps.map((a, i) => (
            <article
              key={a.name}
              data-reveal
              style={{ "--d": `${(i % 3) * 90}ms` } as React.CSSProperties}
              className="spotlight group relative flex cursor-pointer flex-col rounded-2xl border border-line bg-surface p-5 transition-[border-color,transform,box-shadow] duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-lg"
            >
              <div className="flex items-start gap-3">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-accent-soft font-semibold text-accent-soft-fg transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
                  {a.name.charAt(0)}
                </span>
                <div className="min-w-0">
                  <h3 className="font-semibold leading-tight">
                    <Link href={`/work/${a.caseStudy}`} className="after:absolute after:inset-0 after:rounded-2xl after:content-[''] group-hover:text-accent">
                      {a.name}
                    </Link>
                  </h3>
                  <p className="mt-0.5 truncate text-xs text-subtle" title={a.org}>{a.org}</p>
                </div>
                {a.highlight && (
                  <span className="ml-auto shrink-0 rounded-full bg-fg px-2 py-0.5 font-mono text-[11px] font-medium text-bg">
                    {a.highlight}
                  </span>
                )}
              </div>
              <p className="mt-4 text-xs font-medium text-accent">{a.role}</p>
              <p className="mt-1.5 flex-1 text-sm leading-relaxed text-muted">{a.blurb}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {a.stack.map((s) => (
                  <Tag key={s}>{s}</Tag>
                ))}
              </div>
              <div className="relative z-10 mt-4 border-t border-line pt-4">
                <StoreLinks links={a.links} name={a.name} />
              </div>
              <div className="relative z-10 mt-3 flex items-center justify-between gap-3">
                <p className="text-[11px] text-subtle">{a.platforms}</p>
                <Link
                  href={`/work/${a.caseStudy}`}
                  aria-label={`${a.name} case study`}
                  className="group/d inline-flex shrink-0 items-center gap-1 rounded-lg bg-accent-soft px-2.5 py-1.5 text-xs font-medium text-accent-soft-fg transition-colors group-hover:bg-accent group-hover:text-accent-fg"
                >
                  Case study <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

function Leadership() {
  return (
    <section className="border-t border-line bg-surface/50 py-20 sm:py-28" aria-labelledby="lead-title">
      <Container>
        <div id="lead-title">
          <SectionHeading
            eyebrow="Beyond the code"
            title="Leadership & engineering quality"
            lead="Staff-level work is also about raising the floor for the whole team."
          />
        </div>
        <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {leadership.map((l, i) => (
            <div
              key={l.title}
              data-reveal
              style={{ "--d": `${(i % 3) * 90}ms` } as React.CSSProperties}
              className="spotlight bg-surface p-6"
            >
              <h3 className="font-semibold">{l.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{l.body}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="border-t border-line py-20 sm:py-28">
      <Container>
        <SectionHeading eyebrow="Experience" title="8+ years, one through-line: reliable mobile systems." />
        <ol className="relative space-y-10 border-l border-line pl-6 sm:pl-8">
          {experience.map((r) => (
            <li key={`${r.title}-${r.period}`} data-reveal="left" className="relative">
              <span className="absolute -left-[31px] top-1.5 flex size-3 sm:-left-[39px]" aria-hidden>
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-30 motion-reduce:animate-none" />
                <span className="relative size-3 rounded-full border-2 border-accent bg-bg" />
              </span>
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <h3 className="text-lg font-semibold">
                  {r.title} <span className="text-muted">· {r.org}</span>
                  {r.orgNote && <span className="ml-2 text-sm font-normal text-subtle">({r.orgNote})</span>}
                </h3>
                <p className="shrink-0 font-mono text-xs text-subtle">{r.period}</p>
              </div>
              <p className="text-xs text-subtle">{r.location}</p>
              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-muted">
                {r.points.map((p) => (
                  <li key={p} className="flex gap-2.5">
                    <span className="mt-2 size-1 shrink-0 rounded-full bg-accent" aria-hidden />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
          <li data-reveal="left" className="relative">
            <span className="absolute -left-[31px] top-1.5 size-3 rounded-full border-2 border-line-strong bg-bg sm:-left-[39px]" aria-hidden />
            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
              <h3 className="text-lg font-semibold">
                {education.degree} <span className="text-muted">· Education</span>
              </h3>
              <p className="font-mono text-xs text-subtle">{education.period}</p>
            </div>
            <p className="text-sm text-muted">{education.school}</p>
          </li>
        </ol>
      </Container>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="border-t border-line bg-surface/50 py-20 sm:py-28">
      <Container>
        <SectionHeading eyebrow="Toolbox" title="Skills" />
        <div className="grid gap-x-10 gap-y-8 md:grid-cols-2 lg:grid-cols-3">
          {skills.map((g, i) => (
            <div key={g.group} data-reveal style={{ "--d": `${(i % 3) * 90}ms` } as React.CSSProperties}>
              <h3 className="mb-3 text-sm font-semibold">{g.group}</h3>
              <ul className="flex flex-wrap gap-1.5">
                {g.items.map((s) => (
                  <li key={s}>
                    <Tag>{s}</Tag>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="border-t border-line py-20 sm:py-28">
      <Container>
        <div data-reveal="scale" className="relative overflow-hidden rounded-3xl border border-line bg-surface px-6 py-14 text-center sm:px-12">
          <div className="hero-glow pointer-events-none absolute inset-0" aria-hidden />
          <div className="relative">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">Contact</p>
            <h2 className="mx-auto mt-3 max-w-2xl text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
              Building something that has to work offline, in real time, at scale?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-muted">
              Get in touch about mobile architecture, offline-first systems or full-stack work.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <a
                href={`mailto:${profile.email}`}
                className="btn-shine inline-flex h-11 items-center gap-2 rounded-lg bg-accent px-5 text-sm font-medium text-accent-fg transition-colors hover:bg-accent-strong"
              >
                <MailIcon className="size-4" /> {profile.email}
              </a>
              <a
                href={profile.phoneHref}
                className="inline-flex h-11 items-center gap-2 rounded-lg border border-line-strong px-5 text-sm font-medium transition-colors hover:border-fg"
              >
                <PhoneIcon className="size-4" /> {profile.phone}
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 rounded-lg border border-line-strong px-5 text-sm font-medium transition-colors hover:border-fg"
              >
                <LinkedInIcon className="size-4" /> LinkedIn
              </a>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

const STACK = [
  "React Native", "TypeScript", "New Architecture", "Hermes", "Fabric", "TurboModules", "JSI", "Codegen",
  "Node.js", "Express", "Next.js", "React", "SQLite",
  "GraphQL", "AWS AppSync", "Firebase", "Cloud Functions", "Redux Toolkit", "Redux-Saga",
  "Zustand", "Kotlin", "iOS", "Android TV", "Jest", "GitHub Actions", "CodePush", "OpenSearch",
];

function StackMarquee() {
  return (
    <section aria-label="Technologies" className="marquee overflow-hidden border-b border-line py-5">
      <ul className="marquee-track flex w-max gap-3">
        {[...STACK, ...STACK].map((t, i) => (
          <li
            key={i}
            aria-hidden={i >= STACK.length}
            className="flex items-center gap-3 whitespace-nowrap font-mono text-sm text-subtle"
          >
            <span className="size-1.5 rounded-full bg-accent/60" aria-hidden />
            {t}
          </li>
        ))}
      </ul>
    </section>
  );
}
