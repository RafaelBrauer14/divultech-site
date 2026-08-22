"use client";

import { track } from "@vercel/analytics";
import { useEffect } from "react";

const milestones = [
  { id: "planos", event: "sprint_offer_view" },
  { id: "faq", event: "faq_section_view" },
  { id: "contato", event: "final_cta_view" },
] as const;

export function FunnelTracker() {
  useEffect(() => {
    const tracked = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting || tracked.has(entry.target.id)) continue;
          const milestone = milestones.find(({ id }) => id === entry.target.id);
          if (!milestone) continue;
          tracked.add(milestone.id);
          track(milestone.event);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.35 },
    );

    for (const { id } of milestones) {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    }

    return () => observer.disconnect();
  }, []);

  return null;
}
