import Link from "next/link";
import type { ReactNode } from "react";
import { ArticleCta } from "@/components/content/ArticleCta";

/** Turns "[texte](/chemin)" into internal links; everything else stays text. */
function renderInline(text: string): ReactNode[] {
  const parts: ReactNode[] = [];
  const pattern = /\[([^\]]+)\]\((\/[^)\s]*)\)/g;
  let last = 0;
  for (const match of text.matchAll(pattern)) {
    const index = match.index ?? 0;
    if (index > last) parts.push(text.slice(last, index));
    parts.push(
      <Link
        key={index}
        href={match[2]}
        className="font-semibold text-[#6d28d9] underline underline-offset-2"
      >
        {match[1]}
      </Link>,
    );
    last = index + match[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}

/**
 * Renders article blocks: "## " h2, "### " h3, "- " lines as a list,
 * "[[cta]]" the form call to action, else a paragraph.
 */
export function ArticleBody({ blocks }: { blocks: string[] }) {
  return blocks.map((block, i) => {
    if (block === "[[cta]]") return <ArticleCta key={i} />;
    if (block.startsWith("## ")) {
      return (
        <h2
          key={i}
          className="pt-6 text-xl font-extrabold text-[#3b0764] sm:text-2xl"
        >
          {block.slice(3)}
        </h2>
      );
    }
    if (block.startsWith("### ")) {
      return (
        <h3 key={i} className="pt-2 text-base font-bold text-[#3b0764]">
          {block.slice(4)}
        </h3>
      );
    }
    if (block.startsWith("- ")) {
      return (
        <ul key={i}>
          {block.split("\n").map((line) => (
            <li key={line}>{renderInline(line.replace(/^- /, ""))}</li>
          ))}
        </ul>
      );
    }
    return <p key={i}>{renderInline(block)}</p>;
  });
}
