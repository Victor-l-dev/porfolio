import Image from "next/image";
import { experience, profile, projects, stack } from "@/data/content";

const nav = [
  { href: "#projects", label: "Projects" },
  { href: "#stack", label: "Stack" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

function ArrowIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}

export default function Home() {
  return (
    <>
      <header className="sticky top-0 z-10 border-b border-line bg-bg/85 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center gap-6 px-5 py-4">
          <a href="#top" className="font-bold tracking-tight">
            {profile.name}
          </a>
          <nav className="ml-auto hidden gap-6 text-sm text-muted md:flex">
            {nav.map((item) => (
              <a key={item.href} href={item.href} className="hover:text-ink">
                {item.label}
              </a>
            ))}
          </nav>
          <a
            href={profile.links.upwork}
            className="ml-auto rounded-full bg-ink px-4 py-2 text-sm font-semibold text-bg md:ml-0"
          >
            Hire me
          </a>
        </div>
      </header>

      <main id="top">
        {/* Hero */}
        <section className="mx-auto grid max-w-6xl gap-10 px-5 pb-16 pt-16 md:grid-cols-[1.2fr_1fr] md:items-center md:pt-24">
          <div>
            <p className="mb-5 inline-flex items-center gap-2 rounded-full bg-accent-soft px-3 py-1 text-sm font-semibold text-accent">
              <span className="h-2 w-2 rounded-full bg-accent" />
              Available for freelance projects
            </p>
            <h1 className="text-4xl font-extrabold leading-[1.05] tracking-tight md:text-6xl">{profile.headline}</h1>
            <p className="mt-6 max-w-xl text-lg text-muted">{profile.intro}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#projects" className="rounded-full bg-accent px-6 py-3 font-semibold text-white">
                See my work
              </a>
              <a href="#contact" className="rounded-full border border-line bg-panel px-6 py-3 font-semibold">
                Get in touch
              </a>
            </div>
          </div>
          <div className="relative">
            <Image
              src={projects[0].image}
              alt={`${projects[0].title} preview`}
              width={1200}
              height={900}
              priority
              className="rounded-3xl border border-line shadow-2xl shadow-black/10"
            />
            <div className="absolute -bottom-5 left-5 rounded-2xl border border-line bg-panel px-4 py-3 text-sm shadow-lg">
              <p className="font-semibold">{profile.role}</p>
              <p className="text-muted">{profile.location}</p>
            </div>
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="mx-auto max-w-6xl px-5 py-16">
          <h2 className="text-3xl font-extrabold tracking-tight md:text-4xl">Selected projects</h2>
          <p className="mt-3 max-w-2xl text-muted">Mobile, back end and web: real features, real business rules.</p>

          <div className="mt-10 grid gap-8">
            {projects.map((p, i) => (
              <article
                key={p.slug}
                className="grid overflow-hidden rounded-3xl border border-line bg-panel md:grid-cols-2"
              >
                <div className={i % 2 === 1 ? "md:order-2" : ""}>
                  <Image src={p.image} alt={`${p.title} preview`} width={1200} height={900} className="h-full w-full object-cover" />
                </div>
                <div className="flex flex-col p-7 md:p-10">
                  <p className="text-sm font-semibold text-accent">{p.kind}</p>
                  <h3 className="mt-2 text-2xl font-bold tracking-tight md:text-3xl">{p.title}</h3>
                  <p className="mt-3 text-muted">{p.summary}</p>
                  <ul className="mt-5 grid gap-2 text-[15px]">
                    {p.highlights.map((h) => (
                      <li key={h} className="flex gap-2">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                        {h}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {p.tech.map((t) => (
                      <span key={t} className="rounded-full border border-line px-3 py-1 text-sm">
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="mt-auto flex flex-wrap items-center gap-4 pt-7">
                    {p.links.map((l) => (
                      <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 font-semibold text-accent hover:underline">
                        {l.label} <ArrowIcon />
                      </a>
                    ))}
                    {p.note && <span className="text-sm text-muted">{p.note}</span>}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Stack */}
        <section id="stack" className="mx-auto max-w-6xl px-5 py-16">
          <h2 className="text-3xl font-extrabold tracking-tight md:text-4xl">Tech stack</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {stack.map((s) => (
              <div key={s.group} className="rounded-3xl border border-line bg-panel p-6">
                <h3 className="font-bold">{s.group}</h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {s.items.map((item) => (
                    <span key={item} className="rounded-full bg-accent-soft px-3 py-1 text-sm font-medium text-accent">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Experience */}
        <section id="experience" className="mx-auto max-w-6xl px-5 py-16">
          <h2 className="text-3xl font-extrabold tracking-tight md:text-4xl">Experience &amp; education</h2>
          <div className="mt-8 grid gap-4">
            {experience.map((e) => (
              <div key={e.title} className="grid gap-2 rounded-3xl border border-line bg-panel p-6 md:grid-cols-[220px_1fr] md:gap-8">
                <p className="text-sm font-semibold text-muted">{e.period}</p>
                <div>
                  <h3 className="text-lg font-bold">{e.title}</h3>
                  <p className="font-medium text-accent">{e.place}</p>
                  <p className="mt-2 text-muted">{e.text}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="mx-auto max-w-6xl px-5 pb-24 pt-16">
          <div className="rounded-3xl bg-ink p-8 text-bg md:p-14">
            <h2 className="text-3xl font-extrabold tracking-tight md:text-5xl">Have a project in mind?</h2>
            <p className="mt-4 max-w-xl text-lg opacity-80">
              Tell me what you need. I usually reply within a day, in English or Portuguese.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={`mailto:${profile.email}`} className="rounded-full bg-accent px-6 py-3 font-semibold text-white">
                {profile.email}
              </a>
              <a href={profile.links.upwork} target="_blank" rel="noreferrer" className="rounded-full border border-white/25 px-6 py-3 font-semibold">
                Upwork
              </a>
              <a href={profile.links.freelas} target="_blank" rel="noreferrer" className="rounded-full border border-white/25 px-6 py-3 font-semibold">
                99Freelas
              </a>
              <a href={profile.links.linkedin} target="_blank" rel="noreferrer" className="rounded-full border border-white/25 px-6 py-3 font-semibold">
                LinkedIn
              </a>
              <a href={profile.links.github} target="_blank" rel="noreferrer" className="rounded-full border border-white/25 px-6 py-3 font-semibold">
                GitHub
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-line py-8 text-center text-sm text-muted">
        © {profile.name} · Built with Next.js and Tailwind CSS
      </footer>
    </>
  );
}
