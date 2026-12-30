import type { ReactNode } from "react";

export default function Reveal({ children, className, as = "div" }: { children: ReactNode; className?: string; as?: "div" | "article" }) {
  const Component = as;

  return <Component className={className}>{children}</Component>;
}
