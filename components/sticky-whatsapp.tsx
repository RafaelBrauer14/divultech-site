"use client";

import { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";
import { whatsappLink, type SiteContent } from "@/lib/content";
import { WhatsAppLink } from "./whatsapp-link";

export function StickyWhatsApp({ content }: { content: SiteContent }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const hero = document.querySelector("#top");
    const contact = document.querySelector("#contato");
    if (!hero || !contact) return;

    let heroVisible = true;
    let contactVisible = false;
    const update = () => setVisible(!heroVisible && !contactVisible);

    const heroObserver = new IntersectionObserver(([entry]) => {
      heroVisible = entry.isIntersecting;
      update();
    });
    const contactObserver = new IntersectionObserver(([entry]) => {
      contactVisible = entry.isIntersecting;
      update();
    });

    heroObserver.observe(hero);
    contactObserver.observe(contact);

    return () => {
      heroObserver.disconnect();
      contactObserver.disconnect();
    };
  }, []);

  return (
    <div
      className={`fixed inset-x-4 bottom-4 z-40 transition-all duration-200 md:hidden ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      }`}
      aria-hidden={!visible}
    >
      <WhatsAppLink
        href={whatsappLink(content)}
        source="sticky_mobile"
        className="btn-primary min-h-12 w-full justify-center shadow-[0_14px_40px_rgba(0,0,0,0.55)]"
        tabIndex={visible ? 0 : -1}
      >
        <MessageCircle size={18} aria-hidden="true" /> {content["contato.botao"]}
      </WhatsAppLink>
    </div>
  );
}
