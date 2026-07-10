import { notFound } from "next/navigation";
import { getDictionary } from "@/lib/dictionaries";
import ProjectsPage from "@/components/ProjectsPage";
import AboutMePage from "@/components/AboutMePage";

const routeMap: Record<string, string> = {
  'sobre-mim': 'about',
  'sobre-mi': 'about',     
  'about-me': 'about',     
  'meus-projetos': 'projects',
  'mi-proyectos': 'projects',
  'my-projects': 'projects',
};

const Page = async ({params}: {params: Promise<{locale: string, slug: string[]}>}) => {

  const {locale, slug} = await params;

  const slugPath = slug?.join('/') || '';
  
  const dict = await getDictionary(locale);
  if (!dict) notFound();
  const routeKey = routeMap[slugPath];
  
  if (routeKey === "projects") return <main><ProjectsPage dict={dict}/></main>;
  if (routeKey === "about") return <main><AboutMePage dict={dict}/></main>;
  return notFound();
}

export default Page;