import CenterMenu from "@/components/CenterMenu";

export default async function Home({params}: {params: Promise<{locale: string}>}) {
  const { locale } = await params;
  return (
    <CenterMenu locale={locale}/>
    
  );
}
