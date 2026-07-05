import Image from "next/image";
import Me from "@/assets/me.png"
import type { Dictionary } from "@/types/dictionary";
import { SC_ImageWrapper } from "./styles";

const MeImg = ({dict}: {dict: Dictionary}) => {
  return (
    <SC_ImageWrapper>
        <Image
            src={Me}
            alt={dict.meImg.alt}
            width={600}
            height={600}
            loading="eager"
        />
    </SC_ImageWrapper>
  )
}

export default MeImg