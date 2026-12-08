import { Icons } from "@/components/icons";
import { cn } from "@/lib/utils";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import Markdown from "react-markdown";

const MAX_TAGS = 4;

interface Props {
  title: string;
  subtitle?: string;
  href: string;
  description: string;
  tags: readonly string[];
  image?: string;
  className?: string;
}

export function ProjectCard({
  title,
  subtitle,
  href,
  description,
  tags,
  image,
  className,
}: Props) {
  const shownTags = tags.slice(0, MAX_TAGS);
  const extraTags = tags.length - shownTags.length;

  return (
    <Link
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "group flex h-full flex-col rounded-2xl border bg-card p-2 transition-all duration-300 ease-out",
        "hover:-translate-y-1 hover:border-foreground/15 hover:shadow-[0_12px_32px_-12px_rgba(0,0,0,0.25)]",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        className
      )}
    >
      {image && (
        <div className="relative aspect-video overflow-hidden rounded-xl bg-muted ring-1 ring-black/5 dark:ring-white/10">
          <Image
            src={image}
            alt={`${title} overview`}
            fill
            sizes="(max-width: 640px) 100vw, 336px"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          />
          <span className="absolute right-2 top-2 inline-flex items-center gap-1.5 rounded-full bg-black/70 px-2.5 py-1 text-[11px] font-medium text-white opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
            <Icons.github className="size-3" />
            View code
          </span>
        </div>
      )}

      <div className="flex flex-1 flex-col px-2 pb-2 pt-4">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <h3 className="font-semibold leading-tight tracking-tight">{title}</h3>
            {subtitle && (
              <p className="mt-1 truncate text-xs text-muted-foreground">{subtitle}</p>
            )}
          </div>
          <ArrowUpRight
            aria-hidden="true"
            className="size-4 shrink-0 text-muted-foreground transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground"
          />
        </div>

        <div className="mt-3 line-clamp-3 text-pretty text-[13px] leading-relaxed text-muted-foreground [&_strong]:font-medium [&_strong]:text-foreground/90">
          <Markdown components={{ p: ({ children }) => <>{children}</> }}>
            {description}
          </Markdown>
        </div>

        <ul className="mt-auto flex flex-wrap gap-1 pt-4" aria-label="Tech stack">
          {shownTags.map((tag) => (
            <li
              key={tag}
              className="rounded-md border bg-muted/50 px-1.5 py-0.5 text-[11px] text-muted-foreground"
            >
              {tag}
            </li>
          ))}
          {extraTags > 0 && (
            <li className="rounded-md px-1.5 py-0.5 text-[11px] text-muted-foreground">
              +{extraTags}
            </li>
          )}
        </ul>
      </div>
    </Link>
  );
}
