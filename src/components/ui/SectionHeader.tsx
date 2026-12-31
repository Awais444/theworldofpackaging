import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { withHighlight } from "./withHighlight";

type SectionHeaderProps = {
  title: string;
  /** One word from `title` shown in orange with the swoosh underline. */
  highlight?: string;
  lead?: ReactNode;
  /** Optional link on the right (wide screens). */
  action?: ReactNode;
  /** Light text for Klein / ink / blue sections. */
  dark?: boolean;
  align?: "left" | "center";
  as?: "h1" | "h2";
  id?: string;
  className?: string;
  /** Older prop names still used by pages awaiting their phase. */
  intro?: ReactNode;
  aside?: ReactNode;
};

/** Heading with one highlighted word, lead and optional right-side link (CLAUDE.md §4.4). */
export function SectionHeader({
  title,
  highlight,
  lead,
  action,
  dark = false,
  align = "left",
  as: Tag = "h2",
  id,
  className,
  intro,
  aside,
}: SectionHeaderProps) {
  const body = lead ?? intro;
  const side = action ?? aside;
  return (
    <header className={cn("section-head flex flex-wrap items-end justify-between gap-6", align === "center" && "flex-col items-center text-center", dark && "on-dark", className)}>
      <div className={cn("max-w-4xl", align === "center" && "mx-auto")}>
        <Tag id={id} className={Tag === "h1" ? "page-title" : "section-title"}>
          {withHighlight(title, highlight)}
        </Tag>
        {body && <div className={cn("text-lead mt-4 max-w-2xl", dark && "!text-white/80")}>{body}</div>}
      </div>
      {side}
    </header>
  );
}
