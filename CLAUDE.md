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

## Deploy (GitHub Pages, live since 2026-12-21)

Live at https://kirodubes.github.io/ohmychadwm/, served from the **`gh-pages` branch** of `kirodubes/ohmychadwm`
(orphan branch, root folder). `main` is the package source and never holds the site. This folder is the source;
`gh-pages` only holds the published copy. To publish a change:

1. Privacy grep + `codespell` (rule above).
2. `cd ~/KIRO/ohmychadwm && git fetch origin && git worktree add <scratch>/omc-pages gh-pages`
3. `rsync -a --delete --exclude=.git --exclude=.claude --exclude=.ruff_cache ~/KIRO-SPECIAL/ohmychadwm-website/ <scratch>/omc-pages/`
   then `touch .nojekyll` there (rsync `--delete` removes it).
4. In the worktree: stage the changed files by name, commit, `git push` (never force).
5. `git worktree remove <scratch>/omc-pages`; wait for `gh api repos/kirodubes/ohmychadwm/pages/builds/latest --jq .status`
   to say `built`, then check the changed page with curl.
