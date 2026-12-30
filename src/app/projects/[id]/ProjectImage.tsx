"use client";

import Image from "next/image";
import { useState } from "react";
import { PLACEHOLDER, type ImageData } from "@/lib/image";

export default function ProjectImage({ image, sizes, preload = false, contain = false }: { image: ImageData; sizes: string; preload?: boolean; contain?: boolean }) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const failed = failedSrc === image.src;

  return (
    <Image
      src={failed ? PLACEHOLDER : image.src}
      alt={failed ? "Gambar tidak tersedia" : image.alt}
      fill
      sizes={sizes}
      preload={preload}
      onError={() => setFailedSrc(image.src)}
      style={{ objectFit: contain ? "contain" : "cover" }}
    />
  );
}
