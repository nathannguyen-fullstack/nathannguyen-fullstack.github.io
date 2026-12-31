import {
  domains,
  experience,
  profile,
  projects,
  recognition,
  skills,
  stats,
} from "@/data/profile";
import {
  ArrowIcon,
  DownloadIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  ProjectIcon,
} from "@/components/Icons";

const nav = [
  { href: "#work", label: "Work" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

function SectionTitle({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="mb-10">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-sky">{eyebrow}</p>
      <h2 className="mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl">{title}</h2>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <header className="sticky top-0 z-30 border-b border-line/70 bg-ink/80 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <a href="#top" className="font-mono text-sm font-medium text-white">
            nathan<span className="text-sky">.</span>dev
          </a>
          <nav className="hidden gap-8 text-sm text-mist sm:flex">
            {nav.map((n) => (
              <a key={n.href} href={n.href} className="transition hover:text-white">
                {n.label}
              </a>
            ))}
          </nav>
          <a
            href={profile.cv}
            download
            className="inline-flex items-center gap-2 rounded-full border border-sky/40 px-4 py-1.5 text-sm font-medium text-sky transition hover:bg-sky/10"
          >
            <DownloadIcon className="h-4 w-4" /> CV
          </a>
        </div>
      </header>

      <main id="top">
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div className="grid-bg pointer-events-none absolute inset-0" />
          <div className="pointer-events-none absolute -left-40 top-10 h-[420px] w-[420px] rounded-full bg-steel/10 blur-3xl" />
          <div className="relative mx-auto grid max-w-6xl items-center gap-8 px-6 pb-16 pt-10 sm:gap-12 sm:pb-20 sm:pt-24 md:grid-cols-[1fr_auto]">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-line bg-panel/60 px-3 py-1 text-xs text-mist">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                {profile.location}
              </p>
              <h1 className="mt-6 text-4xl font-semibold tracking-tight text-white sm:text-6xl">
                {profile.name}
              </h1>
              <p className="mt-3 text-lg font-medium text-sky sm:text-xl">{profile.role}</p>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-mist sm:text-lg">{profile.intro}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#work"
                  className="inline-flex items-center gap-2 rounded-full bg-sky px-5 py-2.5 text-sm font-semibold text-ink transition hover:bg-white"
                >
                  See my work <ArrowIcon className="h-4 w-4" />
                </a>
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm font-medium text-white transition hover:border-mist"
                >
                  <MailIcon className="h-4 w-4" /> Get in touch
                </a>
              </div>
            </div>
            <div className="relative order-first w-fit md:order-none">
              <div className="absolute -inset-3 rounded-full bg-gradient-to-br from-steel/40 via-sky/20 to-transparent blur-xl" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/avatar.jpg"
                alt={profile.name}
                width={260}
                height={260}
                className="relative h-36 w-36 rounded-full border-4 border-panel object-cover shadow-2xl sm:h-64 sm:w-64"
              />
            </div>
          </div>

          <div className="relative mx-auto max-w-6xl px-6 pb-16">
            <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-4">
              {stats.map((s) => (
                <div key={s.label} className="bg-panel px-6 py-5">
                  <dt className="text-xs text-mist">{s.label}</dt>
                  <dd className="mt-1 text-xl font-semibold text-white sm:text-2xl">{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Work */}
        <section id="work" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-20">
          <SectionTitle eyebrow="Selected work" title="Products I've built and led" />
          <div className="grid gap-5 md:grid-cols-2">
            {projects.map((p, i) => (
              <article
                key={p.title}
                className={`group rounded-2xl border border-line bg-panel p-6 transition hover:-translate-y-0.5 hover:border-sky/40 ${
                  i === 0 ? "md:col-span-2" : ""
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky/10 text-sky">
                    <ProjectIcon name={p.icon} className="h-6 w-6" />
                  </div>
                  <span className="font-mono text-xs text-mist">{p.period}</span>
                </div>
                <h3 className="mt-5 text-xl font-semibold text-white">{p.title}</h3>
                <p className="mt-1 text-sm text-sky/90">{p.context}</p>
                <p className="mt-4 leading-relaxed text-mist">{p.summary}</p>
                <ul className="mt-4 space-y-1.5 text-sm text-[#c4cfdd]">
                  {p.points.map((pt) => (
                    <li key={pt} className="flex gap-2">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-sky" />
                      {pt}
                    </li>
                  ))}
                </ul>
                <div className="mt-5 flex flex-wrap gap-2">
                  {p.stack.map((t) => (
                    <span key={t} className="rounded-md border border-line px-2 py-0.5 font-mono text-xs text-mist">
                      {t}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-2">
            <span className="mr-2 text-sm text-mist">Domains:</span>
            {domains.map((d) => (
              <span key={d} className="rounded-full bg-steel/10 px-3 py-1 text-sm text-steel">
                {d}
              </span>
            ))}
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="border-y border-line bg-panel/40">
          <div className="mx-auto max-w-6xl scroll-mt-20 px-6 py-20">
            <SectionTitle eyebrow="Toolbox" title="Full stack, product side included" />
            <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
              {skills.map((s) => (
                <div key={s.group}>
                  <h3 className="text-sm font-semibold text-white">{s.group}</h3>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {s.items.map((it) => (
                      <li key={it} className="rounded-md bg-ink px-2.5 py-1 text-sm text-mist ring-1 ring-line">
                        {it}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Experience */}
        <section id="experience" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-20">
          <SectionTitle eyebrow="Career" title="Ten years, from startup to tech lead" />
          <ol className="relative border-l border-line">
            {experience.map((j) => (
              <li key={j.company + j.period} className="mb-10 ml-6 last:mb-0">
                <span className="absolute -left-[5px] mt-2 h-2.5 w-2.5 rounded-full border-2 border-ink bg-sky" />
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                  <h3 className="text-lg font-semibold text-white">
                    {j.role} <span className="font-normal text-mist">· {j.company}</span>
                  </h3>
                  <span className="font-mono text-xs text-mist">{j.period}</span>
                </div>
                <p className="mt-1.5 max-w-3xl text-mist">{j.detail}</p>
              </li>
            ))}
          </ol>

          <div className="mt-14 grid gap-4 sm:grid-cols-2">
            {recognition.map((r) => (
              <div key={r.title} className="rounded-2xl border border-line bg-panel p-5">
                <p className="font-semibold text-white">{r.title}</p>
                <p className="mt-1 text-sm text-mist">{r.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="mx-auto max-w-6xl scroll-mt-20 px-6 pb-24">
          <div className="relative overflow-hidden rounded-3xl border border-line bg-gradient-to-br from-[#dde4ec] via-[#5d7190] to-[#1f2d42] p-px">
            <div className="rounded-[calc(1.5rem-1px)] bg-ink/90 px-8 py-14 text-center sm:px-16">
              <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Let&apos;s build something useful.
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-mist">
                Engineering, technical leadership or product — I&apos;m always happy to talk with teams building
                meaningful software.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-2 rounded-full bg-sky px-5 py-2.5 text-sm font-semibold text-ink transition hover:bg-white"
                >
                  <MailIcon className="h-4 w-4" /> {profile.email}
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm font-medium text-white transition hover:border-mist"
                >
                  <LinkedInIcon className="h-4 w-4" /> LinkedIn
                </a>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm font-medium text-white transition hover:border-mist"
                >
                  <GitHubIcon className="h-4 w-4" /> GitHub
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-6 py-6 text-xs text-mist sm:flex-row">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <span className="font-mono">Built with Next.js &amp; Tailwind CSS</span>
        </div>
      </footer>
    </>
  );
}
