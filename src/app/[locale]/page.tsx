import CenterMenu from "@/components/CenterMenu";
import MeImg from "@/components/MeImg";
import OrbitImages from "@/components/OrbitImages";
import stackImages from "@/data/stackImages";
import { getDictionary } from "@/lib/dictionaries";
import '@/styles/orbitContainer.css';

export default async function Home({params}: {params: Promise<{locale: string}>}) {
  const { locale } = await params;
  const dict = await getDictionary(locale);
  return (
    <>
      <CenterMenu locale={locale}/>
      <MeImg dict={dict.meImg} />
      <OrbitImages
        images={stackImages}
        className="orbitContainer"
        shape="ellipse"
        radiusX={340}
        radiusY={90}
        rotation={-8}
        duration={30}
        itemSize={70}
        responsive={true}
        radius={290}
        direction="normal"
        fill
        showPath
        pathColor="rgba(255,255,255,0.5)"
        paused={false}
      />
    </>
  );
}
