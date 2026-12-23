# Ohmychadwm tutorial website

A static tutorial for Ohmychadwm, a keyboard-driven X11 desktop built on chadwm. A home page and 12 lessons.
Plain HTML, one stylesheet, one optional script, no framework. The pages are written by a Python generator that is kept
outside this folder, so don't edit the `.html` files by hand.

## View it

Open `index.html` in a browser. Everything uses relative paths, so it also works from a folder or any static host.

## Lessons

1. What is it?
2. Install
3. First login
4. The keys (QWERTY and AZERTY)
5. Windows and tags
6. Menu and launcher
7. Themes (all 45)
8. The Tweak Tool
9. Wallpapers
10. Make it yours
11. Your own theme
12. FAQ

Plus `videos.html`: every video, by lesson.

## Features

- Four colour palettes (Dracula, Nord, Midnight, Light, plus Auto) and six accent colours, saved in the browser.
- Click an image to enlarge it, then use the left and right arrow keys to browse. Esc closes.
- Copy buttons on every code block.
- The site is readable without JavaScript.

## Layout

```
index.html, 01-*.html ... 12-*.html
css/site.css
js/site.js
assets/{desktop,themes,menu,tweak-tool,wallpapers}/   webp images
```

Free software and free content: Ohmychadwm and the Tweak Tool. Questions go to the comments on YouTube or Patreon.
