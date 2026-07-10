"use client"

import type { StaticImageData } from "next/image";
import Image from "next/image";
import { useState } from "react";
import { GrFormNext, GrFormPrevious } from "react-icons/gr";

type ImageProps = {  
    images: StaticImageData[]
    title?: string
}

const ClientImageWithPointers = ({images, title}: ImageProps) => {
  
  const [currentPointer, setCurrentPointer] = useState(0);

  const nextImage = () => setCurrentPointer((currentPointer + 1) % images.length);
  const previousImage = () => setCurrentPointer((currentPointer - 1 + images.length) % images.length);

  return (
    <>
    <div className="carousel-wrapper">
      <Image
      src={images[currentPointer].src}
      alt={`${title} ${currentPointer + 1} of ${images.length}`}
      width={384}
      height={216}
      loading={"eager"}
      draggable={false}
      />
        <button
         type="button"
         className="previous-button"
         onClick={previousImage}
        >
          <GrFormPrevious color="#29B50D" size={20}/>
        </button>
        <button
         type="button"
         className="next-button"
         onClick={nextImage}
        >
          <GrFormNext color="#29B50D" size={20}/>
        </button>
    </div>
    <div className="pointer-wrapper">
      {images.map((image, index) => (
        <button
         type="button"
         key={image.src}
         className={`pointer ${index === currentPointer ? "active" : ""}`}
         onClick={() => setCurrentPointer(index)}
        />
      ))}
    </div>
    </>
  )
}

export default ClientImageWithPointers