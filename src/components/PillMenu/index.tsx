import { getDictionary } from '@/lib/dictionaries';
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import { SC_PillMenu } from "./styles";

const Index = async ({locale}: {locale: string}) => {

  const dict = await getDictionary(locale);

  return (
    <SC_PillMenu>
        <h1>{">"} felipe<b>_</b></h1>
        <h1>{dict.pillMenu.title}</h1>
        <span>
          <a href="https://leetcode.com/felipe-b-ribeiro/" target="_blank" rel="noopener noreferrer">
            <SiLeetcode color={"#ffffff"} size={28}/>
          </a>
          <a href="https://www.linkedin.com/in/felipe-bitencourt-ribeiro-440398382" target="_blank" rel="noopener noreferrer">
            <FaLinkedinIn color={"#ffffff"} size={28}/>
          </a>
          <a href="https://www.github.com/felipe-b-ribeiro" target="_blank" rel="noopener noreferrer">
            <FaGithub color={"#ffffff"} size={28}/>
          </a>
        </span>
    </SC_PillMenu>
  )
}

export default Index