import type { ReactNode } from "react";

interface Link {
  text: string;
  href: string;
}

interface Block {
  type: "heading" | "paragraph";
  text: string;
  links?: Link[];
}

/**
 * Renders a paragraph's text, promoting any link the original article carried
 * back into a real anchor. Only the first occurrence of the link text is
 * linked, which is how the source articles were written.
 */
export function ProseText({ text, links }: { text: string; links?: Link[] }): ReactNode {
  const link = links?.[0];
  if (!link) return text;

  const index = text.indexOf(link.text);
  if (index === -1) return text;

  return (
    <>
      {text.slice(0, index)}
      <a
        href={link.href}
        target="_blank"
        rel="noopener noreferrer"
        className="text-accent underline-offset-4 hover:underline"
      >
        {link.text}
      </a>
      {text.slice(index + link.text.length)}
    </>
  );
}

/** Renders an ordered run of heading/paragraph blocks as article prose. */
export function ProseBlocks({ blocks }: { blocks: Block[] }) {
  return (
    <div className="flex flex-col gap-5">
      {blocks.map((block, index) =>
        block.type === "heading" ? (
          <h2 key={index} className="type-h3 pt-6 text-ink">
            {block.text}
          </h2>
        ) : (
          <p key={index} className="type-body">
            <ProseText text={block.text} links={block.links} />
          </p>
        ),
      )}
    </div>
  );
}
