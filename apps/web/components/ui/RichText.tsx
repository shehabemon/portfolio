import { PortableText, type PortableTextComponents } from "@portabletext/react";
import type { SanityBlock } from "@portfolio/types";

const components: PortableTextComponents = {
  block: {
    normal: ({ children }) => (
      <p className="text-[15px] leading-relaxed text-brand-text mb-4 last:mb-0">
        {children}
      </p>
    ),
    h3: ({ children }) => (
      <h3 className="text-lg font-newsreader italic text-brand-text mb-3 mt-6 first:mt-0">
        {children}
      </h3>
    ),
    h4: ({ children }) => (
      <h4 className="text-[11px] font-bold text-brand-text mb-2 mt-4 first:mt-0 tracking-wide uppercase">
        {children}
      </h4>
    ),
  },
  list: {
    bullet: ({ children }) => (
      <ul className="list-disc list-outside pl-5 mb-4 last:mb-0 space-y-1.5">
        {children}
      </ul>
    ),
    number: ({ children }) => (
      <ol className="list-decimal list-outside pl-5 mb-4 last:mb-0 space-y-1.5">
        {children}
      </ol>
    ),
  },
  listItem: {
    bullet: ({ children }) => (
      <li className="text-[15px] leading-relaxed text-brand-text pl-1">
        {children}
      </li>
    ),
    number: ({ children }) => (
      <li className="text-[15px] leading-relaxed text-brand-text pl-1">
        {children}
      </li>
    ),
  },
  marks: {
    strong: ({ children }) => <strong className="font-semibold">{children}</strong>,
    em: ({ children }) => <em className="italic">{children}</em>,
    code: ({ children }) => (
      <code className="text-[13px] bg-card-bg px-1.5 py-0.5 rounded font-mono text-brand-muted">
        {children}
      </code>
    ),
  },
};

interface RichTextProps {
  value: SanityBlock[];
  className?: string;
}

export default function RichText({ value, className }: RichTextProps) {
  if (!value || value.length === 0) return null;
  return (
    <div className={className}>
      <PortableText value={value} components={components} />
    </div>
  );
}
