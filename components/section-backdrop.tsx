import Image from "next/image";
import { cn } from "@/lib/utils";

type SectionBackdropProps = {
  src: string;
  position?: string;
  opacity?: "soft" | "medium";
  priority?: boolean;
  reverse?: boolean;
};

export function SectionBackdrop({
  src,
  position = "right center",
  opacity = "soft",
  priority = false,
  reverse = false,
}: SectionBackdropProps) {
  return (
    <div className={cn("section-backdrop", reverse && "section-backdrop-reverse")} aria-hidden="true">
      <Image
        src={src}
        alt=""
        fill
        priority={priority}
        sizes="100vw"
        className={cn(
          "section-backdrop-image",
          opacity === "medium" && "section-backdrop-image-medium",
        )}
        style={{ objectPosition: position }}
      />
      <div className="section-backdrop-overlay" />
      <div className="section-backdrop-grid" />
    </div>
  );
}
