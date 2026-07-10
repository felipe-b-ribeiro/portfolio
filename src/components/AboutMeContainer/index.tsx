import type { Dictionary } from "@/types/dictionary";
import { SC_AboutMeContainer } from "./styles";

const AboutMeContainer = ({texts}: {texts: Dictionary['aboutMe']}) => {
  return (
    <SC_AboutMeContainer>
        <h1># {texts.title}</h1>
        {texts.paragraphs.map((paragraph) => <p key={Math.random()}>{paragraph.toLowerCase()}</p>)}
        <img alt="stack" src="https://skillicons.dev/icons?i=postgres,express,react,nextjs,nodejs,typescript,javascript,npm,vite,docker,git,html,css,figma,vscode" /><br />
    </SC_AboutMeContainer>
  )
}

export default AboutMeContainer