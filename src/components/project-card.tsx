import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";
import Markdown from "react-markdown";

interface Props {
  title: string;
  href?: string;
  description: string;
  dates: string;
  tags: readonly string[];
  link?: string;
  image?: string;
  video?: string;
  links?: readonly {
    icon: React.ReactNode;
    type: string;
    href: string;
  }[];
  className?: string;
}

export function ProjectCard({
  title,
  href,
  description,
  dates,
  tags,
  image,
  video,
  links,
  className,
}: Props) {
  return (
    <div
      className={cn(
        "group flex h-full flex-col overflow-hidden rounded-xl border bg-card transition-all duration-300 hover:-translate-y-0.5 hover:border-foreground/20 hover:shadow-lg",
        className
      )}
    >
      <Link
        href={href || "#"}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open ${title}`}
        className="block overflow-hidden border-b bg-muted"
      >
        {video && (
          <video
            src={video}
            autoPlay
            loop
            muted
            playsInline
            className="pointer-events-none h-44 w-full object-cover object-top"
          />
        )}
        {image && !video && (
          <Image
            src={image}
            alt={`${title} screenshot`}
            width={600}
            height={360}
            className="h-44 w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        )}
      </Link>

      <div className="flex flex-1 flex-col gap-4 p-4">
        <div>
          <h3 className="font-semibold tracking-tight">{title}</h3>
          <time className="text-xs text-muted-foreground">{dates}</time>
          <Markdown className="prose prose-sm mt-2 max-w-full text-pretty text-muted-foreground dark:prose-invert">
            {description}
          </Markdown>
        </div>

        {tags.length > 0 && (
          <div className="mt-auto flex flex-wrap gap-1">
            {tags.map((tag) => (
              <Badge
                key={tag}
                variant="secondary"
                className="rounded-full px-2 py-0.5 text-[11px] font-normal"
              >
                {tag}
              </Badge>
            ))}
          </div>
        )}

        {links && links.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {links.map((link) => (
              <Link
                key={link.type}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition-colors hover:bg-foreground hover:text-background"
              >
                {link.icon}
                {link.type}
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
