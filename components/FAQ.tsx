"use client";

/*
  FAQ — GRBIĆ d.o.o.
  ──────────────────────────────────────────────────────────────
  Breakdance prijenos:
  - Section, background: #F0F2F5 (--bg), padding: 96px 0
  - Max-width: 760px, centered
  - Accordion: Accordion widget, jedan otvoren, border-bottom separator
  - Animacija visine: Breakdance → transition na height/max-height
  ──────────────────────────────────────────────────────────────
*/

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Plus, Minus } from "lucide-react";

/* ── FAQ podaci ──────────────────────────────────────────── */
const FAQ_STAVKE = [
  {
    id: 1,
    pitanje: "Što trebam pripremiti za upit?",
    odgovor:
      "Lokaciju, opis tereta ili posla, fotografiju pristupa i željeni termin. Idealno 1–2 fotografije poslane na WhatsApp — odgovaramo u najkraćem roku.",
  },
  {
    id: 2,
    pitanje: "Kolika je maksimalna nosivost vaše dizalice?",
    odgovor:
      "Naša autodizalica Liebherr LTM ima nosivost do 100 tona. Za specifične zahtjeve kontaktirajte nas — procijenit ćemo izvedivost i ponuditi pravo rješenje.",
  },
  {
    id: 3,
    pitanje: "Radite li i na otocima i teško dostupnim lokacijama?",
    odgovor:
      "Da. Iskustvo u radu na dubrovačkim otocima, uskim ulicama Starog grada i specifičnim primorskim lokacijama naša je svakodnevica već 18 godina.",
  },
  {
    id: 4,
    pitanje: "Koliko brzo možete doći na teren?",
    odgovor:
      "Ovisno o terminima i lokaciji — u pravilu smo dostupni u roku 24 sata. Najpouzdanije je javiti se pozivom ili WhatsApp porukom za točnu procjenu.",
  },
  {
    id: 5,
    pitanje: "Radite li privatne i poslovne projekte?",
    odgovor:
      "Da. Surađujemo s građevinskim firmama, vlasnicima plovila, hotelima i privatnim investitorima koji renoviraju ili grade vile i apartmane.",
  },
  {
    id: 6,
    pitanje: "Jesu li tereti osigurani?",
    odgovor:
      "Da, svi tereti su u potpunosti osigurani. Radimo profesionalno i odgovorno — sigurnost vaše imovine naš je prioritet.",
  },
  {
    id: 7,
    pitanje: "Kako dobiti ponudu?",
    odgovor:
      "Nazovite nas na +385 98 953 0050 ili pošaljite poruku na WhatsApp s opisom posla i fotografijom lokacije. Ponudu šaljemo u najkraćem roku.",
  },
];

/* ── Accordion stavka ────────────────────────────────────── */
/*
  Breakdance: Accordion Item widget
  Header: flex row, justify-between, align-center, padding 20px 0
  cursor pointer, hover bg rgba(43,109,178,.05)
  Tijelo: overflow hidden, max-height 0 → visina sadržaja, transition 300ms ease
  Separator: border-bottom 1px solid #D8DCE3
*/
function FAQStavka({
  stavka,
  otvoren,
  onToggle,
  isLast,
}: {
  stavka: (typeof FAQ_STAVKE)[0];
  otvoren: boolean;
  onToggle: () => void;
  isLast: boolean;
}) {
  const bodyRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState<number>(0);

  /* Mjeri stvarnu visinu sadržaja za smooth animaciju */
  useEffect(() => {
    const el = bodyRef.current;
    if (!el) return;

    if (otvoren) {
      /* scrollHeight = puna visina neovisno o overflow */
      setHeight(el.scrollHeight);
    } else {
      setHeight(0);
    }
  }, [otvoren]);

  /* Re-mjeri na resize (npr. promjena teksta, wrap) */
  useEffect(() => {
    const el = bodyRef.current;
    if (!el || !otvoren) return;

    const ro = new ResizeObserver(() => {
      setHeight(el.scrollHeight);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [otvoren]);

  const headerId  = `faq-header-${stavka.id}`;
  const panelId   = `faq-panel-${stavka.id}`;

  return (
    <div
      style={{
        borderBottom: isLast ? "none" : "1px solid var(--border)",
      }}
    >
      {/* ── Header / pitanje ────────────────────────────────
          Breakdance: Accordion Header widget
          display: flex, justify-between, align-center
          padding: 20px 0, cursor: pointer
          hover: background rgba(43,109,178,.05)
          Inter 600, 1rem, color #1A2530
      ─────────────────────────────────────────────────────── */}
      <button
        id={headerId}
        aria-expanded={otvoren}
        aria-controls={panelId}
        onClick={onToggle}
        style={{
          width: "100%",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "var(--sp-5)",
          padding: "20px 16px",
          backgroundColor: otvoren
            ? "rgba(43,109,178,.04)"
            : "transparent",
          border: "none",
          borderRadius: otvoren ? "var(--r-sm)" : "0",
          cursor: "pointer",
          textAlign: "left",
          transition: "background 200ms ease",
        }}
        onMouseEnter={e => {
          if (!otvoren)
            (e.currentTarget as HTMLButtonElement).style.backgroundColor =
              "rgba(43,109,178,.04)";
        }}
        onMouseLeave={e => {
          if (!otvoren)
            (e.currentTarget as HTMLButtonElement).style.backgroundColor =
              "transparent";
        }}
      >
        {/* Pitanje tekst
            Breakdance: Text, Inter 600, color #1A2530, 1rem, text-align left */}
        <span
          style={{
            fontFamily: "var(--font-body)",
            fontWeight: 600,
            fontSize: "1rem",
            lineHeight: 1.5,
            color: otvoren ? "var(--brand-blue)" : "var(--text-primary)",
            transition: "color 200ms ease",
          }}
        >
          {stavka.pitanje}
        </span>

        {/* Plus / Minus ikona
            Breakdance: Icon, 20px, color --brand-blue (otvoren) ili --text-secondary
            flex-shrink: 0, transition rotation 300ms */}
        <span
          aria-hidden="true"
          style={{
            flexShrink: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: "32px",
            height: "32px",
            borderRadius: "var(--r-sm)",
            backgroundColor: otvoren
              ? "var(--brand-blue-tint)"
              : "transparent",
            transition: "background 200ms ease",
          }}
        >
          {otvoren ? (
            <Minus
              size={18}
              strokeWidth={2}
              color="var(--brand-blue)"
              aria-hidden="true"
            />
          ) : (
            <Plus
              size={18}
              strokeWidth={2}
              color="var(--text-secondary)"
              aria-hidden="true"
            />
          )}
        </span>
      </button>

      {/* ── Tijelo / odgovor ────────────────────────────────
          Breakdance: Accordion Content widget
          overflow: hidden
          max-height: 0 → auto (Breakdance: animiraj s transition)
          Animacija: height transition 300ms ease
      ─────────────────────────────────────────────────────── */}
      <div
        id={panelId}
        role="region"
        aria-labelledby={headerId}
        ref={bodyRef}
        style={{
          overflow: "hidden",
          /* Animiramo height umjesto max-height — preciznije, bez skoka */
          height: `${height}px`,
          transition: "height 300ms ease",
        }}
      >
        {/* Padding wrapper — unutar animiranog containera */}
        <div
          style={{
            padding: "0 16px 20px",
          }}
        >
          {/* Odgovor tekst
              Breakdance: Text, Inter 400, color #5A6878, 0.9375rem, line-height 1.7 */}
          <p
            style={{
              fontFamily: "var(--font-body)",
              fontWeight: 400,
              fontSize: "0.9375rem",
              lineHeight: 1.7,
              color: "var(--text-secondary)",
              margin: 0,
            }}
          >
            {stavka.odgovor}
          </p>
        </div>
      </div>
    </div>
  );
}

/* ── FAQ sekcija ─────────────────────────────────────────── */
export default function FAQ() {
  /* Prvi item otvoren po defaultu */
  const [otvorenId, setOtvorenId] = useState<number>(1);

  const toggle = (id: number) => {
    setOtvorenId(prev => (prev === id ? -1 : id));
  };

  return (
    /*
      Breakdance: Section widget
      background: #F0F2F5 (--bg), padding: 96px 0
    */
    <section
      aria-labelledby="faq-naslov"
      style={{
        backgroundColor: "var(--bg)",
        paddingTop: "var(--sp-12)",
        paddingBottom: "var(--sp-12)",
      }}
    >
      <div className="container-site">

        {/* ── Zaglavlje sekcije ────────────────────────────────
            Breakdance: Text blok, text-align center, max-width 640px centered
        ─────────────────────────────────────────────────── */}
        <div
          style={{
            textAlign: "center",
            maxWidth: "640px",
            marginInline: "auto",
            marginBottom: "var(--sp-10)",
          }}
        >
          {/* Caption */}
          <p
            className="text-caption"
            style={{ color: "var(--brand-blue)", marginBottom: "var(--sp-3)" }}
          >
            FAQ
          </p>

          {/* H2 */}
          <h2
            id="faq-naslov"
            className="text-h2"
            style={{ color: "var(--text-primary)", marginBottom: "var(--sp-4)" }}
          >
            Česta pitanja
          </h2>

          {/* Podnaslov */}
          <p
            style={{
              fontFamily: "var(--font-body)",
              fontWeight: 400,
              fontSize: "1.125rem",
              lineHeight: 1.6,
              color: "var(--text-secondary)",
              margin: 0,
            }}
          >
            Sve što trebate znati prije nego nas kontaktirate
          </p>
        </div>

        {/* ── Accordion ────────────────────────────────────────
            Breakdance: Accordion widget, max-width 760px, centered
            bg: #FFFFFF, border-radius 16px, overflow hidden
            box-shadow: var(--shadow-md)
        ─────────────────────────────────────────────────── */}
        <div
          style={{
            maxWidth: "760px",
            marginInline: "auto",
          }}
        >
          <div
            style={{
              backgroundColor: "var(--surface)",
              borderRadius: "var(--r-lg)",
              border: "1px solid var(--border)",
              boxShadow: "var(--shadow-sm)",
              overflow: "hidden",
              padding: "0 var(--sp-3)",
            }}
          >
            {FAQ_STAVKE.map((stavka, i) => (
              <FAQStavka
                key={stavka.id}
                stavka={stavka}
                otvoren={otvorenId === stavka.id}
                onToggle={() => toggle(stavka.id)}
                isLast={i === FAQ_STAVKE.length - 1}
              />
            ))}
          </div>
        </div>

        {/* ── CTA ispod accordiona ─────────────────────────────
            Breakdance: Text + Button, centered, margin-top 48px
        ─────────────────────────────────────────────────── */}
        <div
          style={{
            textAlign: "center",
            marginTop: "var(--sp-8)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "var(--sp-4)",
          }}
        >
          <p
            style={{
              fontFamily: "var(--font-body)",
              fontWeight: 500,
              fontSize: "1rem",
              color: "var(--text-secondary)",
              margin: 0,
            }}
          >
            Još uvijek imate pitanje?
          </p>

          {/* Gumb
              Breakdance: Button, bg #F08B1C, hover #D4770F, color #FFFFFF
              padding 14px 28px, border-radius 10px, Archivo 700 */}
          <Link
            href="/kontakt"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              padding: "14px 28px",
              backgroundColor: "var(--brand-orange)",
              borderRadius: "var(--r-base)",
              color: "#ffffff",
              fontFamily: "var(--font-heading)",
              fontWeight: 700,
              fontSize: "1rem",
              textDecoration: "none",
              border: "2px solid transparent",
              transition: "background 200ms ease, transform 150ms ease",
            }}
            onMouseEnter={e => {
              const el = e.currentTarget as HTMLAnchorElement;
              el.style.backgroundColor = "var(--brand-orange-hover)";
              el.style.transform = "translateY(-2px)";
            }}
            onMouseLeave={e => {
              const el = e.currentTarget as HTMLAnchorElement;
              el.style.backgroundColor = "var(--brand-orange)";
              el.style.transform = "translateY(0)";
            }}
          >
            Kontaktirajte nas
          </Link>
        </div>

      </div>
    </section>
  );
}
