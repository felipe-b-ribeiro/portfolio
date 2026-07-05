import { Inconsolata } from "next/font/google";

const inconsolata = Inconsolata({
  variable: "--font-inconsolata",
  subsets: ["latin"],
});
export default async function RootLayout({
  children
}: Readonly<{children: React.ReactNode;}>) {
  return (
    <html lang="en" className={`${inconsolata.variable}`}>
      <body>
          {children}
      </body>
    </html>
  );
}
