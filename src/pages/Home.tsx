import { ArrowRight, ArrowUpRight, Briefcase, Check, Copy, Download, GraduationCap, Mail, MapPin, Phone } from 'lucide-react'
import { motion } from 'motion/react'

import { Annotation } from '../components/Annotation'
import { Badge, type BadgeTone } from '../components/Badge'
import { Button } from '../components/Button'
import { Card } from '../components/Card'
import { ContactForm } from '../components/ContactForm'
import { Container } from '../components/Container'
import { Marquee } from '../components/Marquee'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { useToast } from '../components/Toast'
import { ABOUT, CONTACT, EDUCATION, EXPERIENCE, HERO, PROJECTS, SITE, SKILLS, STRIP } from '../content'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function Home() {
  useDocumentTitle()
  return (
    <>
      <span id="top" className="block scroll-mt-24" />
      <Hero />
      <div className="relative z-10 -mt-3 overflow-x-clip">
        <Marquee items={STRIP} />
      </div>
      <About />
      <Skills />
      <ExperienceSection />
      <Projects />
      <Education />
      <Contact />
    </>
  )
}

function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative isolate overflow-hidden">
      <Container className="grid items-center gap-14 pt-14 pb-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-12 lg:pt-20 lg:pb-16">
        <div>
          {HERO && <p className="mb-3 -rotate-1 font-hand text-[24px] text-cyan">{HERO.kicker}</p>}
          <motion.h1
            id="hero-title"
            initial={{ opacity: 0, y: 24, rotate: -2 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-[42px] leading-[0.98] font-extrabold tracking-[-0.012em] text-yellow sm:text-[58px] xl:text-[66px]"
          >
            {HERO.titleA}
            <br />
            <span className="text-cyan">{HERO.titleB}</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-[560px] font-hand text-[23px] leading-[1.6] text-paper sm:text-[26px]"
          >
            {HERO.body}
          </motion.p>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35 }} className="mt-8 flex flex-wrap items-center gap-4">
            <Button href="#contact" iconRight={<ArrowRight className="size-5" aria-hidden />}>
              {HERO.ctaPrimary}
            </Button>
            <Button href="#projects" variant="outline" icon={<Briefcase className="size-4.5" aria-hidden />}>
              {HERO.ctaSecondary}
            </Button>
            <Button href={`${import.meta.env.BASE_URL}Md_Akash_Resume.pdf`} variant="ghost" icon={<Download className="size-4.5" aria-hidden />}>
              Resume PDF
            </Button>
          </motion.div>
          <ul className="mt-9 flex flex-wrap gap-3">
            {HERO.stats.map((s, i) => (
              <li key={s.label} className="rounded-[16px] border-2 border-night bg-yellow px-4 py-2 text-night shadow-[4px_4px_0_var(--color-pink)]" style={{ rotate: `${[-2.5, 1.5, -1][i]}deg` }}>
                <span className="block font-display text-[28px] leading-none font-extrabold">{s.value}</span>
                <span className="font-mono text-[12.5px] font-bold">{s.label}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="relative">
          <CodeCard />
          <Annotation className="absolute -bottom-12 left-2 hidden rotate-[-3deg] lg:flex" arrow="before" arrowClass="-mt-10 rotate-[30deg]">
            {HERO.aside}
          </Annotation>
        </div>
      </Container>
    </section>
  )
}

function CodeCard() {
  return (
    <Reveal className="mx-auto w-full max-w-[480px]">
      <div className="rotate-[1.5deg] overflow-hidden rounded-[var(--radius-panel)] border-2 border-yellow bg-night-deep shadow-[10px_10px_0_var(--color-pink)]">
        <div className="flex items-center justify-between gap-3 border-b-2 border-line bg-night-2 px-5 py-3">
          <span className="flex items-center gap-2">
            <span className="round size-3 rounded-full bg-pink" aria-hidden />
            <span className="round size-3 rounded-full bg-yellow" aria-hidden />
            <span className="round size-3 rounded-full bg-cyan" aria-hidden />
          </span>
          <span className="truncate font-mono text-[13px] font-bold text-muted">{HERO.codeTitle}</span>
          <span className="inline-flex items-center gap-1.5 font-mono text-[12px] font-bold text-success">
            <span className="round size-2 rounded-full bg-success" aria-hidden />
            {HERO.badge}
          </span>
        </div>
        <pre className="overflow-x-auto p-5 font-mono text-[14px] leading-[1.75] sm:text-[15px]">
          <code>
            {HERO.code.map(([line, kind], i) => (
              <span key={i} className="block">
                <span className="mr-3 inline-block w-5 text-right text-faint select-none">{i + 1}</span>
                <span className={kind === 'comment' ? 'text-faint italic' : 'text-paper'}>{line}</span>
              </span>
            ))}
          </code>
        </pre>
        <div className="flex flex-wrap gap-2 border-t-2 border-line bg-night-2 px-5 py-3">
          {['PHP', 'Laravel', 'Go', 'Rust'].map((t) => (
            <Badge key={t} tone={t === 'Laravel' ? 'cyan' : t === 'Rust' ? 'pink' : 'yellow'}>
              {t}
            </Badge>
          ))}
        </div>
      </div>
    </Reveal>
  )
}

function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="scroll-mt-24 pt-28">
      <Container className="grid gap-14 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <SectionHeading kicker={ABOUT.kicker} title={<span id="about-title">{ABOUT.title}</span>} />
          <p className="mt-6 max-w-[620px] font-hand text-[24px] leading-snug text-cyan">{ABOUT.intro}</p>
          <div className="prose-wild mt-6 max-w-[620px]">
            {ABOUT.story.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
        <ul className="flex flex-col gap-7 lg:pt-10">
          {ABOUT.pillars.map((p, i) => (
            <li key={p.title}>
              <Reveal delay={i * 0.08}>
                <Card tone={(['cyan', 'yellow', 'night'] as const)[i]} tilt={[-1.5, 1.2, -1][i]}>
                  <h3 className="font-display text-[24px] leading-tight font-extrabold">{p.title}</h3>
                  <p className="mt-2 text-[17px] leading-relaxed opacity-90">{p.body}</p>
                </Card>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}

function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="scroll-mt-24 pt-28">
      <Container>
        <SectionHeading kicker="What I work with" title={<span id="skills-title">Skills and stack</span>} body="Backend first, frontend when the product needs it, and delivery habits that keep the team moving." />
        <ul className="mt-12 grid gap-8 md:grid-cols-3">
          {SKILLS.map((g, i) => (
            <li key={g.title}>
              <Reveal delay={i * 0.08} className="h-full">
                <Card tone={g.tone} tilt={[-1.2, 0.8, -0.6][i]} className="flex h-full flex-col">
                  <p className="font-mono text-[13px] font-bold uppercase opacity-80">0{i + 1}</p>
                  <h3 className="mt-1 font-display text-[28px] leading-tight font-extrabold">{g.title}</h3>
                  <p className="mt-1 font-hand text-[20px] opacity-90">{g.note}</p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {g.skills.map((s) => (
                      <li key={s} className={`inline-flex h-8 items-center rounded-[10px] border-2 px-3 font-mono text-[13px] font-bold ${g.tone === 'night' ? 'border-line-strong text-paper' : 'border-night/70 bg-night/10'}`}>
                        {s}
                      </li>
                    ))}
                  </ul>
                </Card>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}

function ExperienceSection() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="scroll-mt-24 pt-28">
      <Container narrow>
        <SectionHeading kicker="Where I have worked" title={<span id="experience-title">Experience</span>} body="Six years of backend work, from Laravel web apps to payment gateways and banking products." />
        <ol className="relative mt-12 flex flex-col gap-8 border-l-4 border-dashed border-cyan/60 pl-8">
          {EXPERIENCE.map((job, i) => (
            <li key={job.company} className="relative">
              <span className="round absolute top-2 -left-[46px] size-6 rounded-full border-4 border-night bg-yellow" aria-hidden />
              <Reveal delay={i * 0.06}>
                <p className="flex flex-wrap items-center gap-3 font-mono text-[15px] font-bold text-pink-ink">
                  {job.period}
                  <Badge tone="line">{job.tag}</Badge>
                </p>
                <h3 className="mt-1 font-display text-[26px] leading-tight font-extrabold text-paper">
                  {job.role} <span className="text-cyan">· {job.company}</span>
                </h3>
                <p className="mt-1 font-mono text-[14px] text-muted">{job.place}</p>
                <ul className="mt-3 flex flex-col gap-2">
                  {job.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-3 text-[18px] leading-relaxed text-paper">
                      <Check className="mt-1.5 size-4.5 shrink-0 text-yellow" strokeWidth={3} aria-hidden />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  )
}

const TAG_TONE: Record<string, BadgeTone> = {
  Remittance: 'cyan',
  Fintech: 'cyan',
  Banking: 'violet',
  SaaS: 'yellow',
  Enterprise: 'pink',
  'E-commerce': 'yellow',
  Travel: 'violet',
}

function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="scroll-mt-24 pt-28">
      <Container>
        <SectionHeading kicker="Things I built" title={<span id="projects-title">Projects</span>} body="Payment platforms, banking apps, SaaS products and storefronts I have worked on from architecture to launch." />
        <ul className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((p, i) => (
            <li key={p.name}>
              <Reveal delay={(i % 3) * 0.07} className="h-full">
                <Card className="flex h-full flex-col">
                  <div className="flex items-center justify-between gap-3">
                    <Badge tone={TAG_TONE[p.tag] ?? 'yellow'}>{p.tag}</Badge>
                    <span className="font-mono text-[13px] font-bold text-muted">{p.period}</span>
                  </div>
                  <h3 className="mt-4 font-display text-[26px] leading-tight font-extrabold text-yellow">{p.name}</h3>
                  <p className="mt-1 font-hand text-[20px] leading-snug text-cyan">{p.summary}</p>
                  <p className="mt-3 grow text-[16.5px] leading-relaxed text-paper">{p.points[0]}</p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {p.stack.map((s) => (
                      <li key={s} className="rounded-[9px] border border-line-strong px-2.5 py-1 font-mono text-[12.5px] font-bold text-muted">
                        {s}
                      </li>
                    ))}
                  </ul>
                </Card>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}

function Education() {
  return (
    <section id="education" aria-labelledby="education-title" className="scroll-mt-24 pt-28">
      <Container>
        <SectionHeading kicker={EDUCATION.kicker} title={<span id="education-title">{EDUCATION.title}</span>} />
        <div className="mt-12 grid gap-8 lg:grid-cols-[1.6fr_1fr]">
          <ul className="flex flex-col gap-5">
            {EDUCATION.items.map((e, i) => (
              <li key={e.title}>
                <Reveal delay={i * 0.06}>
                  <div className="flex flex-col gap-1 rounded-[var(--radius-card)] border-2 border-line bg-night-2/70 p-5 sm:flex-row sm:items-center sm:gap-6">
                    <span className="inline-flex items-center gap-2 font-mono text-[14px] font-bold whitespace-nowrap text-yellow">
                      <GraduationCap className="size-4.5" aria-hidden />
                      {e.period}
                    </span>
                    <span className="flex-1">
                      <span className="block font-display text-[21px] leading-snug font-extrabold text-paper">{e.title}</span>
                      <span className="text-[16px] text-muted">
                        {e.org} · {e.note}
                      </span>
                    </span>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
          <Reveal delay={0.1}>
            <Card tone="yellow" tilt={1}>
              <p className="font-mono text-[13px] font-bold uppercase">{EDUCATION.certTitle}</p>
              <h3 className="mt-2 font-display text-[23px] leading-snug font-extrabold">{EDUCATION.cert.name}</h3>
              <p className="mt-2 font-hand text-[21px]">{EDUCATION.cert.note}</p>
            </Card>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}

function Contact() {
  const push = useToast()
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(SITE.email)
      push(CONTACT.copied)
    } catch {
      /* clipboard blocked: use the mailto button */
    }
  }
  return (
    <section id="contact" aria-labelledby="contact-title" className="scroll-mt-24 pt-28">
      <Container>
        <div className="relative overflow-hidden rounded-[var(--radius-panel)] border-2 border-yellow bg-night-2 p-7 sm:p-10 lg:p-14">
          <img src="/images/palms.webp" alt="" width={700} height={1300} loading="lazy" className="pointer-events-none absolute -right-16 -bottom-28 hidden h-[460px] w-auto animate-sway opacity-70 xl:block" />
          <div className="relative grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className="mb-2 -rotate-1 font-hand text-[22px] text-cyan">{CONTACT.kicker}</p>
              <h2 id="contact-title" className="font-display text-[38px] leading-[1.02] font-extrabold text-yellow sm:text-[48px]">
                {CONTACT.title}
              </h2>
              <p className="mt-4 max-w-[460px] text-[18px] leading-relaxed text-paper">{CONTACT.body}</p>
              <p className="mt-4 inline-flex items-center gap-2 rounded-[12px] border-2 border-success/60 px-3 py-1.5 font-mono text-[13.5px] font-bold text-success">
                <span className="round size-2.5 animate-bob rounded-full bg-success" aria-hidden />
                {CONTACT.availability}
              </p>
              <dl className="mt-8 flex flex-col gap-4">
                <div className="flex items-start gap-3">
                  <Mail className="mt-1 size-5 shrink-0 text-yellow" aria-hidden />
                  <div>
                    <dt className="font-mono text-[13px] font-bold text-muted">{CONTACT.emailLabel}</dt>
                    <dd>
                      <a href={`mailto:${SITE.email}`} className="text-[18px] font-semibold break-all text-paper underline decoration-pink decoration-2 underline-offset-4 hover:text-yellow">
                        {SITE.email}
                      </a>
                    </dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="mt-1 size-5 shrink-0 text-yellow" aria-hidden />
                  <div>
                    <dt className="font-mono text-[13px] font-bold text-muted">{CONTACT.phoneLabel}</dt>
                    <dd>
                      <a href={SITE.phoneHref} className="text-[18px] font-semibold text-paper hover:text-yellow">
                        {SITE.phone}
                      </a>
                    </dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="mt-1 size-5 shrink-0 text-yellow" aria-hidden />
                  <div>
                    <dt className="font-mono text-[13px] font-bold text-muted">{CONTACT.locationLabel}</dt>
                    <dd className="text-[18px] font-semibold text-paper">{SITE.location}</dd>
                  </div>
                </div>
              </dl>
              <h3 className="mt-8 font-mono text-[14px] font-bold text-yellow italic">{CONTACT.socialTitle}</h3>
              <ul className="mt-3 flex flex-col gap-2">
                <li>
                  <a href={SITE.github} target="_blank" rel="noreferrer noopener" className="inline-flex items-center gap-2 text-[17px] font-semibold break-all text-paper hover:text-cyan">
                    {SITE.githubLabel}
                    <ArrowUpRight className="size-4" aria-hidden />
                  </a>
                </li>
                <li>
                  <a href={SITE.facebook} target="_blank" rel="noreferrer noopener" className="inline-flex items-center gap-2 text-[17px] font-semibold break-all text-paper hover:text-cyan">
                    <ArrowUpRight className="size-5 shrink-0" aria-hidden />
                    {SITE.facebookLabel}
                  </a>
                </li>
              </ul>
              <Button variant="ghost" size="sm" className="mt-5" icon={<Copy className="size-4" aria-hidden />} onClick={copyEmail}>
                {CONTACT.copyEmail}
              </Button>
            </div>
            <div className="rounded-[var(--radius-card)] border-2 border-line bg-night/70 p-6 sm:p-8">
              <h3 className="mb-5 font-display text-[28px] font-extrabold text-yellow">{CONTACT.formTitle}</h3>
              <ContactForm />
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
