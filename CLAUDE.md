# Grbić d.o.o. — Web projekt

## Što gradimo
Next.js 14 (App Router) + Tailwind CSS web stranica za **GRBIĆ d.o.o.** — najam autodizalice i prijevoz teškog tereta, Dubrovnik. HR jezik. Sve komponente trebaju biti lako prenosive u **Breakdance/WordPress** (klijent će prepisati dizajn tamo), pa uz svaki element komentari s točnim CSS vrijednostima.

## Tech stack
- Next.js 14, App Router, TypeScript
- Tailwind CSS (uz CSS custom properties u globals.css)
- Lucide React (ikone — ne emoji)
- Google Fonts: Archivo (naslovi) + Inter (tekst) — import u layout.tsx

## Struktura stranica
```
/                   → Naslovnica (hero, usluge, oprema, stats, reference, FAQ, kontakt)
/usluge             → Sve usluge s opisima
/oprema             → Flota: specifikacije dizalica i kamiona
/reference          → Galerija projekata (60+ fotki sa starog weba)
/o-nama             → Priča, bonitet A+, tim
/kontakt            → Forma, mapa Mlini, telefoni
```

## Design tokeni — globals.css

```css
:root {
  /* Brand — izvučeno iz loga */
  --brand-orange:       #F08B1C;   /* CTA gumbi — SAMO za akcije */
  --brand-orange-hover: #D4770F;
  --brand-orange-tint:  #FFF3E6;

  --brand-blue:         #2B6DB2;   /* ikone, CTA pojasevi, linkovi */
  --brand-blue-dark:    #1E5091;
  --brand-blue-tint:    #EBF3FF;

  --brand-dark:         #263344;   /* header, hero, tamne sekcije */
  --brand-dark-deeper:  #1A2530;   /* footer, text na tamnom */

  /* Neutrals */
  --bg:             #F0F2F5;   /* glavna pozadina — ne bijela */
  --surface:        #FFFFFF;   /* kartice, forme */
  --border:         #D8DCE3;
  --border-dark:    rgba(255,255,255,.12);

  /* Tekst */
  --text-primary:   #1A2530;
  --text-secondary: #5A6878;
  --text-muted:     #93AECC;   /* na tamnoj pozadini */
  --text-on-dark:   #FFFFFF;

  /* Semantic */
  --success:  #1FA971;
  --whatsapp: #25D366;
  --danger:   #E5484D;

  /* Type */
  --font-heading: 'Archivo', system-ui, sans-serif;
  --font-body:    'Inter', system-ui, sans-serif;

  /* Spacing */
  --sp-1:4px; --sp-2:8px; --sp-3:12px; --sp-4:16px;
  --sp-5:24px; --sp-6:32px; --sp-8:48px; --sp-10:64px;
  --sp-12:96px; --sp-16:128px;

  /* Radius */
  --r-sm:6px; --r-base:10px; --r-lg:16px; --r-pill:999px;

  /* Sjene */
  --shadow-sm: 0 1px 2px rgba(26,37,48,.06);
  --shadow-md: 0 4px 16px rgba(26,37,48,.08);
  --shadow-lg: 0 12px 32px rgba(26,37,48,.12);

  --container-max: 1200px;
}
```

## Pravila boja (važno)
- `--brand-orange` → **SAMO** akcijski gumbi (pošalji upit, poziv, WhatsApp)
- `--brand-blue` → ikone, naglasci, CTA sekcijski pojasevi, linkovi
- `--brand-dark` → header uvijek, hero, tamne sekcije
- Ritam sekcija: `--bg` → `--surface` (bijela) → `--brand-blue` (CTA pojas) → `--brand-dark` (footer)

## Tipografija
- Naslovi: Archivo 600/700/800
- Tekst: Inter 400/500/600
- Display (hero): clamp(2.5rem, 6vw, 4.5rem) / weight 800
- H1: clamp(2rem, 4.5vw, 3.25rem) / 700
- H2: clamp(1.5rem, 3vw, 2.25rem) / 700
- H3: 1.375rem / 600
- Body: 1rem / 400 / lh 1.6

## Komponente — redosljed izgradnje
1. `globals.css` + layout (font import, CSS varijable, base styles)
2. Header (sticky, `--brand-dark`, logo + nav + "Poziv" ghost + "WhatsApp" orange)
3. Hero (tamna bg `--brand-dark`, Display naslov, trust chipovi, 2 CTA)
4. Usluge (6 kartica na `--bg`, Lucide ikone, link "Više →")
5. Oprema/Flota (specifikacije s nosivosti i dosegom)
6. Stats/Trust (animirani brojači: 18 god., X projekata, bonitet A+)
7. Reference/Galerija (grid s lightboxom)
8. O nama
9. FAQ (accordion)
10. Kontakt (forma + mapa + WhatsApp info)
11. Footer + sticky mobilna akcijska traka (Poziv / WhatsApp)

## Podaci o klijentu
- **Naziv:** GRBIĆ d.o.o.
- **Usluge:** najam autodizalice do 100 t, prijevoz teškog tereta, labudica/tegljač, dizanje brodova/jedrilica/jarbola, montaža/demontaža hala, košara za rad na visini, grajfer, svi tereti osigurani
- **Adresa:** Međine 28, 20207 Mlini (Župa dubrovačka, Dubrovnik)
- **Telefon:** +385 98 953 0050
- **Fiksni:** 020 487 236
- **Mail:** grbicdizalica@gmail.com
- **Osnovano:** 2007. (18+ godina)
- **Bonitet:** A+ (2025.)
- **Zaposlenici:** 5
- **Domena (buduća):** dubrovnikdizalica.com

## Napomene za Breakdance prijenos
- Uz svaki Tailwind/CSS blok dodaj komentar: `/* Breakdance: padding 48px 0, bg #F0F2F5 */`
- Hover animacije drži jednostavne (translateY -4px, box-shadow promjena) — Breakdance ne podržava kompleksne keyframe
- Sticky mobilna traka: u Breakdanceu → Fixed bar, z-index 50
- Brojači (countUp): u Breakdanceu koristiti Counter widget

---

Nakon što postaviš sve navedeno, javi mi i čekaj daljnje upute.
