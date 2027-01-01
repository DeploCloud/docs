import Image from "next/image";
import { basePath } from "@/lib/base-path";

/** A picture of the panel, from public/screenshots: `<Screenshot src="storage/01-add-storage" alt="..." />`. */
export function Screenshot({ src, alt }: { src: string; alt: string }) {
  return (
    <Image src={`${basePath}/screenshots/${src}.png`} alt={alt} width={1728} height={1080} draggable={false} className="w-full rounded-lg" />
  );
}
