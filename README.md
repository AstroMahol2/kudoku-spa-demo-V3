# Ku-DoKu di Rosario Giavatto — Sito Multipagina

SPA React + Vite + TypeScript + Tailwind CSS + React Router + Framer Motion
per Ku-DoKu (Shiatsu & Massoterapia, San Vincenzo — LI).

## Avvio

```bash
npm install
npm run dev
```

## Build di produzione

```bash
npm run build
npm run preview
```

## Struttura

- `src/pages/` — Home, ChiSiamo, Trattamenti, Contatti
- `src/components/` — Navbar (con hamburger mobile), Footer, TreatmentCard,
  PageHero, PageTransition, Seal (elemento decorativo originale)
- `src/data/business.ts` — dati reali del centro (indirizzo, orari, telefono,
  elenco trattamenti) raccolti da fonti pubbliche (Instagram, Treatwell, SumUp)
- `src/assets/logo.png` — logo fornito dal cliente

## Note sui contenuti

- La pagina Facebook indicata non è risultata accessibile in modo automatico
  (blocco robots.txt di Facebook); i dati reali (indirizzo, telefono, orari,
  bio professionale "Operatore Shiatsu, Integratore Fasciale") sono stati
  raccolti da Instagram (@rosariogiavatto), Treatwell e SumUp Bookings.
- Le testimonianze in home page sono parafrasi tematiche ispirate a recensioni
  pubbliche reali, senza citazioni testuali né nomi completi, per rispetto
  della privacy dei clienti.
- Le foto sono stock photo libere da Pexels (nessuna attribuzione richiesta);
  sostituiscile con scatti reali del centro quando disponibili.
- L'indirizzo email non era verificabile pubblicamente ed è stato
  volutamente omesso dal sito: aggiungilo in `src/data/business.ts` e nei
  componenti Footer/Contatti quando disponibile.
