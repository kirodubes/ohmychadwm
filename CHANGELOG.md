# Changelog

## 2026.12.23

### What Changed
- Lesson 2: the volume icon is `pasystray` and comes with the package; volctl and snixembed are no longer mentioned.
- Design polish after an audit with the Hallmark design skill (its layout and word-count advice was not followed: this is a tutorial).
- Home: main screenshot at full width, "See it" moved up, the parts table replaced by a link to lesson 1, which has the same table.
- Images and video cards line up with the text on the left instead of being centred at 80%.
- Video cards: title, player and a YouTube link; the play icon that did nothing is gone.
- "Get Premium on Ko-fi" in the left bar is an outlined button, so "Start the tutorial" is the only filled one on the home page.
- Labels in normal case instead of spaced capitals; boxes have a thin border instead of a thick stripe.
- Shared links show a preview picture.
- Fixed: a dark shadow along the left edge on phones, "13 languages" (it is 14: English plus 13 translations), and the caption of the four-window screenshot.
- Lesson 4: the Mintstick key reads `ctrl + alt + comma`, as in the package's key sheet.

### Technical Details
- The closed sidebar kept its 40px box-shadow on small screens; it now only has one when open.
- `page()` in `common.py` takes `loading="lazy"` off the first image and gives it `fetchpriority="high"`.
- `og:image` is `assets/social.jpg` (1200x630, from `desktop/deck.webp`) with an absolute URL (`SITE_URL` in `common.py`).
- Lesson images and video cards are capped at 60rem.

### Files Modified
- All pages, `css/site.css`, `js/search-index.js`, `assets/social.jpg` (new)
- Generator: `common.py`, `l_home.py`, `l02.py`
- `CLAUDE.md`: the site is live; where Premium is mentioned; pages are edited in the generator
- `README.md`: the pages come from a generator

## 2026.12.21

### What Changed
- First version of the Ohmychadwm tutorial website: a home page, 12 lessons and a videos page.
- YouTube links in lessons 2, 6, 7 and 8, all collected on `videos.html`.
- Four colour palettes, six accent colours and a QWERTY/AZERTY switch for the key reference.
- Images open in a lightbox, with left and right arrow keys to move to the next one.
- Video cards with an embedded YouTube preview (youtube-nocookie.com), centred at 80% width; images also 80%.
- Wallpapers regenerated at 960x540 for sharper thumbnails.
- Accessibility button (bottom right): larger text and high contrast.
- Readability: all palette and accent text colours now meet WCAG AA (4.5:1); paragraphs capped at 72ch; reduced-motion support; skip link.
- SEO: unique titles and descriptions, Open Graph tags, theme colour, favicon. No sitemap or canonical link until the public URL is known.
- New page `premium.html` (Kiro TWM Tweak Tool Premium) with 12 screenshots, and a "Get Premium on Ko-fi" button in the left bar. Lessons 7 and 8 link to it.
- External links open in a new tab. Lesson 2 has a "Before you start" section: Arch and Arch-based only, X11, x86_64, Arch's own RAM and disk figures.
- Search at the top of the left bar. It searches every section of every page from `js/search-index.js`, which the generator writes. Headings now have ids so results link to the section.
- Lesson 11 and the videos page have the video "Edu 096: creating a new theme called meditation under 2 minutes".
- Online at https://kirodubes.github.io/ohmychadwm/ (GitHub Pages, `gh-pages` branch of `kirodubes/ohmychadwm`).
- Sharper images: every screenshot re-made from its full-size original. Menu text was blurred (960x540, heavy compression).

### Technical Details
- Static HTML, one `css/site.css`, one `js/site.js`. No build step, relative paths only.
- Images converted to webp; 45 theme screenshots minus one (celestial has none), 26 wallpaper thumbnails, menu and Tweak Tool screens.
- The page content area has 10% blank space on each side.
- Install route uses the signed repository setup (pacman-key) as on kiroproject.be.
- Image re-encode (ImageMagick, webp method 6): menu 1280x720 q90 from the Kiro-HQ JPGs, except `menu-en-1-main`
  and `menu-de-5-setup`, 1920x1080 from kiro-website's `-full` versions (no 1920 original exists for the rest); desktop and premium
  1920x1080 q90 from the 1920 originals (desktop shots matched to their source by image comparison); theme
  previews (1024x768) and Tweak Tool screens (1068x840) lossless from PNG; wallpapers 960x540 q85 from the
  5120x2880 originals. Assets grow from 3.1 MB to 5.5 MB.

### Files Modified
- `index.html`, `01-what-is-it.html` to `12-faq.html`, `videos.html`
- `css/site.css`, `js/site.js`
- `assets/` (desktop, themes, menu, tweak-tool, wallpapers)
- `README.md`, `CHANGELOG.md`, `CLAUDE.md` (deploy section), `.gitignore`
- `kirodubes/ohmychadwm` branch `gh-pages` (published copy, with `.nojekyll`)
