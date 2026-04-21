import type { ReactNode } from "react";

interface ContainerProps {
  children: ReactNode;
  className?: string;
  as?: "div" | "main" | "header" | "footer" | "section" | "article";
}

export default function Container({
  children,
  className = "",
  as: Tag = "div",
}: ContainerProps) {
  return (
    <Tag className={`container mx-auto px-5 sm:px-8 md:px-12 ${className}`.trim()}>
      {children}
    </Tag>
  );
}
