# Ohmychadwm tutorial website

Static tutorial for Ohmychadwm: `index.html` plus 12 lessons. Not published yet; publishing is a separate decision.

## Structure
- Pages are hand-editable static HTML. The sidebar and the Previous/Next pager are repeated in every page, so a new
  lesson means editing the sidebar in all pages.
- `css/site.css`: palettes and accents are CSS variables set by `data-palette` and `data-accent` on `<html>`.
- `js/site.js`: copy buttons, palette/accent (localStorage), QWERTY/AZERTY tabs, mobile menu, lightbox.
- The key tables in `04-keys.html` come from `keybindings-qwerty.txt` and `-azerty.txt` of the ohmychadwm package.
  Panel ids are `panel-qwerty` and `panel-azerty`.
- Images: webp under `assets/`. Keep a PNG or JPG original of each new image in the shared Kirotux images folder.

## Rules
- No emojis, no private strings (internal host names, IPs, home paths, ISO file names, drive links).
- Ohmychadwm and the Tweak Tool are free. Premium and KiroTux are paid; never call them free. One short mention only, in lesson 7.
- External links only to kiroproject.be, github.com/kirodubes, YouTube, Patreon/Ko-fi (footer) and credited upstreams.
- Every `<img>` has `alt`. Image grids show two per row.
- Display name is "Ohmychadwm". Never describe `ohmychadwm-appearance` as current.
- Run `codespell` and a privacy grep before finishing.
