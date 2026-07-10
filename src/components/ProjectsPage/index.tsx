import MeImg from "@/components/MeImg";
import ProjectsContainer from "@/components/ProjectsContainer";
import { getProjects } from "@/data/projects";
import type { Dictionary } from "@/types/dictionary";
import type { project } from "@/types/project";

const ProjectsPage = ({dict}:{dict: Dictionary}) => {
  
  const projects: project[] = getProjects(dict);
  
  return (
    <>
      <MeImg className="big" dict={dict.meImg} />
      <ProjectsContainer projects={projects} title={dict.projects.title}/>
    </>
  )
}

export default ProjectsPage;