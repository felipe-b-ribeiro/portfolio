import LightfallBackground from "@/components/LightfallBackground";
import PillMenu from "@/components/PillMenu";
import { LocaleProvider } from "@/context/LocaleProvider";
import { getDictionary } from "@/lib/dictionaries";
import GlobalStyles from "@/styles/globalStyles";

export async function generateMetadata({ params }: { params: { locale: string } }) {
  const dict = await getDictionary(params.locale);
  return {
    title: dict.metadata.title,
    description: dict.metadata.description,
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{locale: string}>;
}) {
  const { locale } = await params;
  const dict = await getDictionary(locale);
  
  return (
      <LocaleProvider dict={dict} locale={locale}>
          <GlobalStyles />
          <LightfallBackground
              colors={["#0e740e", "#43ff27", "#0f8b34"]}
              backgroundColor="#2b4f43"
              speed={0.4}
              streakCount={3}
              streakWidth={0.2}
              streakLength={3}
              glow={0.5}
              density={1}
              twinkle={1}
              zoom={3.3}
              backgroundGlow={1.6}
              opacity={1}
              mouseInteraction
              mouseStrength={0.4}
              mouseRadius={2}
              color1="#10B981"
              color2="#43ff27"
              color3="#27412f"
          />
          <PillMenu locale={locale} />
          {children}
      </LocaleProvider>
  );
}
