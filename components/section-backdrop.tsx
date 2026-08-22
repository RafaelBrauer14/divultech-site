import Image from "next/image";
import { cn } from "@/lib/utils";

type SectionBackdropProps = {
  src: string;
  position?: string;
  opacity?: "soft" | "medium";
  priority?: boolean;
  shade?: "left" | "right" | "center";
};

export function SectionBackdrop({
  src,
  position = "right center",
  opacity = "soft",
  priority = false,
  shade = "left",
}: SectionBackdropProps) {
  return (
    <div className={cn("section-backdrop", `section-backdrop-shade-${shade}`)} aria-hidden="true">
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
