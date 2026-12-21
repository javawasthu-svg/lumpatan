"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { useLite } from "../public-theme";
import { watchScene } from "./gerak";

// Bind after this streamed subtree has hydrated, independently of the outer layout.
export function DawnStage({ children }: { children: ReactNode }) {
  const stage = useRef<HTMLDivElement>(null);
  const lite = useLite();
  useEffect(() => {
    const root = stage.current?.closest<HTMLElement>(".village-os");
    if (root) return watchScene(root, lite);
  }, [lite]);
  return (
    <div ref={stage} className="dawn-stage">
      {children}
    </div>
  );
}
