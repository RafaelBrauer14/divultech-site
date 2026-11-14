"use client";

import { track } from "@vercel/analytics";
import type { AnchorHTMLAttributes, ReactNode } from "react";

type WhatsAppLinkProps = Omit<
  AnchorHTMLAttributes<HTMLAnchorElement>,
  "target" | "rel"
> & {
  children: ReactNode;
  source: string;
  href: string;
};

export function WhatsAppLink({ children, source, onClick, ...props }: WhatsAppLinkProps) {
  return (
    <a
      {...props}
      target="_blank"
      rel="noopener noreferrer"
      onClick={(event) => {
        track("whatsapp_click", { source });
        onClick?.(event);
      }}
    >
      {children}
    </a>
  );
}
