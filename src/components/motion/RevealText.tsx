import type { CSSProperties } from "react";
import { ScrollStage } from "./ScrollStage";

/** Heading or statement whose words (or letters) come in one by one as it scrolls up the screen. */
export function RevealText({ text, as: Tag = "h2", by = "word", className }: { text: string; as?: "h2" | "p"; by?: "word" | "letter"; className?: string }) {
  const words = text.split(" ");
  const total = by === "word" ? words.length : text.length;
  const starts = words.map((_, w) => (by === "word" ? w : words.slice(0, w).join(" ").length));
  const at = (i: number) => ({ "--at": (i / total).toFixed(3) }) as CSSProperties;
  return (
    <ScrollStage mode="enter">
      <Tag className={className}>
        <span className="sr-only">{text}</span>
        <span aria-hidden="true">
          {words.map((word, w) => (
            <span key={w}>
              {by === "word" ? (
                <span className="reveal-bit" style={at(starts[w]!)}>
                  {word}
                </span>
              ) : (
                <span className="inline-block whitespace-nowrap">
                  {[...word].map((ch, c) => (
                    <span key={c} className="reveal-bit reveal-letter" style={at(starts[w]! + c)}>
                      {ch}
                    </span>
                  ))}
                </span>
              )}{" "}
            </span>
          ))}
        </span>
      </Tag>
    </ScrollStage>
  );
}
