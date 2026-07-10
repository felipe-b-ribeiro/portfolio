import type { StaticImageData } from "next/image";

export type project = {
  title: string;
  images: StaticImageData[];
  bulletPoints: string[];
  github: string;
  deploy?: string;
};
