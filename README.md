# ॥ शुभविवाह ॥ Vikram & Priyanka — wedding invitation

A mobile-first interactive invitation built with Vite, React, Tailwind CSS, Framer Motion, GSAP, canvas-confetti and lucide-react.

## Run it

```bash
npm install
npm run dev            # local dev server
npm run build          # production build in dist/ (Netlify, Vercel, GitHub Pages, any static host)
npm run build:single   # one self-contained file in dist-single/index.html
```

## Where things are

| File | What it does |
| --- | --- |
| `src/content/wedding.js` | **All text** (Marathi + English), event times, routes, landmark tips, preset blessings. Edit here first. |
| `src/components/CurtainIntro.jsx` | Olive embossed doors + "Tap to Open" emblem; GSAP timeline parts the doors, then the cream drapes |
| `src/components/Hero.jsx` | Valance, tied-back drapes, invocation, names, illustrated palace garden |
| `src/components/InviteNote.jsx` | Invitation paragraph, key facts, hosts |
| `src/components/ScratchDateCard.jsx` | Canvas heart scratch card (reveals at 65%), confetti, Save the Date + Add to Calendar |
| `src/components/CountdownTimeline.jsx` | Live countdown to 30 Dec 2026, 3:10 PM IST + expandable Haldi / Wedding cards |
| `src/components/VenueExplorer.jsx` | Venue card (copy address, Google Maps) + route switcher with schematic map |
| `src/components/Gallery.jsx` | Swipeable gallery with dots and parallax (`useScroll` + `useTransform`) |
| `src/components/BlessingsCard.jsx` | Preset/own wishes, petal burst, blessings wall, WhatsApp share |
| `src/components/LanguageBar.jsx` | Floating मराठी / Both / English toggle (remembered per device) |
| `src/components/Botanicals.jsx` | All SVG illustrations (leaves, roses, garden, drapes, emblem) |
| `src/lib/calendar.js` | Google Calendar links and `.ics` file generation |

## Adding real photos

Put images in `src/assets/gallery/`, import them in `Gallery.jsx`, and add a `photo` field to a card:

```js
import couple from '../assets/gallery/couple.jpg'
{ id: 'couple', Art: Rings, photo: couple, title: {...}, note: SOON }
```

Cards with a `photo` show the image instead of the illustration.

## Notes

- **Blessings wall** is stored in each guest's own browser (localStorage). To collect wishes centrally, connect the form's `submit` handler to a backend such as Google Forms/Sheets, Firebase or Supabase.
- **Reduced motion**: all ambient motion, confetti and the curtain animation respect `prefers-reduced-motion`.
- Fonts load from Google Fonts: Cormorant Garamond, Pinyon Script, Plus Jakarta Sans, Noto Serif Devanagari, Tiro Devanagari Marathi.
- Route distances and times are approximate. Check them before printing them anywhere official.
