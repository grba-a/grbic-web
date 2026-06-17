import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Kontakt — Pošaljite Upit ili Nazovite",
  description:
    "Kontaktirajte Grbić d.o.o. — nazovite +385 98 953 0050 ili pošaljite WhatsApp poruku. Međine 28, Mlini, Dubrovnik. Odgovaramo brzo.",
  alternates: { canonical: "https://dubrovnikdizalica.com/kontakt" },
};

export default function KontaktLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
