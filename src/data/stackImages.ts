import type { StaticImageData } from 'next/image';
import * as images from '../assets/stack';

const stackImages: string[] = Object.values(images).map(
  (image) => (image as StaticImageData).src
);

export default stackImages;