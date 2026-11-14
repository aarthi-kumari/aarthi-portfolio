import type { ReactNode } from "react";

export function SectionLabel({
  children,
  aside,
  as = "h2",
}: {
  children: ReactNode;
  aside?: ReactNode;
  as?: "h1" | "h2";
}) {
  const Tag = as;

  return (
    <div className="flex items-center gap-4">
      <Tag className="shrink-0 text-sm font-semibold tracking-tight text-foreground">
        {children}
      </Tag>
      <div className="h-px flex-1 bg-border" />
      {aside}
    </div>
  );
}
