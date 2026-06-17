import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Reference — 500+ Realiziranih Projekata",
  description:
    "Galerija projekata Grbić d.o.o. — dizanje plovila, montaža hala, prijevoz teškog tereta, specijalni zahvati. Dubrovnik od 2007. godine.",
  alternates: { canonical: "https://dubrovnikdizalica.com/reference" },
};

export default function ReferenceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
