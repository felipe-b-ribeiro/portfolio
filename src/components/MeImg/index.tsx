import Image from "next/image";
import Me from "@/assets/me.png"
import type { Dictionary } from "@/types/dictionary";
import { SC_ImageWrapper } from "./styles";

const MeImg = ({dict, className}: {dict: Dictionary['meImg'], className?: string}) => {
  return (
    <SC_ImageWrapper className={className}>
        <Image
            src={Me}
            alt={dict.alt}
            fill
            loading="eager"
        />
    </SC_ImageWrapper>
  )
}

export default MeImg