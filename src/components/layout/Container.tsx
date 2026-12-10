import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface ContainerProps {
  className?: string;
  children: ReactNode;
}

export function Container({ className, children }: ContainerProps) {
  return (
    <div className={cn("mx-auto max-w-[1080px] px-6 md:px-8", className)}>
      {children}
    </div>
  );
}
