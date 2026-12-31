# Our 2026 Recap — Gayathri & Derik

A personal, mobile-first interactive anniversary & New Year 2027 recap website built with pure **HTML5, CSS3, and Vanilla JavaScript** — zero payment features, zero locked screens, and ready for any free static host (GitHub Pages, Netlify, Vercel, or Cloudflare Pages).

## Screen Flow
1. **Vinyl Record Intro** — *our 2026 recap* with spinning vinyl, tonearm, and `Derik & Gayathri` label.
2. **Pick a Surprise** — Interactive hub with 3 glowing surprise icons:
   - **1 The Memories** — Staggered Polaroid collage with tap-to-zoom lightbox.
   - **2 Our Song** — Music card with peeking spinning vinyl, album art, play/pause, and heart like button.
   - **3 A Message for You** — Cream envelope with italic `D` monogram & embossed rose wax seal opening into a typewriter love letter.
3. **Moments I Never Want to Forget** — Retro red digital camera viewer with working D-pad, `OK`, `W/T` zoom toggle, and `MENU` restart.
4. **You Opened Every Gift** — Pixel-art heart filling bottom-to-top with love.
5. **I Made a Wish** — Glowing pixel-art heart (press-and-hold or tap to open).
6. **Here's to 2027** — Three cute peeking bow-character wish cards, closing note, and `Derik ♥ Gayathri` replay signature.

## Adding Your Real Assets

```text
assets/
├── photos/
│   ├── photo-1.jpg        # Polaroid 01 ("First photo of us together")
│   ├── photo-2.jpg        # Polaroid 02 ("Us!!")
│   ├── photo-3.jpg        # Polaroid 03 ("Maroon dress uhh")
│   ├── camera-1.jpg       # Optional camera roll frame 1 (falls back to photo-1.jpg)
│   ├── camera-2.jpg       # Optional camera roll frame 2 (falls back to photo-2.jpg)
│   ├── camera-3.jpg       # Optional camera roll frame 3 (falls back to photo-3.jpg)
│   └── song-cover.jpg     # Optional album cover art for Screen 4
├── letters/
│   └── letter.txt         # Automatically loaded when hosted on HTTP(S)
├── music/
│   ├── bg-music.mp3       # Background track (bottom circular play/pause button)
│   └── our-song.mp3       # Special song played in Screen 4
└── illustrations/         # Optional custom replacements (defaults are inline SVG/CSS)
```

### Live Browser Preview (Before Copying Files)
On desktop, click the subtle **Customize** button in the bottom-right corner outside the phone frame to test-preview your photos, letter `.txt`, and MP3 tracks directly in the browser without editing code.

### Editing Names, Captions, Song, or Wishes
Open [`script.js`](script.js) and edit the `CONFIG` object at the top:
- `fromName`, `toName`, `monogram`, `recapYear`, `nextYear`
- `photos` (paths & handwritten captions)
- `cameraPhotos` (paths & captions)
- `song` (title, artist, `audioSrc`, or optional `youtubeId`)
- `letter.body` (fallback letter text for `file://` viewing)
- `wishes` & `finaleNote`

## Audio Note
Audio **never autoplays** before user interaction. Use the bottom circular button to play/pause `bg-music.mp3`, and Screen 4's play button for `our-song.mp3`. Background music pauses automatically while our special song plays and resumes when you return.

## Free Hosting
Upload the entire `OurLoveStory/` folder to **GitHub Pages**, **Netlify Drop**, **Vercel**, or **Cloudflare Pages** — no build step or backend required.
