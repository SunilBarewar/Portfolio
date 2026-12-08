import BlurFade from "@/components/magicui/blur-fade";
import BlurFadeText from "@/components/magicui/blur-fade-text";
import { ProjectCard } from "@/components/project-card";
import { ResumeCard } from "@/components/resume-card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { DATA } from "@/data/resume";
import { ArrowUpRight, FileText, Mail } from "lucide-react";
import Link from "next/link";
import Markdown from "react-markdown";

const BLUR_FADE_DELAY = 0.04;

const currentJob = DATA.work[0];

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="flex items-center gap-4 text-lg font-semibold tracking-tight after:h-px after:flex-1 after:bg-border">
      {children}
    </h2>
  );
}

export default function Page() {
  return (
    <main className="flex min-h-[100dvh] flex-col gap-16 pb-24">
      <section id="hero" className="space-y-8">
        <div className="flex items-start justify-between gap-6">
          <div className="flex flex-1 flex-col gap-3">
            <BlurFadeText
              delay={BLUR_FADE_DELAY}
              className="text-4xl font-bold tracking-tighter sm:text-5xl"
              yOffset={8}
              text={DATA.name}
            />
            <BlurFade delay={BLUR_FADE_DELAY * 2}>
              <Link
                href={currentJob.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-fit items-center gap-2 rounded-full border bg-muted/40 py-1 pl-1 pr-3 text-sm transition-colors hover:bg-muted"
              >
                <Avatar className="size-5 border bg-white">
                  <AvatarImage src={currentJob.logoUrl} alt="" className="object-contain" />
                  <AvatarFallback>{currentJob.company[0]}</AvatarFallback>
                </Avatar>
                <span>
                  {DATA.role} at <span className="font-medium">{currentJob.company}</span>
                </span>
              </Link>
            </BlurFade>
            <BlurFade delay={BLUR_FADE_DELAY * 3}>
              <p className="max-w-[520px] text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
                {DATA.description}
              </p>
            </BlurFade>
          </div>
          <BlurFade delay={BLUR_FADE_DELAY}>
            <Avatar className="size-24 ring-1 ring-border ring-offset-4 ring-offset-background sm:size-28">
              <AvatarImage alt={DATA.name} src={DATA.avatarUrl} className="object-cover" />
              <AvatarFallback>{DATA.initials}</AvatarFallback>
            </Avatar>
          </BlurFade>
        </div>

        <BlurFade delay={BLUR_FADE_DELAY * 4}>
          <div className="flex flex-wrap gap-2">
            <Link
              href={DATA.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background transition-opacity hover:opacity-85"
            >
              <FileText className="size-4" />
              Resume
            </Link>
            <Link
              href={`mailto:${DATA.contact.email}`}
              className="inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors hover:bg-muted"
            >
              <Mail className="size-4" />
              Email me
            </Link>
          </div>
        </BlurFade>
      </section>

      <BlurFade delay={BLUR_FADE_DELAY * 5}>
        <section
          id="highlights"
          aria-label="Highlights"
          className="grid grid-cols-2 overflow-hidden rounded-xl border sm:grid-cols-4"
        >
          {DATA.highlights.map((item) => (
            <div
              key={item.label}
              className="border-b border-r p-4 [&:nth-child(2n)]:border-r-0 [&:nth-last-child(-n+2)]:border-b-0 sm:border-b-0 sm:[&:nth-child(2n)]:border-r sm:[&:last-child]:border-r-0"
            >
              <div className="text-2xl font-semibold tracking-tight tabular-nums">
                {item.value}
              </div>
              <p className="mt-1 text-xs leading-snug text-muted-foreground">{item.label}</p>
            </div>
          ))}
        </section>
      </BlurFade>

      <section id="about" className="space-y-4">
        <BlurFade delay={BLUR_FADE_DELAY * 6}>
          <SectionHeading>About</SectionHeading>
        </BlurFade>
        <BlurFade delay={BLUR_FADE_DELAY * 7}>
          <Markdown className="prose max-w-full text-pretty font-sans text-[15px] leading-relaxed text-muted-foreground dark:prose-invert prose-strong:text-foreground">
            {DATA.summary}
          </Markdown>
        </BlurFade>
      </section>

      <section id="work" className="space-y-4">
        <BlurFade delay={BLUR_FADE_DELAY * 8}>
          <SectionHeading>Work Experience</SectionHeading>
        </BlurFade>
        <div className="space-y-2">
          {DATA.work.map((work, id) => (
            <BlurFade key={`${work.company}-${work.title}`} delay={BLUR_FADE_DELAY * 9 + id * 0.05}>
              <ResumeCard
                logoUrl={work.logoUrl}
                altText={work.company}
                title={work.company}
                subtitle={work.title}
                href={work.href}
                badges={work.badges}
                period={`${work.start} – ${work.end ?? "Present"}`}
                description={work.description}
                achievements={work.achievements}
              />
            </BlurFade>
          ))}
        </div>
      </section>

      <section id="projects" className="space-y-4">
        <BlurFade delay={BLUR_FADE_DELAY * 10}>
          <SectionHeading>Projects</SectionHeading>
          <p className="mt-2 text-sm text-muted-foreground">
            Personal projects I&apos;ve built outside of work, focused on reliability, latency and scale.
          </p>
        </BlurFade>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {DATA.projects.map((project, id) => (
            <BlurFade
              key={project.title}
              className="h-full"
              delay={BLUR_FADE_DELAY * 11 + id * 0.05}
            >
              <ProjectCard
                href={project.href}
                title={project.title}
                subtitle={project.subtitle}
                description={project.description}
                tags={project.technologies}
                image={project.image}
              />
            </BlurFade>
          ))}
        </div>
      </section>

      <section id="skills" className="space-y-4">
        <BlurFade delay={BLUR_FADE_DELAY * 12}>
          <SectionHeading>Skills</SectionHeading>
        </BlurFade>
        <dl className="divide-y">
          {DATA.skills.map((group, groupId) => (
            <BlurFade key={group.title} delay={BLUR_FADE_DELAY * 13 + groupId * 0.04}>
              <div className="grid gap-2 py-3 sm:grid-cols-[110px_minmax(0,1fr)] sm:gap-4">
                <dt className="pt-0.5 text-sm font-medium text-muted-foreground">
                  {group.title}
                </dt>
                <dd className="flex flex-wrap gap-1.5">
                  {group.items.map((skill) => (
                    <Badge
                      key={skill}
                      variant="secondary"
                      className="rounded-full px-2.5 py-0.5 text-xs font-normal"
                    >
                      {skill}
                    </Badge>
                  ))}
                </dd>
              </div>
            </BlurFade>
          ))}
        </dl>
      </section>

      <section id="education" className="space-y-4">
        <BlurFade delay={BLUR_FADE_DELAY * 14}>
          <SectionHeading>Education</SectionHeading>
        </BlurFade>
        <div className="space-y-1">
          {DATA.education.map((education, id) => (
            <BlurFade key={education.school} delay={BLUR_FADE_DELAY * 15 + id * 0.05}>
              <ResumeCard
                href={education.href}
                logoUrl={education.logoUrl}
                altText={education.school}
                title={education.school}
                subtitle={education.degree}
                period={`${education.start} – ${education.end}`}
              />
            </BlurFade>
          ))}
        </div>
      </section>

      <section id="contact">
        <BlurFade delay={BLUR_FADE_DELAY * 16}>
          <div className="rounded-2xl border bg-muted/40 px-6 py-10 text-center sm:px-10">
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Let&apos;s build something together
            </h2>
            <p className="mx-auto mt-3 max-w-md text-pretty text-muted-foreground">
              Have a role, a project or just want to chat? Email me or send a message on
              LinkedIn and I&apos;ll get back to you soon.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-2">
              <Link
                href={`mailto:${DATA.contact.email}`}
                className="inline-flex items-center gap-2 rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background transition-opacity hover:opacity-85"
              >
                <Mail className="size-4" />
                {DATA.contact.email}
              </Link>
              <Link
                href={DATA.contact.social.LinkedIn.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-muted"
              >
                LinkedIn
                <ArrowUpRight className="size-4" />
              </Link>
            </div>
          </div>
        </BlurFade>
      </section>
    </main>
  );
}
