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
| `src/components/Gallery.jsx` | Album carousel (Engagement, Pre-wedding, Kelvan, Wedding day) with dots and parallax |
| `src/components/AlbumViewer.jsx` | Full-screen viewer for an album's photos and videos: swipe, arrows, keyboard, Esc to close |
| `src/components/BlessingsCard.jsx` | Preset/own wishes, petal burst, blessings wall, WhatsApp share |
| `src/components/LanguageBar.jsx` | Floating मराठी / Both / English toggle (remembered per device) |
| `src/components/MusicButton.jsx` | Floating play / pause button for the background music (top-right) |
| `src/lib/music.jsx` | Music player: starts on the curtain tap, switches song with the language, fades, pauses in hidden tabs |
| `src/components/Botanicals.jsx` | All SVG illustrations (leaves, roses, garden, drapes, emblem) |
| `src/lib/calendar.js` | Google Calendar links and `.ics` file generation |

## Adding photos and videos to an album

The gallery has four albums, listed in `ALBUMS` in `src/components/Gallery.jsx`:

- साक्षगंध (Engagement), which has 5 photos
- प्री-वेडिंग (Pre-wedding), which has 7 photos
- केळवण (Kelvan), which has 1 video
- विवाह सोहळा (Wedding day), coming soon

To fill an album, put the files in `src/assets/gallery/`, import them in `Gallery.jsx`, and list them in that album's `items`. A photo needs `src` and `alt`. A video also needs `type: 'video'` and a `poster`, which is a still frame shown on the cover and before the video plays:

```js
import wed1 from '../assets/gallery/wedding-1.jpg'
import wedVideo from '../assets/gallery/wedding.mp4'
import wedPoster from '../assets/gallery/wedding-poster.jpg'
{ id: 'wedding', title: {...}, items: [
  { src: wed1, alt: 'Vikram and Priyanka at the mandap' },
  { type: 'video', src: wedVideo, poster: wedPoster, alt: 'Wedding highlights' },
] }
```

An album with items uses its first item as the cover, shows how many photos and videos it has, and opens in the full-screen viewer. An album without items shows its illustration and a "coming soon" note. The cover is cropped to the card; if the people sit near the top or bottom of the frame, set `focus` on that item (for example `focus: '50% 92%'`).

- **Photos:** keep them around 1600px on the long side (about 150–350 KB).
- **Videos:** use MP4 with H.264 video and AAC audio, which plays in every browser. iPhones often record HEVC, which many Android phones and Windows PCs can't play. A video starts by itself when its album opens, and the background music pauses while it plays and comes back afterwards.
- **Location data:** phone photos and videos can carry the GPS location where they were taken. Strip it before adding them; the current files have none.

`npm run build:single` puts every photo and video inside the one HTML file, so with the Kelvan video it's about 12 MB. Use `npm run build` for the real site.

## Background music

- The music plays automatically on every visit, starting as the curtains part and the page appears. Browsers block sound that a tap didn't start, so the curtain tap starts the song muted and it is unmuted at the reveal. If a browser still blocks it, the guest's next tap anywhere on the page starts it.
- The top-right button pauses and plays the music. Pausing lasts until the page is reloaded. Music also pauses while the tab is hidden, and while a gallery video plays.
- मराठी and Both play "Vatevari Mogra" from `public/audio/marathi.mp3`, a 35-second clip taken from the song video that loops. English plays "Ordinary" by Alex Warren from `public/audio/english.mp3`, which also loops. If a song file is missing, that language plays the other song instead.
- Both files are prepared for the web. They're loudness-matched to about −14 LUFS, so neither song is louder when guests switch language; this also holds on iPhones, which ignore the site's volume setting. Silence is trimmed from the start and end, and the English song is re-encoded from 7.5 MB to 3.3 MB. The unprocessed original is kept in `audio-originals/`, which is never published or committed.
- To change the files, the song titles or the volume, edit `MUSIC` in `src/content/wedding.js`. If you replace a song, match its loudness to the other one, or adjust its `volume`.
- `npm run build:single` does not put the songs inside the HTML file. Keep the `audio/` folder next to `index.html`.

## Notes

- **Blessings wall** is stored in each guest's own browser (localStorage). To collect wishes centrally, connect the form's `submit` handler to a backend such as Google Forms/Sheets, Firebase or Supabase.
- **Reduced motion**: all ambient motion, confetti and the curtain animation respect `prefers-reduced-motion`.
- Fonts load from Google Fonts: Cormorant Garamond, Pinyon Script, Plus Jakarta Sans, Noto Serif Devanagari, Tiro Devanagari Marathi.
- Route distances and times are approximate. Check them before printing them anywhere official.
