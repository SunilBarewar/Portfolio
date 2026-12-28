"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { DATA } from "@/data/resume";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import Link from "next/link";
import { useId, useState } from "react";
import Markdown from "react-markdown";

type Job = (typeof DATA.work)[number];

interface CompanyGroup {
  company: string;
  href: string;
  logoUrl: string;
  description: string;
  roles: Job[];
}

/** "August 2025" -> "Aug 2025"; leaves "Present" alone. */
const shortDate = (d: string) => d.replace(/^([A-Za-z]{3})[a-z]+(\s)/, "$1$2");

const period = (start: string, end?: string) =>
  `${shortDate(start)} – ${end ? shortDate(end) : "Present"}`;

/** Merge consecutive roles at the same company into one entry. */
function groupByCompany(jobs: readonly Job[]): CompanyGroup[] {
  const groups: CompanyGroup[] = [];
  for (const job of jobs) {
    const last = groups[groups.length - 1];
    if (last && last.company === job.company) {
      last.roles.push(job);
      if (!last.description && job.description) last.description = job.description;
    } else {
      groups.push({
        company: job.company,
        href: job.href,
        logoUrl: job.logoUrl,
        description: job.description,
        roles: [job],
      });
    }
  }
  return groups;
}

function Achievements({ items }: { items: readonly string[] }) {
  return (
    <ul className="space-y-2">
      {items.map((text) => (
        <li
          key={text}
          className="relative pl-4 text-pretty text-sm leading-relaxed text-foreground/80 before:absolute before:left-0 before:top-[0.6em] before:size-1.5 before:rounded-full before:bg-muted-foreground/40 [&_strong]:font-semibold [&_strong]:text-foreground"
        >
          <Markdown components={{ p: ({ children }) => <>{children}</> }}>
            {text.replace(/^-\s*/, "")}
          </Markdown>
        </li>
      ))}
    </ul>
  );
}

export function WorkAccordion({ jobs }: { jobs: readonly Job[] }) {
  const groups = groupByCompany(jobs);
  const [open, setOpen] = useState<Set<number>>(() => new Set([0]));
  const reduceMotion = useReducedMotion();
  const baseId = useId();

  const toggle = (i: number) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });

  return (
    <div className="divide-y">
      {groups.map((group, i) => {
        const isOpen = open.has(i);
        const latest = group.roles[0];
        const earliest = group.roles[group.roles.length - 1];
        const panelId = `${baseId}-panel-${i}`;
        const buttonId = `${baseId}-button-${i}`;
        const multiRole = group.roles.length > 1;

        return (
          <div key={group.company} className="py-1">
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(i)}
                className="-mx-3 flex w-[calc(100%+1.5rem)] items-center gap-4 rounded-xl px-3 py-3 text-left transition-colors hover:bg-muted/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <Avatar className="size-10 shrink-0 border bg-white">
                  <AvatarImage src={group.logoUrl} alt="" className="object-contain p-1" />
                  <AvatarFallback>{group.company[0]}</AvatarFallback>
                </Avatar>

                <span className="min-w-0 flex-1">
                  <span className="block truncate font-semibold leading-tight">
                    {group.company}
                  </span>
                  <span className="mt-1 block truncate text-sm text-muted-foreground">
                    {latest.title}
                    {multiRole && (
                      <span className="ml-1.5 rounded-full border px-1.5 py-px text-[11px]">
                        {group.roles.length} roles
                      </span>
                    )}
                  </span>
                </span>

                <span className="hidden shrink-0 whitespace-nowrap text-xs tabular-nums text-muted-foreground sm:block">
                  {period(earliest.start, latest.end)}
                </span>

                <ChevronDown
                  aria-hidden="true"
                  className={cn(
                    "size-4 shrink-0 text-muted-foreground transition-transform duration-300",
                    isOpen && "rotate-180 text-foreground"
                  )}
                />
              </button>
            </h3>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: reduceMotion ? 0 : 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <div className="space-y-5 pb-5 pt-1 sm:pl-14">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
                      <span className="tabular-nums sm:hidden">
                        {period(earliest.start, latest.end)}
                      </span>
                      <span>{latest.location}</span>
                      <Link
                        href={group.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-0.5 underline-offset-4 hover:text-foreground hover:underline"
                      >
                        {group.href.replace(/^https?:\/\/(www\.)?/, "").split("/")[0]}
                        <ArrowUpRight className="size-3" />
                      </Link>
                    </div>

                    {group.description && (
                      <p className="text-pretty text-sm leading-relaxed text-muted-foreground">
                        {group.description}
                      </p>
                    )}

                    {multiRole ? (
                      <ol className="space-y-5 border-l pl-5">
                        {group.roles.map((role) => (
                          <li key={role.title} className="relative">
                            <span
                              aria-hidden="true"
                              className="absolute -left-[1.6rem] top-1.5 size-2.5 rounded-full border-2 border-background bg-foreground/70"
                            />
                            <div className="mb-2 flex flex-wrap items-baseline justify-between gap-x-3">
                              <h4 className="text-sm font-semibold">{role.title}</h4>
                              <span className="whitespace-nowrap text-xs tabular-nums text-muted-foreground">
                                {period(role.start, role.end)}
                              </span>
                            </div>
                            <Achievements items={role.achievements} />
                          </li>
                        ))}
                      </ol>
                    ) : (
                      <Achievements items={latest.achievements} />
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
