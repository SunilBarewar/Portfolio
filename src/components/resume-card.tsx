"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import Link from "next/link";
import React from "react";
import Markdown from "react-markdown";

const PREVIEW_COUNT = 3;

interface ResumeCardProps {
  logoUrl: string;
  altText: string;
  title: string;
  subtitle?: string;
  href?: string;
  badges?: readonly string[];
  period: string;
  description?: string;
  achievements?: readonly string[];
}

export const ResumeCard = ({
  logoUrl,
  altText,
  title,
  subtitle,
  href,
  badges,
  period,
  description,
  achievements,
}: ResumeCardProps) => {
  const [isExpanded, setIsExpanded] = React.useState(false);

  const items = achievements ?? [];
  const hiddenCount = items.length - PREVIEW_COUNT;
  const visibleItems = isExpanded ? items : items.slice(0, PREVIEW_COUNT);

  return (
    <div className="group -mx-3 flex gap-4 rounded-xl p-3 transition-colors hover:bg-muted/50">
      <Avatar className="size-11 shrink-0 border bg-white">
        <AvatarImage src={logoUrl} alt={altText} className="object-contain p-1" />
        <AvatarFallback>{altText[0]}</AvatarFallback>
      </Avatar>

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
          <h3 className="inline-flex items-center gap-2 text-sm font-semibold leading-tight sm:text-base">
            {href ? (
              <Link
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 underline-offset-4 hover:underline"
              >
                {title}
                <ArrowUpRight className="size-3.5 opacity-0 transition-opacity group-hover:opacity-60" />
              </Link>
            ) : (
              title
            )}
            {badges?.map((badge) => (
              <Badge variant="secondary" className="text-xs font-normal" key={badge}>
                {badge}
              </Badge>
            ))}
          </h3>
          <span className="whitespace-nowrap text-xs tabular-nums text-muted-foreground">
            {period}
          </span>
        </div>

        {subtitle && <p className="mt-0.5 text-sm text-muted-foreground">{subtitle}</p>}

        {description && (
          <p className="mt-2 text-pretty text-sm leading-relaxed text-muted-foreground">
            {description}
          </p>
        )}

        {visibleItems.length > 0 && (
          <ul className="mt-3 space-y-2">
            {visibleItems.map((text) => (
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
        )}

        {hiddenCount > 0 && (
          <button
            type="button"
            onClick={() => setIsExpanded((v) => !v)}
            aria-expanded={isExpanded}
            className="mt-2 inline-flex items-center gap-1 rounded-md text-xs font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {isExpanded ? "Show less" : `Show ${hiddenCount} more`}
            <ChevronDown
              className={cn("size-3.5 transition-transform", isExpanded && "rotate-180")}
            />
          </button>
        )}
      </div>
    </div>
  );
};
