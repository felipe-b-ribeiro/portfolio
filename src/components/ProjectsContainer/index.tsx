import type { project } from "@/types/project";
import { FaGithub } from "react-icons/fa";
import { GrDeploy } from "react-icons/gr";
import ClientBackButton from "./ClientBackButton";
import ImageCarouselWithPointers from "./ImageCarouselWithPointers";
import { SC_ProjectsContainer } from "./styles";

const ProjectsContainer = ({projects, title}: {projects: project[], title: string}) => {
  return (
    <SC_ProjectsContainer>
      <ClientBackButton />
      <h1># {title}</h1>
      <div className="project-grid">
        {projects.map((project, index) => (
          <div className="projects-wrapper" key={project.title}> 
            <ImageCarouselWithPointers images={project.images}/>
            <h3>{project.title}</h3>
            <ul>
              {project.bulletPoints.map((bulletPoint) => (
                <li key={bulletPoint}>{bulletPoint}</li>
              ))}
            </ul>
            <div className="links-wrapper">
              <a href={project.github} target="blank" rel="noopener noreferrer">
                <FaGithub size={20}/>
                GitHub
              </a>
              {project.deploy && (
                <a href={project.deploy} target="blank" rel="noopener noreferrer">
                  <GrDeploy size={20}/>
                  Deploy
                </a>)}
            </div>
          </div>
        ))}
      </div>
    </SC_ProjectsContainer>
  )
}

export default ProjectsContainer; 