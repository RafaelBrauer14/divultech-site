"use client";

import { track } from "@vercel/analytics";
import type { AnchorHTMLAttributes, ReactNode } from "react";
import { whatsappUrl } from "@/lib/whatsapp";

type WhatsAppLinkProps = Omit<
  AnchorHTMLAttributes<HTMLAnchorElement>,
  "href" | "target" | "rel"
> & {
  children: ReactNode;
  source: string;
};

export function WhatsAppLink({ children, source, onClick, ...props }: WhatsAppLinkProps) {
  return (
    <a
      {...props}
      href={whatsappUrl}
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
