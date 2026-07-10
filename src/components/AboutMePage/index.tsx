import AboutMeContainer from "@/components/AboutMeContainer";
import MeImg from "@/components/MeImg";
import type { Dictionary } from "@/types/dictionary";

const AboutMePage = ({dict}:{dict: Dictionary}) => {
  return (
    <>
      <MeImg className="big" dict={dict.meImg} />
      <AboutMeContainer texts={dict.aboutMe}/>
    </>
  )
}

export default AboutMePage;