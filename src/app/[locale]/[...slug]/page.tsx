import ProjectsPage from "@/components/ProjectsPage";
import { getDictionary } from "@/lib/dictionaries";
import { notFound } from "next/navigation";

const routeMap: Record<string, string> = {
  'sobre-mim': 'about',
  'sobre-mi': 'about',     
  'about-me': 'about',     
  'meus-projetos': 'projects',
  'mi-proyectos': 'projects',
  'my-projects': 'projects',
  'leet-code': 'leetcode'
};

const Page = async ({params}: {params: {locale: string, slug: string[]}}) => {

  const {locale, slug} = await params;

  const slugPath = slug?.join('/') || '';
  
  const dict = await getDictionary(locale);
  if (!dict) notFound();
  const routeKey = routeMap[slugPath];

  return (
    <main>
      {routeKey === "projects" && <ProjectsPage dict={dict}/>}
      {notFound()}
    </main>
  )
}

export default Page;