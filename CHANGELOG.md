# Changelog

## 2027.01.02

### What Changed

- **Shortcuts reach your window while a notification is on the screen.** Before, Super+Q closed the notification instead of your window,
  Super+F did nothing, and the bar showed "xfce4-notifyd" as the title.
- **Notifications stay clear of the bar.** They could cover the clock and the tray icons.

### Technical Details

- `xfce4-notifyd` does not set `override_redirect`, so `manage()` made its popup the selected client. `isnotification()` checks for
  `_NET_WM_WINDOW_TYPE_NOTIFICATION`; `maprequest()` now only maps and raises such a window, and `scan()` skips it after Super+Shift+R.
- `configurerequest()` shifts a popup by the height of the bar, at the top or the bottom. A shift and not a limit: `xfce4-notifyd` counts from
  the edge of the screen, and a stack of popups keeps its spacing this way.
- Tested in QEMU, old and new version next to each other: Super+Q, Super+F, typing, click to close, three popups, top and bottom right, a
  restart with a popup open.
- Who rebuilds from an older copy in `~/.config/ohmychadwm` (a theme switch does) builds that older `dwm.c`.

### Files Modified

- `etc/skel/.config/ohmychadwm/chadwm/dwm.c`, `CHANGELOG.md`

## 2027.01.01

### What Changed

- **Logging out leaves nothing behind.** After every log out a small helper program kept running, and the system kept the old login open as "closing". It was harmless, but one more stayed after each log out.

### Technical Details

- `shutdown_ohmychadwm.sh` runs `pkill ohmychadwm`, which matches the start of a name and so also stopped `ohmychadwm-resume-redraw`, before that
  could stop its own `gdbus monitor`. The helper now has a trap that takes `gdbus` and its fifo along.
- Repaired in the helper and not in the script, because the script is the user's own copy and an update does not change it.
- Tested on picard: 2 of 2 log outs left a `gdbus` before, none after. The reaction to waking up still works (test with stub programs).

### Files Modified

- `usr/bin/ohmychadwm-resume-redraw`, `CHANGELOG.md`

## 2026.12.30

### What Changed

- **Laptops: show the battery in the bar from the menu** (Appearance › Bar › Status modules › Battery). It switches on the percentage and the charging
  state together and fills in the name of this laptop's battery. On a PC the row is not there.
- **The desktop comes back after sleep on NVIDIA with picom.** Whoever chose picom instead of the default fastcompmgr got black screens after
  waking the PC. Now the picture returns by itself. It comes with a normal update: your own `run.sh` does not have to change.

### Technical Details

- `_laptop_battery` finds the first supply of type `Battery` whose scope is not `Device`. The label was already translated in all 13 languages.
- The menu crawl runs on a simulated laptop (`OHMYCHADWM_POWER_SUPPLY`), with a wireless mouse battery it must skip, and a scenario checks both lines.
- Tested in a VM with and without a simulated battery.
- The wake fix is tested on riker (RTX 2060, driver 620, three screens): picom was black after a wake without it and fine with it; fastcompmgr and
  logging out still work.
- `ohmychadwm-resume-redraw` waits for logind's wake signal and runs `glxinfo -B` once, only while picom runs; it ends with the X session. Same cure
  as `kiro-xfce-resume-redraw`. `exec-ohmychadwm` starts it, because `run.sh` is the user's own copy. New dependency: `mesa-utils` (glxinfo).

### Files Modified

- `menu/ohmychadwm-menu.sh`, `tests/menu_crawl.py`, `usr/bin/exec-ohmychadwm`, `usr/bin/ohmychadwm-resume-redraw` (new), `CHANGELOG.md`

## 2026.12.29

### What Changed

- **Laptops get a battery icon in the tray.** The power manager was already running, but its icon was hidden. A PC without a battery stays as it
  was, also with a wireless mouse or keyboard that reports a battery. Switch the icon off and it stays off.
- **Battery lines for the bar**, ready to uncomment in the slstatus configuration: the percentage and the charging state.

### Technical Details

- `run.sh` looks for a power supply of type `Battery` whose scope is not `Device`, and sets `show-tray-icon` before the power manager starts. It does
  this once, with a marker in `~/.local/state/ohmychadwm/`: Kiro's XFCE settings ship the icon as off, so "only when never set" would do nothing.
- Existing users keep their own configuration; new users get it.
- Tested in a VM with a simulated battery (`test_power`): icon on a laptop, none on a PC, stays off once switched off. Full `tests/check.sh` clean.

### Files Modified

- `scripts/run.sh`, `slstatus/config.def.h`, `CHANGELOG.md`

## 2026.12.28

### What Changed

- **Auto-lock works** (Trigger › Toggle): it said "Enabled (10 min)" but the screen never locked. It now installs what it needs, locks after 10 minutes
  and comes back at the next login.
- **The shell you choose for Alacritty is saved** (Setup › Defaults › Shell); it said so before, but nothing changed.
- **"Audio (PulseAudio)" is gone** from Update › Hardware: Kiro uses PipeWire, and starting PulseAudio next to it can cut the sound off.

### Technical Details

- `xautolock` got `-locker betterlockscreen -l dim` as loose words; the command is quoted now. The menu shows the real state (`pgrep`), not the marker file;
  `run.sh` starts it at login while the marker is there.
- The shell goes in a `[terminal.shell]` block, added when `alacritty.toml` has none.
- Tested in a VM: locks by itself, unlocks, does not lock again; menu crawl clean.

### Files Modified

- `menu/ohmychadwm-menu.sh`, `scripts/run.sh`

## 2026.12.26

### Super + Ctrl + Shift + V: Virtual Machine Tweak Tool

- **What Changed:** Super + Ctrl + Shift + V opens the Virtual Machine Tweak Tool (Erik), next to G for the Gaming Tweak Tool, the same key on every Kiro
  desktop. With Virtual Machine Tweak Tool Premium installed it opens Premium.
- **Technical Details:** the key was free here. New users get it; existing users keep their own configuration.
- **Files Modified:** `keybindings-azerty.txt`, `keybindings-qwerty.txt`, `keybindings.txt`, `sxhkdrc`, `CHANGELOG.md`

## 2026.12.23

### What Changed
- **The volume icon in the tray is now pasystray; volctl and snixembed are gone.** volctl 1.x could only show its icon
  through snixembed, and snixembed crashed after some hours, which took the icon away until the next login.
  Scroll on the icon changes the volume, a right click opens the menu. An existing home folder keeps its old start
  lines: refresh the config with `skell` to get the new icon.
- **The volume icon is readable on a light bar.** It was always white, so it nearly disappeared with a light theme. It is
  dark on a light bar now and still white on a dark one.
  If ohmychadwm was built from your own config folder (any look or setting in the TWM tool does that), run `skell` and apply
  the look again to get this.

### Technical Details
- The start block waits up to 10 s until PipeWire's default sink is in the sink list. pasystray never repaints its
  icon when it only learns the default sink later, so starting too early left its blue "not connected" logo.
- `run pasystray -S` keeps its own line, so the Startup apps page of the TWM tool Premium can switch it on and off.
- kiro-system-files hides the XDG autostart entry pasystray ships (second icon in XFCE, early start in leftwm).
- The package now depends on `pasystray` and `libpulse` (`pactl`).
- `_NET_SYSTEM_TRAY_COLORS` is dark (`#222222`) when the tray background's luminance is above 55 %, else white. It follows `SchemeNorm`, the background of the tray.
  A pasystray that keeps running while the theme changes repaints at the next volume change.

### Files Modified
- `etc/skel/.config/ohmychadwm/scripts/run.sh`
- `etc/skel/.config/ohmychadwm/scripts/install-ohmychadwm-on-arch.sh`
- `etc/skel/.config/ohmychadwm/chadwm/dwm.c`
- `etc/skel/.config/ohmychadwm/README.md`
- `README.md`

## 2026.12.22

### What Changed
- **Setup › Defaults keeps every choice.** After choosing a default terminal, a default editor or browser chosen later was announced
  as set but not saved, so the menu kept using the old one.
- **A default browser now changes Super+Shift+B, the browser key.** The menu said "Super+W updated", but Super+W closes a window and
  no key was changed. The message is updated in all 13 languages.
- **Ctrl+Alt+comma opens Mintstick again.** The key file said `,`, which sxhkd does not know as a key name; it is called `comma`.

### Technical Details
- `sed -i … || echo …` never reached the `echo` once `menu.conf` existed, because sed also succeeds without a match. The new
  `_save_default` replaces the line or adds it. `tests/menu_crawl.py` has a scenario that sets all three in one home.

### Files Modified
- `etc/skel/.config/ohmychadwm/menu/ohmychadwm-menu.sh`, `tests/menu_crawl.py`, `po/`,
  `etc/skel/.config/ohmychadwm/menu/locale/`, `CHANGELOG.md`
- `etc/skel/.config/ohmychadwm/sxhkd/sxhkdrc`, `etc/skel/.config/ohmychadwm/keybindings*.txt`

## 2026.12.21

### What Changed
- **Tutorial website online:** https://kirodubes.github.io/ohmychadwm/index.html, linked from CLAUDE.md.

### Technical Details
- GitHub Pages serves the orphan `gh-pages` branch; `main` (the package source) holds no site files.

### Files Modified
- `CLAUDE.md`, `CHANGELOG.md`

## 2026.12.20

### What Changed
- **Super+Ctrl+Shift+G opens the Gaming Tweak Tool.** The key runs `gaming-tweak-tool`; when the paid Premium is installed the same command opens Premium. It sits next to Super+Ctrl+S (kiro-keybindings) and is listed in the keybindings cheatsheet.

### Technical Details
- Same form as the `kiro-keybindings` block: an sxhkd entry `super + ctrl + shift + g` right after `super + ctrl + s`. Cheatsheet line: `super + ctrl + shift + g  gaming-tweak-tool (Steam, GameMode, game tweaks)`.

### Files Modified
- `etc/skel/.config/ohmychadwm/keybindings-azerty.txt`, `etc/skel/.config/ohmychadwm/keybindings-qwerty.txt`, `etc/skel/.config/ohmychadwm/keybindings.txt`, `etc/skel/.config/ohmychadwm/sxhkd/sxhkdrc`

## 2026.12.18

### What Changed
- **Screens no longer blink with picom on Intel graphics.** picom ran with vsync off. On Intel graphics (i915) the
  display driver rejects the vsync-off ("async") page flips it then asks for, X retries them several times a second,
  and a DisplayPort screen goes off and on rapidly. picom now uses vsync, as `picom-cachyos.conf` already did; the cost
  is at most one frame of delay, and tearing is gone too. fastcompmgr was not affected.

### Technical Details
- Symptom in `/var/log/Xorg.0.log`: `Present-flip: queue async flip during flip on CRTC 0 failed: Invalid argument`,
  followed by a flood of `(WW) modeset(0): flip queue retry`. The kernel log was clean and link-status was Good, so it
  looked like a cable or monitor fault.
- `vsync = false` → `vsync = true` in picom.conf, picom-edu-dwm.conf, picom-edu-nodwm.conf and picom-original.conf.
- Existing users keep their own `~/.config/ohmychadwm/picom/` copy until they update it from skel.

### Files Modified
- `etc/skel/.config/ohmychadwm/picom/picom.conf`
- `etc/skel/.config/ohmychadwm/picom/picom-edu-dwm.conf`
- `etc/skel/.config/ohmychadwm/picom/picom-edu-nodwm.conf`
- `etc/skel/.config/ohmychadwm/picom/picom-original.conf`

## 2026.12.08

### What Changed
- **Config folder created at login** when it is missing (a desktop installed after the user was made never got it from skel), through kiro-seed-config from kiro-system-files. The inline fallback stays for systems without it.
- The QWERTY build also listens to the Belgian AZERTY keys (tags, gaps, view-all, next monitor).
- Brightness keys use brightnessctl, limited to the backlight.
- Session shown as "Kiro Ohmychadwm"; the selected app-menu entry has a colour again.

### Technical Details
- Tested first on a separate development build on picard and riker (logins as new and existing users, break test, ATT install test 2026-12-08), then its tested files copied in.

### Files Modified
- `etc/skel/.config/ohmychadwm/README.md`
- `etc/skel/.config/ohmychadwm/chadwm/config.def.h`
- `etc/skel/.config/ohmychadwm/chadwm/config.def.h.default`
- `etc/skel/.config/ohmychadwm/rofi/colors.rasi`
- `usr/bin/exec-ohmychadwm`
- `usr/share/xsessions/ohmychadwm.desktop`

## 2026.12.06

### What Changed
- **The brightness keys work again.** chadwm ran `/usr/bin/light`, which no package installed: its GitHub repo is
  gone and it only exists as an AUR package (chaotic-aur), so the keys did nothing. They now run `brightnessctl`
  (official `extra` repo, maintained upstream), which is a new dependency. The sxhkd brightness bindings moved from
  `xbacklight` to `brightnessctl` too.
- **Middle-clicking the status text opens a terminal again, and so does rofi's run-in-terminal.** Both called `st`,
  which no package installs, so nothing happened. They now open `alacritty`, the terminal ohmychadwm already depends
  on and the one Super+Return opens.

### Technical Details
- `light_up`/`light_down` in config.def.h and config.def.h.default: `brightnessctl -c backlight set 5%+` / `5%-`. sxhkdrc: the same with `10%`.
- `-c backlight` is needed: without it brightnessctl falls back to any LED when there is no backlight. On riker
  (desktop) it picked `input18::numlock`; with the class set it stops with "Failed to read any devices".
- brightnessctl changes the backlight through systemd-logind, so no setuid or udev rule is needed.
- Existing users keep their own `~/.config` copy with `light` until they update it from skel.
- `ClkStatusText` + `Button2` in config.def.h and config.def.h.default: `SHCMD("alacritty")`. rofi `config.rasi`: `terminal: "alacritty";`. The commented-out `SHCMD("st")` Super+Return line is left as is.

### Files Modified
- `etc/skel/.config/ohmychadwm/chadwm/config.def.h`
- `etc/skel/.config/ohmychadwm/chadwm/config.def.h.default`
- `etc/skel/.config/ohmychadwm/sxhkd/sxhkdrc`
- `etc/skel/.config/ohmychadwm/rofi/config.rasi`

## 2026.12.03

### What Changed
- **Password prompts work on a plain Arch install.** `polkit-gnome` is now a dependency instead of optional. Without
  it, nothing on a plain Arch install could ask for the password, so every change in the tweak tool that needs root
  (installing the rebuilt bar, the system and login-screen cursor) failed. Found on a VM installed with archinstall.
- **README: install `ohmychadwm`, not `ohmychadwm-git`.** That package name no longer exists, so the README's install
  command failed on plain Arch.
- **README says it near the top: made for plain Arch too.** A short block right under the Kiro download link gives the three
  steps (Nemesis repository, `pacman -S ohmychadwm`, log in) and points to the tweak tool's **Install what's missing…**.
  The tweak tool joins the components table.
- **README "Requirements" rewritten.** The old hand list had package names that don't exist (`notify-send`,
  `nm-applet`), a `yay` for a font that is in extra and already a dependency, and picom. Now: the package pulls in what
  it needs; one `pacman -S` line for the optional tray apps that are in extra; blueberry, volctl (+ snixembed) and
  fastcompmgr-git named as AUR packages.

### Technical Details
- `run.sh` already starts `/usr/lib/polkit-gnome/polkit-gnome-authentication-agent-1`; on the Kiro ISO the package
  comes in through the ISO package list, so the missing dependency only showed outside Kiro. pkexec said "Error
  creating textual authentication agent".
- The dependency lives in KIRO-PKG-BUILD-APPS `ohmychadwm/PKGBUILD` (moved from optdepends to depends).

### Files Modified
- `README.md` (package name, plain Arch block, components table, Requirements), `CLAUDE.md` (package name)
- KIRO-PKG-BUILD-APPS: `ohmychadwm/PKGBUILD`

## 2026.11.27

### What Changed
- **Meditation theme: workspace numbers are readable again.** Empty workspaces were dark grey on the near-black bar
  (contrast 1.4:1) and hard to see; the darker red tags for workspaces with windows were barely better (1.6:1).
  Empty tags are now a mid grey, the dark reds are lighter versions of the same red.
- **Eleven more themes get readable workspace icons:** clonewar, doors, drwho, lookinto, starwars, gruvchad,
  tokyonight, onedark, neptune, goodnight and pluto. Each was checked live on a test box (riker) and picked one by
  one; summit, nord, nord-polarnight, everforest and prime were looked at and kept as they are.

### Technical Details
- `SchemeTagfg` `#2f302e` → `#5c5d5a` (~2.7:1 on `#161412`); `SchemeTag1–5fg` lightened in HSL, hue kept, to at least
  3.0:1. Tags 6–10 already passed and are unchanged. The generator's `DIM_FG` floor (1.2) is unchanged.
- The eleven: `SchemeTagfg` (empty workspace) lightened in HSL, hue kept, to 2.6:1 against its own `SchemeTagbg`;
  any `SchemeTag1–10fg` below 3.0:1 lightened to 3.0:1. Colours already above those floors are untouched, so
  starwars, gruvchad, tokyonight, onedark, neptune and pluto only change the empty-tag colour. doors' ten tag colours
  now sit at two near-identical purples (its old gradient was all below 3:1).
- Existing users keep their own copy of the theme (skel is copied once).

### Files Modified
- `etc/skel/.config/ohmychadwm/chadwm/themes/meditation.h`
- `etc/skel/.config/ohmychadwm/chadwm/themes/{clonewar,doors,drwho,lookinto,starwars,gruvchad,tokyonight,onedark,neptune,goodnight,pluto}.h`

## 2026.11.23

### What Changed
- **The installer starts by itself on the live ISO.** An ohmychadwm-only Kiro ISO had no XFCE to launch Calamares, so
  the live session showed nothing to install with. `run.sh` now starts it, the same way the Wayland editions do.
- **The Ohmychadwm Tweak Tool opens at the first login on its Displays page**, so a new user, or the live session
  in QEMU/VirtualBox, can set the screen resolution. On the live ISO it opens next to the installer.

### Technical Details
- `run.sh`: `sh -c '[ -d /run/archiso/bootmnt ] && calamares_polkit -d -style kvantum' &`. The bootmnt folder exists only
  in the live session, so on an installed system the line does nothing. It runs after the polkit agent, because
  `calamares_polkit` asks for the password through pkexec.
- `run.sh`: `ohmychadwm-tweak-tool --first-login &`. The tool itself decides whether this is the first login
  (prefs.json mark), so the line can run at every login.
- Existing users keep their own `run.sh` (skel is copied once): only new users and fresh installs get both lines.
- `tests/check.sh --quick` (what `up.sh` runs when nothing under `chadwm/` changed) now also skips step 5, the
  menu crawl, so a quick push no longer prints its long output. Run `bash tests/check.sh` without `--quick` after a
  menu change.

### Files Modified
- `etc/skel/.config/ohmychadwm/scripts/run.sh`
- `tests/check.sh`, `up.sh`, `CLAUDE.md`

## 2026.11.21

### What Changed
- **No window rules by default.** The three rules a new user got (Gimp, Firefox on workspace 9, mintstick) did
  nothing: Gimp and mintstick set no screen, workspace or floating, and today's Firefox window has the class
  `firefox`, which the case-sensitive rule `"Firefox"` never matched. New installs start with an empty list; the
  App placement page of the Ohmychadwm Tweak Tool adds rules (screen, workspace, floating, start at login, go to it).

### Technical Details
- C forbids an empty `rules[]`, so the table keeps one placeholder rule, class `ohmychadwm-no-rules`, which no window
  has. It is the same line the Tweak Tool writes when its last rule is removed; the tool hides it and drops it when
  the first rule is saved. Existing users keep their own `config.def.h` (skel is copied once).

### Files Modified
- `etc/skel/.config/ohmychadwm/chadwm/config.def.h`
- `etc/skel/.config/ohmychadwm/chadwm/config.def.h.default`

## 2026.11.20

### What Changed
- **The volume icon is back in the tray.** volctl 1.x (the GTK4 rewrite) only offers a StatusNotifierItem icon, which
  the XEmbed systray of chadwm cannot show, so volctl ran without any visible icon. The session now starts
  `snixembed`, which turns StatusNotifierItem icons into XEmbed tray icons.
- **The volume icon is white, like the other tray icons.** It was drawn black on the dark bar.
- **New default wallpaper, the same one XFCE shows on Kiro**: the Kiro Atelier palette-knife painting replaces the
  swirl with the K logo on a fresh login.
- **Super+Shift+R shows a rebuild straight away.** The first time a rebuilt Ohmychadwm is installed (by Ohmychadwm
  Tweak Tool's Look or Themes page, or `rebuild`), a restart still ran the packaged one until the next login.

### Technical Details
- `wallpapers/kiro-swirl.png`: contents replaced by kiro-system-files' `kiro-wallpaper.jpg` (3840x2160, as PNG). The
  filename stays, so `run.sh`'s first-login fallback and ohmychadwm-tweak-tool's default need no change. Users who
  already have `~/.fehbg` or an old `~/.config/ohmychadwm` keep their wallpaper.
- `scripts/run.sh`: `snixembed --fork` runs before `volctl`, only when it is installed and not already running.
  `--fork` returns once it owns the watcher name, so volctl finds it when it starts.
- `snixembed` (extra) added to the optional packages in `install-ohmychadwm-on-arch.sh` and both READMEs; the
  package PKGBUILD lists it as an optional dependency.
- Existing users keep their old `~/.config` copy until kiro-skell or a manual copy updates it.
- `chadwm/dwm.c`: the tray window now sets `_NET_SYSTEM_TRAY_COLORS` (fg white plus GTK's error/warning/success
  defaults). volctl sends `audio-volume-high-symbolic`; snixembed shows it through a GTK3 status icon, which
  recolours symbolic icons from that property and uses black when it is missing. Tested live by setting the
  property with xprop on the running tray: the speaker turned white once the icon redrew.
- `chadwm/dwm.c`: `_NET_SYSTEM_TRAY_ORIENTATION` was set to the id of the `_HORZ` atom (530) instead of the spec
  value 0, so GTK tray icons read the tray as vertical. It is now 0.
- `scripts/run.sh`: `hash -r` before each relaunch in the session loop. bash remembered `/usr/bin/ohmychadwm` from
  login, so a binary that appeared in `/usr/local/bin` later (earlier in PATH) was skipped on every restart. Found by
  the tweak tool's live test on the v26.11.20 VM. Existing users keep their own run.sh until kiro-skell; for them it
  only matters in the session where `/usr/local/bin/ohmychadwm` first appears.
  Tested on the v26.11.20 VM: this run.sh, a fresh login starting `/usr/bin/ohmychadwm`, then a Themes click
  installing `/usr/local/bin/ohmychadwm` for the first time: the first Super+Shift+R already ran the new build.

### Files Modified
- `etc/skel/.config/ohmychadwm/scripts/run.sh`
- `etc/skel/.config/ohmychadwm/chadwm/dwm.c`
- `etc/skel/.config/ohmychadwm/wallpapers/kiro-swirl.png`
- `etc/skel/.config/ohmychadwm/scripts/install-ohmychadwm-on-arch.sh`
- `etc/skel/.config/ohmychadwm/README.md`
- `README.md`
- `CHANGELOG.md`

## 2026.11.06

### What Changed
- **The rofi launcher follows the icon theme you pick.** Its config named "Paper Mono", an icon theme that is not
  installed, so rofi fell back to another theme whatever the Ohmychadwm Tweak Tool set.

### Technical Details
- `rofi/config.rasi`: the `icon-theme` line is commented out; without it rofi uses the GTK icon theme.
  `launcher*.rasi` already had an empty `icon-theme`.
- Existing users keep their old `~/.config` copy until kiro-skell or a manual copy updates it.

### Files Modified
- `etc/skel/.config/ohmychadwm/rofi/config.rasi`
- `CHANGELOG.md`

## 2026.11.03

### What Changed
- `ohmychadwm-keyboard-layout`'s notification ("Keyboard layout switched to … Press Super+Shift+R to apply.")
  is translated in all 13 languages.

### Technical Details
- The script joins the menu's gettext domain `ohmychadwm-menu` (`TEXTDOMAINDIR` = `~/.config/ohmychadwm/menu/locale`)
  like the picom/fastcompmgr toggles; `po/make-mo.sh` extracts from it too. Whole sentence via `eval_gettext`;
  the "Press Super+Shift+R" half follows the existing keybinding-set message. Review pass: Hungarian and French
  wording adjusted.

### Files Modified
- etc/skel/.bin/ohmychadwm-keyboard-layout, po/make-mo.sh, po/*.po, menu/locale/*/LC_MESSAGES/ohmychadwm-menu.mo

## 2026.11.02

### Compositor notifications in your language

**What Changed.** When you switch picom or fastcompmgr on or off, the notifications ("Stopping picom…", "Starting compositor…", …) and the picom config prompt in rofi are now shown in your system language, in all 13 languages of the menu. English stays the fallback. Checked in Italian, Japanese and English.

**Technical Details.** `picom-toggle.sh` and `fastcompmgr-toggle.sh` use the menu's own catalog (domain `ohmychadwm-menu`, `TEXTDOMAINDIR` = `menu/locale` next to the script), with the same `_t` / `_tf` setup as the menu. `po/make-mo.sh` extracts from both scripts too, so they share the `.po` files and `.mo` files. "Starting picom with: $chosen" goes through `_tf` (`eval_gettext`), so translators can move the file name. The English now uses the single "…" like the rest of the catalog. The 6 strings were drafted in 13 languages, then reviewed in a separate pass with back-translations: no errors. French uses a non-breaking space before the colon, like the rest of `fr.po`. Every catalog: 281 of 281 translated, and `msgfmt --check` keeps `$chosen`. Tested with stubs for `notify-send`, `rofi`, `pgrep` and `killall`.

**Files Modified.** `etc/skel/.config/ohmychadwm/scripts/picom-toggle.sh`, `scripts/fastcompmgr-toggle.sh`, `po/make-mo.sh`, `po/ohmychadwm-menu.pot`, the 13 `po/<lang>.po` and `menu/locale/<lang>/LC_MESSAGES/ohmychadwm-menu.mo`, `CLAUDE.md`

### Even gaps in the status text

**What Changed.** The gap between two status items (for example CPU and the clock) was twice as wide as the gap between the time and the date. Every gap is now the same: `0%  13:56  02 11 26`. Checked on the Kiro VM with mars.

**Technical Details.** Every slstatus module padded itself with two spaces on each side (`"  %s  "`), so neighbouring modules ended up four spaces apart, while the datetime format has two (`%H:%M  %d`). Modules now pad with one space each side (`" %s "`, `" %s%% "`, datetime `" %s"`), commented modules included, so modules you switch on later follow the same rule. The menu's module switch finds lines by module name (`\{\s*name,`), not by the format string, so it keeps working. `check.sh` step 3 builds slstatus with every module on.

**Files Modified.** `etc/skel/.config/ohmychadwm/slstatus/config.def.h`

### Bar shows its real colour, no grey box around the tray

**What Changed.** With a see-through bar (the default 85% opacity), the bar came out brighter than its theme colour. The tray did show the right colour, so it looked like a separate grey box at the right end of the bar. On light bars the difference was big. Now bar and tray are one colour. Checked on the Kiro VM with a bright theme: before, the bar was `(252,255,255)` and the tray `(219,225,231)`; after, both are `(219,225,231)`, which is exactly the theme colour at 85% over the wallpaper. Bright border colours no longer leave a glow at low border opacity either.

**Technical Details.** The bar is an ARGB window, and the compositor reads ARGB pixels as premultiplied. `drw_clr_create()` stored the colour as is, with the alpha byte on top. So the compositor added the full colour to the wallpaper behind instead of blending it (bar + wallpaper × 0.15, not bar × 0.85 + wallpaper × 0.15). The tray already fakes its transparency with premultiplied XRender colours, so it was right. New `drw_pixel()` returns the premultiplied pixel when `drw->depth == 32` and alpha < 0xff, otherwise the pixel unchanged. Every draw on the bar uses it: `drw_rect()`, the `drw_text()` background, and the five border/underline `XSetForeground` calls in `dwm.c`. `Clr.pixel` itself stays unpremultiplied, because client window borders and the tray's fallback fill are 24-bit windows and premultiplying would darken them. The "faint glow" note in `config.def.h` described this bug and is removed. The white tray icons on light bars come from the apps' own icons, so chadwm can't change them.

**Files Modified.** `etc/skel/.config/ohmychadwm/chadwm/drw.c`, `drw.h`, `dwm.c`, `config.def.h`, `config.def.h.default`

### Status text readable in every theme, checked in check.sh

**What Changed.** In 7 themes the status text (CPU, clock, date) was almost or completely invisible. In mars it was the same colour as the bar. Their status text is now a bit brighter but still subtle: mars, summit, goodnight, faraway, meditation, lookinto, drwho. summit and doors also get a slightly brighter window title. Their preview pictures are updated, and meditation, which had no preview, now has one. `check.sh` now checks every shipped theme, so a new theme can't ship with unreadable bar text.

**Technical Details.** The status text colour is `SchemeNormfg` (`drawstatusbar()`). The new colours come from the theme generator's `ensure_contrast()`: same hue, moved toward white until status text reaches 2:1 and the title 3:1. `tests/theme_gen.py --shipped` checks every `themes/*.h` for title ≥ 3:1 and status text ≥ 1.5:1. 1.5 is the floor and the fixed themes sit at 2:1. The 22 themes between 1.5:1 and 3:1 keep their soft status text on purpose. Step 6 of `check.sh` runs it before the generator test.

| Theme | Status text | Title |
|---|---|---|
| mars | `#1a0f0f` → `#524747` | |
| summit | `#603D61` → `#906d91` | `#cf614d` → `#e77965` |
| goodnight | `#1F1E2E` → `#474656` | |
| faraway | `#354177` → `#556197` | |
| meditation | `#2f302e` → `#474846` | |
| lookinto | `#3e3e3e` → `#565656` | |
| drwho | `#273448` → `#3f4c60` | |
| doors | | `#635A85` → `#6b628d` |

**Files Modified.** `etc/skel/.config/ohmychadwm/chadwm/themes/{mars,summit,goodnight,faraway,meditation,lookinto,drwho,doors}.h`, the same 8 PNGs in `previews/` and `etc/skel/.config/ohmychadwm/previews/`, `tests/theme_gen.py`, `tests/check.sh`

### Theme showcase checks every theme before it starts

**What Changed.** `showcase-themes.sh` now refuses to start when a requested theme is not listed in `config.def.h`. Before, it only checked that the theme file existed. A theme file without its `#include` line (for example a generated theme after `config.def.h` was reset) stopped the tour halfway, with no active theme left in `config.def.h`. This happened during a VM run through all 48 themes.

**Technical Details.** `check_session()` greps `^(//)?#include "themes/<name>.h"` in the config for every theme, the same line `set_theme()` switches. Tested on a scratch config: an unlisted theme is refused, and the config is left as it was.

**Files Modified.** `usr/share/ohmychadwm/showcase/showcase-themes.sh`

### Theme generator: readable bars on every wallpaper, right colours from 16-bit PNGs

**What Changed.** Two bugs the new theme generator test found are fixed:
- A 16-bit PNG wallpaper no longer gives random colours. A dark blue picture now gets the same theme as the same picture saved as a normal 8-bit image.
- The window title and tags stay readable on bright, very dark and low-contrast wallpapers. A light bar now gets dark text instead of white on light grey.

- The status text (CPU, clock, date) of a generated theme is readable. It used the dimmest colour of the theme, so on dark wallpapers it nearly disappeared.

After the fix all 31 test themes pass, and the test is now step 6 of `tests/check.sh`. Checked on the Kiro VM with three wallpapers (bright, 16-bit dark, tiger): each theme was generated, built, installed and restarted live. Title, tags and status text are readable on all three. The VM was put back to dracul afterwards.

Still open, outside the generator: on a light bar the tray icons stay white and the status area keeps its own grey box. The shipped mars theme draws its status text in the bar colour (`SchemeNormfg` = `SchemeNormbg`), and summit and goodnight come close.

**Technical Details.** `extract_colors()` passes `-depth 8` before `txt:-`, so ImageMagick prints `#RRGGBB` and not `#RRRRGGGGBBBB`. The old `ensure_min_contrast()` only made a colour lighter until it was 26 luminance units above the bar. `ensure_contrast()` replaces it: it measures the WCAG contrast ratio (`contrast_ratio()`, in awk) and moves the colour toward black or white, whichever reaches the ratio against the bar. Ratios: title 4.5, status text 3.0, tags 2.5, accent 1.5, empty tags 1.2, menu button 3.0. `SchemeNormfg` is the status text colour (`drawstatusbar()` in `dwm.c`). It was written as `DIM_FG`, and `NORM_FG` was calculated but never written, so `SchemeNormfg` now gets `NORM_FG`. `theme_gen.py` checks status text at 3:1 and tags at 2:1. The check now runs after the tag spacing step, because that step makes tags lighter and could undo it on a light bar. The rofi accent keeps its own lightening in `update_config()`. `check.sh` runs `theme_gen.py` with `--out` in its temp folder and adds `--quick` (synthetic wallpapers only) to `--quick`.

**Files Modified.** `etc/skel/.config/ohmychadwm/scripts/generate-chadwm-theme.sh`, `tests/check.sh`, `tests/theme_gen.py`, `CLAUDE.md`, `.codespellrc` (`ans` and `lightening` are not typos)

### Test for the theme generator

**What Changed.** New test `tests/theme_gen.py` creates themes with the theme generator ("create theme from wallpaper") the way a user does, without touching your config. It runs on a few made-up wallpapers (very dark, very bright, grey, colourful, a 16-bit PNG, one solid colour) and on every shipped wallpaper, builds chadwm with each new theme and checks the bar text can be read. Every theme it makes is kept with a preview picture and one overview image, and `--recover` puts one you like into your own theme list.

First run: 25 of 31 themes pass. It found two problems in the generator:
- A 16-bit PNG wallpaper gives random colours (a dark blue picture became green and purple).
- On very bright, very dark or low-contrast wallpapers (and the tiger and doors wallpapers) the window title and some tags are hard to read: the generator only makes text lighter, never darker.

**Technical Details.** Each case gets its own home with a copy of the skel config and a `.fehbg` pointing at the wallpaper. `feh`, `fzf`, `sudo`, `notify-send` and `xdotool` are stubs, and the rebuild question is answered "n". The script answers each question when the generator prints a line in its question colour (`\033[1;33m`). It varies bar position, gaps, layout and tag style per case and checks they land in the theme. The first case also tries the built-in name `dracula`, which must be refused. The contrast limits come from the 45 hand-made themes: `SchemeSel` is only the focused window border and `SchemeNormfg` may fade into the bar, so neither is checked. The 16-bit bug: `magick … txt:-` prints `#RRRRGGGGBBBB` for 16-bit images and the generator's `grep '#[0-9A-Fa-f]{6}'` keeps the first six digits.
**Files Modified.** `tests/theme_gen.py` (new), `CLAUDE.md`

### Bar border is one unbroken line in one color

**What Changed.** Two flaws in the bar border, both clear on mars (bright red border, bottom bar):
- The Arch menu button covered the bar's top and bottom border lines, so the border looked cut off there. The button now sits inside the border.
- The status area (clock etc.) drew its border in a lighter color than the rest of the bar, so the line changed color just before the tray icons. It now uses the bar border color.

Checked in a VM on mars: top and bottom border are one color from the left edge to the tray.

**Technical Details.** `drawbar()` filled the menu box with `SchemeMenubr` from y=0 over the full bar height `bh`. It now starts at `borderpx` with height `bh_n` (`bh - 2*borderpx`), and the icon is inset by `borderpx` inside that box. `drawstatusbar()` drew the status top/bottom lines with `scheme[SchemeNorm][ColBorder]` (the window border color); it now uses `clrborder` (`col_borderbar`), which `drawbar()` uses for the rest of the bar.

**Files Modified.** `etc/skel/.config/ohmychadwm/chadwm/dwm.c`

### README links the menu video

**What Changed.** Under the language screenshots, the README now has "See it in action": a clickable YouTube thumbnail of the video showing the menu in every language (https://youtu.be/y1r2-4HZCaM).

**Technical Details.** GitHub doesn't embed videos, so the README uses the video's `hqdefault` thumbnail as a link to YouTube. The ohmychadwm page on the website embeds the same video (youtube-nocookie).

**Files Modified.** `README.md`

### Showcase scripts ship with the package

**What Changed.** The two scripts for showcase videos are now part of the package, in `/usr/share/ohmychadwm/showcase/`. They are not user config, so they stay out of `~/.config` and off the PATH.
- `showcase-languages.sh` moved there from `tests/`.
- `showcase-themes.sh` is new. It shows a few themes one after the other (default: everforest, rosepine, tiger, mars, dracula). For each theme it switches the theme, rebuilds chadwm in a visible terminal, installs it and restarts chadwm live with Super+Shift+R, so no reboot is needed. At the end it goes back to the theme you started with (`-k` keeps the last one). `-i` sets how many seconds each theme stays on screen (default 8).

**Technical Details.** The build runs in alacritty so it shows in the video. `make install` runs in the script itself after one `sudo -v` at the start, so the password prompt is not in the middle of a recording. Over ssh there is no terminal, so the script uses `sudo -A` when `SUDO_ASKPASS` is set. It finds the SDDM X cookie the same way the language script does. It waits for a new ohmychadwm process after the restart key. The PKGBUILD lists `xdotool` as an optdepend for these scripts.

**Files Modified.** `usr/share/ohmychadwm/showcase/showcase-languages.sh` (moved from `tests/`), `usr/share/ohmychadwm/showcase/showcase-themes.sh` (new), `README.md`, `CLAUDE.md`, PKGBUILD in KIRO-PKG-BUILD-APPS

### README shows the menu in every language

**What Changed.** The README's "Search and languages" section shows one screenshot per language from the menu tour: all 14, two per row. The steps vary across the table (main menu, Appearance, Theme, Setup, Windows), and the Japanese one shows "setup" typed into the search line finding 設定. Each is a full desktop on a different wallpaper. A line points to `tests/showcase-languages.sh -t` for replaying the tour.

**Technical Details.** The images are in `previews/menu/`, next to the theme previews, at 1280×720 JPG (1.3 MB for all 14). `previews/` is not packaged. They are 14 of the 84 tour screenshots; the full set is kept outside the repo.

**Files Modified.** `README.md`, `previews/menu/` (new, 14 images)

### Showcase script: the menu in every language

**What Changed.** `tests/showcase-languages.sh` opens the system menu in every shipped language on the running session, English first and then the playbook's order. Each language stays open a few seconds (`-i`, default 3). It's for a showcase video: start the screen recorder, then the script. It also works as a quick visual check of the translations, CJK fonts included. With `-s <folder>` it also saves a screenshot per language.

**Tour mode (`-t`):** in every language it walks Main → Appearance → Theme, back, types "setup" into the search line (which shows the English search working in that language) → Setup → Windows, then back out, pausing `-i` seconds per menu (default 1.5). It needs about 15 seconds per language. With `-s` it saves every step as `<lang>-<step>-<menu>.png` for documentation: 84 screenshots for 14 languages. Each language starts on the next wallpaper (`variety -n`, when Variety is running); `-k` keeps the current one.

**Technical Details.**
- **Languages:** read from `menu/locale/` next to the menu.
- **Tour keys:** rofi grabs the keyboard without becoming the focused window, so the tour only sends a key while rofi is running and nothing else has focus. It waits for each new menu (a new rofi process) before the next key.
- **How it runs:** `LANGUAGE=<lang>` per run. The only key it sends is Escape, to close each menu, and it stops as soon as another window has focus.
- **Over ssh:** it finds the SDDM X cookie in `/tmp/xauth_*` when started over ssh.
- Checked on a test box: 14 languages, plus the full tour with 84 screenshots and a wallpaper change per language.

**Files Modified.** `tests/showcase-languages.sh` (new), `CLAUDE.md`

### System menu in 13 languages, with search

**What Changed.** The Super+Alt+Space menu follows the system language. It is translated into Dutch, German, Spanish, French, Portuguese (Brazil), Russian, Hungarian, Italian, Turkish, Polish, Japanese, Chinese (simplified) and Romanian, and shows English otherwise. Everything is translated: menu rows, notifications, picker prompts, and the texts in the terminals the menu opens (install messages, the Back to default dialog, the theme and font choosers).

The menu also gained a search line. Typing filters the rows, and every row also answers to its English name, so `appear` finds Appearance in any language.

**Technical Details.**
- **Gettext:** domain `ohmychadwm-menu`. `_t` is gettext; `_tf` is gettext's `eval_gettext`, so a message with a value is one whole sentence with `$var` that translators may move.
- **Terminal texts:** text shown inside terminal commands is exported as `OHM_MSG_*` / `OHM_T_*` variables and never spliced into the command, so quotes in a translation or a value cannot break it. Tested: a `$(…)` in a value prints literally.
- **Where the catalogs live:** `po/<lang>.po` in the repo. They compile to `menu/locale/<lang>/LC_MESSAGES/ohmychadwm-menu.mo` next to the menu (`TEXTDOMAINDIR`), so they come with the skel and `kiro-skell`, and the PKGBUILD is unchanged. `po/make-mo.sh` extracts, merges and compiles.
- **Search:** the rofi theme gained an `inputbar`, the placeholder is translated via `-theme-str`, and `pick` gives each row its key as hidden search words (rofi `meta`) and uses case-insensitive matching (`-i`).
- **English cleaned up first:** `...` became `…`, "Colour" became "Color", and the padding notifications no longer show the internal names vertpadbar/horizpadbar.
- **Drafting:** 275 strings per language. About 45 per language were seeded from our own translated apps and omarchy's MIT-licensed menu catalogs (credited in the README); the rest were drafted in each language's fixed register. `msgfmt --check` and pofilter pass on all 13: 0 fuzzy, 0 untranslated, every `$variable` kept.
- **Second review done by Claude.** Copilot is no longer used; Erik decided that Claude does all translation work. One fresh reviewer per language read the English, the draft and the glossary and back-translated every fix. They proposed 82 fixes, and 81 were applied with the same guards.
  - **One real meaning error:** Turkish "Enable auto-lock" read as "unlock".
  - **The rest were consistency fixes:** for example, one term for gaps in each language, and the power rows all as verbs or all as nouns.
  - **One fix rejected:** the Chinese "Chinese numbers" change, because the tag set really is the formal 大写 numerals (壹贰叁).
  - **Config vs Setup:** Config no longer shares its parent menu's name in French, Portuguese and Spanish. It now says "configuration files".
- `.codespellrc` skips the catalogs.

**Files Modified.** `etc/skel/.config/ohmychadwm/menu/ohmychadwm-menu.sh`, `etc/skel/.config/ohmychadwm/menu/ohmychadwm-menu.rasi`, `etc/skel/.config/ohmychadwm/menu/locale/` (new, 13 `.mo`), `po/` (new: `make-mo.sh`, `LINGUAS`, `ohmychadwm-menu.pot`, 13 `.po`), `tests/menu_crawl.py`, `.codespellrc` (new), `README.md`, `etc/skel/.config/ohmychadwm/README.md`, `CLAUDE.md`

### Quick menu choices no longer wreck each other's rebuild; net speed finds the real interface

**What Changed.** These were found by trying to break a fresh test-box install:
- **Two rebuilds at once:** picking a second setting before the first rebuild finished (Border, then Gaps) made the second rebuild fail ("cannot find drw.o"), because each one starts with `make clean`. Which change got installed depended on timing. Rebuilds now wait for each other: the second terminal says "Waiting for the other rebuild to finish…" and then builds with both changes.
- **Net download/upload speed** showed nothing on most machines: slstatus had `enp3s0` written in as the network interface, and the test box has `enp0s31f6`. Switching the module on in the menu now writes this machine's default-route interface.
- **Keybinding set AZERTY, then Back to default** left the AZERTY cheatsheet behind a QWERTY config. The reset now restores the shipped cheatsheet too.

**Technical Details.**
- **Lock:** `chadwm/rebuild.sh` takes `flock` on `$XDG_RUNTIME_DIR/ohmychadwm-rebuild.lock` and releases it before the reboot question. `slstatus/rebuild.sh` has its own lock. `.bin/ohmychadwm-keyboard-layout` uses the chadwm lock for its own build.
- **Interface:** the default-route interface is read from `/proc/net/route`.
- **New tests:**
  - `check.sh` races two rebuilds in one folder; the old rebuild.sh fails it.
  - Two new scenarios in `menu_crawl.py`: AZERTY → Back to default, and Net download speed, which first writes a bogus interface so the check works on any machine.
  - Scenarios can now take a setup step.
- **Also checked, no fault found:** all 45 themes × every Appearance setting (border, gaps, tags, bar position, systray, master area, smart gaps). Each is set exactly once and every theme still builds.

**Files Modified.** `etc/skel/.config/ohmychadwm/chadwm/rebuild.sh`, `etc/skel/.config/ohmychadwm/slstatus/rebuild.sh`, `etc/skel/.bin/ohmychadwm-keyboard-layout`, `etc/skel/.config/ohmychadwm/menu/ohmychadwm-menu.sh`, `tests/check.sh`, `tests/menu_crawl.py`

### Back to default resets border, gaps, tags, bar and master area again

**What Changed.** Appearance › Back to default restored only `config.def.h`. Border, gaps, tags, bar position, systray and master area now live in the theme file, so after Border 10 the reset left the border at 10. The reset now also puts back every shipped theme file from skel. Themes you created yourself stay, and a backup of the themes folder is made first (`themes.<timestamp>`). This was found on a test box and reproduced in the sandbox.

**Technical Details.**
- **The fix:** `_customise_reset_defaults` copies `<skel>/chadwm/themes/*.h` over the user's themes after restoring `config.def.h`, so user-made themes are never touched.
- **Scenarios:** `tests/menu_crawl.py` gained scenarios, menu trips a user makes one after another in the same home with a check at the end:
  - Border 10, then Back to default.
  - Tags › Purpose, then Back to default.
  - Update › Process › Picom and Fastcompmgr, which must switch the compositor `run.sh` starts.
- **They catch the old bugs:** against the menu from before these fixes they fail with "border is 10", "tags are TAGS_PURPOSE" and "run.sh starts fastcompmgr".

**Files Modified.** `etc/skel/.config/ohmychadwm/menu/ohmychadwm-menu.sh`, `tests/menu_crawl.py`, `CLAUDE.md`

### Bar and tray: one strip, no shadow, under fastcompmgr, picom and picom-git

**What Changed.** The tray icons sat in a block with a drop shadow, while the bar had none. Under picom it was worse: bar and tray were rounded separately, which left a notch where they meet. Bar and tray now read as one square strip with no shadow under fastcompmgr, picom (extra) and picom-git. The fix was checked on a white wallpaper on a test box with all three compositors, and the tray apps survived a restart under each one.

Also fixed: Update › Process › Picom/Fastcompmgr never switched which compositor `run.sh` starts at login. Its `sed` looked for `run "picom` with quotes, and `run.sh` has none.

**Technical Details.**
- **Cause:** the tray is an opaque 24-bit window on purpose (XEmbed icons have no alpha, so its transparency is faked). fastcompmgr `-c` shadows every window except 32-bit ARGB ones, so the ARGB bar got no shadow and the tray did.
- **Dock type:** both the bar and the tray are now `_NET_WM_WINDOW_TYPE_DOCK`. fastcompmgr runs as `-c -C` everywhere (`run.sh`, `fastcompmgr-toggle.sh`, the menu's toggle and restart), and `-C` skips shadows on docks. The shipped picom.conf already gives docks no shadow and no rounded corners.
- **WM_STATE on the tray:** picom picks the "client" of an override-redirect window among the windows that have `WM_STATE`. The tray icons have it, so picom read an icon's type (normal) and rounded and shadowed the tray. Setting `WM_STATE` on the tray window before it is mapped makes picom read the tray's own dock type.
- **No compositor rules:** nothing is solved with opacity or exclude rules; it is all EWMH properties set in dwm.c.

**Files Modified.** `etc/skel/.config/ohmychadwm/chadwm/dwm.c`, `etc/skel/.config/ohmychadwm/scripts/run.sh`, `etc/skel/.config/ohmychadwm/scripts/fastcompmgr-toggle.sh`, `etc/skel/.config/ohmychadwm/menu/ohmychadwm-menu.sh`

### Super+Shift+R no longer kills the tray apps

**What Changed.** Restarting ohmychadwm with Super+Shift+R used to close nm-applet, pamac-tray, blueberry-tray, volctl and xfce4-clipman, so their icons vanished until the next login. They now stay running and their icons come back in the new tray.

**Technical Details.**
- **Cause:** on restart, `cleanup()` destroyed the tray window while the apps' icon windows were still reparented inside it. Destroying a parent destroys its children, and GTK tray apps exit on the X error that follows.
- **Fix:** `cleanup()` now unmaps each icon and reparents it to the root window first. When the new ohmychadwm claims the tray, the apps re-dock.
- **Tested on a test box:** four restarts, all five apps alive and every icon back each time (the order of the icons may change).
- **Upgrade note:** the first restart after this update still runs the old code, so the apps die that one last time.

**Files Modified.** `etc/skel/.config/ohmychadwm/chadwm/dwm.c`

### Bluetooth tray icon is white like the others

**What Changed.** The Bluetooth icon in the tray was dark grey and hard to see against the bar. It is now white, like the other Surfn tray icons.

**Technical Details.**
- **Cause:** blueberry defaults to `use-symbolic-icons=true`. GTK recolours symbolic icons with the widget's text colour, and an XEmbed tray icon has no theme colour to borrow, so GTK falls back to its default dark grey.
- **Fix:** `run.sh` sets `org.blueberry use-symbolic-icons false` just before it starts `blueberry-tray`, so the tray uses Surfn's plain white `blueberry-tray*` icons. Checked on a test box.
- **Crawler options:** `tests/menu_crawl.py` gains `--home` (a home path with a space) and `--lang` (another locale) for hostile-user runs.

**Files Modified.** `etc/skel/.config/ohmychadwm/scripts/run.sh`, `tests/menu_crawl.py`

### Rebuild stops when the build fails

**What Changed.** `chadwm/rebuild.sh` and `slstatus/rebuild.sh` stop with "Build failed — nothing was installed" when `make` fails. Before, they went on to `sudo make install`, which failed with the same errors a second time, and then offered a reboot (chadwm) or restarted the old slstatus. That made a failed rebuild look finished.

**Technical Details.** `if ! make; then … exit 1; fi` before the install, and a failed `sudo make install` stops too. Both paths clean up the build files.

**Files Modified.** `etc/skel/.config/ohmychadwm/chadwm/rebuild.sh`, `etc/skel/.config/ohmychadwm/slstatus/rebuild.sh`

### Tests that click through every menu row, and the bugs they found

**What Changed.** `tests/check.sh` tests ohmychadwm the way a user meets it:
- It lints every script, builds chadwm with each of the 45 themes and with the shipped default config, and builds slstatus with every module switched on.
- It then clicks through every row of the Super+Alt+Space menu: 201 actions.
- `up.sh` runs it before every push and stops on a failure. The theme builds are skipped when nothing under `chadwm/` changed.

The first run found these bugs, all fixed now:
- **Settings that silently did nothing:** Appearance › Windows › Border, Gaps and Smart gaps, and Appearance › Bar › Position and Hide systray. The menu still edited `config.def.h` lines that now only read `THEME_*` defines from the theme, so the sed matched nothing and the rebuild changed nothing.
- **Setup › Windows › Master area broke the build.** It produced `0.10THEME_MFACT`.
- **Four status modules could never be switched on** (Hostname, RAM free, Swap free, Swap usage %): slstatus had no line for them. Commented lines were added.
- **Alacritty › Back to default** looked for `default-arcolinux.toml`. Kiro ships `default-kiro.toml`, which it now tries first.
- **Alacritty › Theme** listed `ohmychadwm-theme.toml`, which doesn't exist. It is now listed only when present.

**Technical Details.**
- **Settings:** one helper, `_set_theme_define`, now sets Tags, Border, Gaps, Smart gaps, Systray, Bar position and Master area in the active theme file and rebuilds.
- **How the crawl works:** `tests/menu_crawl.py` runs the real menu in a fresh copy of the skel home for every row, with a stub rofi that answers with row indices. It walks the tree breadth-first, in parallel. Keyed menus get every row; long value lists only their first and last entry.
- **Sandbox:** PATH holds only recorder stubs (sudo, pacman, systemctl, pkill, xrandr, …) and allowlisted harmless tools, so nothing reaches the machine. Any unknown command shows up as "command not found".
- **Real execution:** the terminal stub runs whatever the menu hands it and answers "y" to prompts, so every rebuild really compiles in the sandbox.
- **What counts as a failure:** shell or compiler errors, critical notifications, a ✓/✗ row that does not flip, and a value menu where no choice changes a source file.
- **Verified:** with today's fixes stashed, the crawl flags all 13 failures, and the theme build check fails on the August `config.def.h.default`.
- **Test hook:** `OHMYCHADWM_SKEL` lets the test point Back to default at the repo's skel.

**Files Modified.** `tests/check.sh` (new), `tests/menu_crawl.py` (new), `up.sh`, `etc/skel/.config/ohmychadwm/menu/ohmychadwm-menu.sh`, `etc/skel/.config/ohmychadwm/slstatus/config.def.h`, `CLAUDE.md`, `README.md`

### System menu reorganised, ready for translation

**What Changed.** The Super+Alt+Space menu now follows one rule: **Appearance** (was Style) is how things look, **Setup** is how things behave.
- **Appearance** now holds Theme, Wallpaper, Font, Bar, Windows, Tags, Alacritty and Back to default. Ohmychadwm › Customise is gone, so the deepest path goes from four levels to three.
- **Setup** gains Keybinding set (AZERTY/QWERTY), Keyboard, Windows (new window position, master area), Timezone and Time sync. Its seven "Edit …" rows moved into one Config submenu.
- **Update** keeps only package updates and restarts (Process, Hardware).
- **System** gains Logout, and Restart is renamed Reboot.
- Removed duplicates: Keybindings now appears only in Learn, and Remove › Edit Autostart is gone.
- Renamed: "Chadwm source" is now Ohmychadwm, "Simplescreenrecorder" is Screenrecord, and the Shell row moved from Alacritty to Setup › Defaults.

**Fixes made along the way:**
- Appearance › Tags works again. It still looked for `//<label>` comment lines that config.def.h no longer has, so every pick failed with "not found". It now sets `THEME_TAGS` in the active theme file. "Purposemenu" is now "Purpose (home, chat, surf…)".
- Setup › Keyboard used `localectl set-keymap`, which changes only the text console. It now sets the X11 layout of the running session (`setxkbmap`) and the saved layout (`localectl set-x11-keymap`).
- Setup › Config › Menu theme opens your chosen editor instead of nano.
- The Xresources row did nothing when chosen; it now opens the file.
- No more stray spaces in the Battery and Hibernate rows.
- Appearance › Back to default no longer breaks the build. It copied `config.def.h.default`, which hadn't been updated since 2026-08-16, so dwm.c failed on the missing bar-transparency defines (`OPAQUE`, `BARALPHA`, `BORDERALPHA`, `alphas`). It now copies the packaged `/etc/skel` config.def.h, which always matches the installed dwm.c, and falls back to `config.def.h.default`. That file is also refreshed to the current config.def.h.

**Technical Details.**
- A new `pick` helper takes key/label pairs and returns the key of the chosen row, using rofi's `-format i`. Every menu dispatches on that key instead of matching the English label with `case *Label*`, which translated labels would break.
- All labels go through `_t`, a gettext wrapper with text domain `ohmychadwm-menu`. Until `.mo` files ship it returns the English text.
- The old function names `show_style_menu`, `show_chadwm_menu` and `show_customise_menu` remain as aliases for user extensions. `ohmychadwm-menu style` still works next to `appearance`.
- The shipped `menu-extension.sh` used to override the System menu with old label matching; it is now a commented example using `pick`.
- Logout runs the same `shutdown_ohmychadwm.sh` that the old extension used.
- Labels follow omarchy's menu wording where the meaning is the same, so its MIT-licensed catalogs can seed our translations.
- Existing users keep their own `~/.config/ohmychadwm/menu/` until they copy the new skel files.

**Files Modified.** `etc/skel/.config/ohmychadwm/menu/ohmychadwm-menu.sh`, `etc/skel/.config/ohmychadwm/chadwm/config.def.h.default`, `etc/skel/.config/ohmychadwm/menu/menu-extension.sh`, `etc/skel/.config/ohmychadwm/menu/ohmychadwm-menu-README.md`, `etc/skel/.config/ohmychadwm/README.md`, `README.md`

## 2026.10.25

### Ctrl+Alt+H opens the Ohmychadwm Tweak Tool

**What Changed.** Ohmychadwm Appearance became the Ohmychadwm Tweak Tool (Look, bar & windows, wallpaper, displays, mouse & touchpad, startup apps, default apps, keys). Ctrl+Alt+H starts it, the same key the Hyprland editions use for their settings app and now XFCE too. Ctrl+Alt+X, the old Ohmychadwm Appearance key, is gone, and the keybindings cheatsheets list only Ctrl+Alt+H.

**Technical Details.** The package also depends on `ohmychadwm-tweak-tool` now (KIRO-PKG-BUILD-APPS). Ctrl+Alt+H sits where a commented-out "RESERVED for hyprland-tweak-tool" entry was; that reservation was for exactly this kind of settings app. Existing users keep their own sxhkdrc, where Ctrl+Alt+X runs `oma`, which the new package still ships, so that key keeps working for them.

**Files Modified.** `etc/skel/.config/ohmychadwm/sxhkd/sxhkdrc`, `etc/skel/.config/ohmychadwm/keybindings.txt`, `etc/skel/.config/ohmychadwm/keybindings-qwerty.txt`, `etc/skel/.config/ohmychadwm/keybindings-azerty.txt`

### Variety + pywal keys recolour from the new wallpaper

**What Changed.** Alt+Shift+T/N/P/F wait 3 seconds before running `wal`. `variety` returns before it writes the new wallpaper, so `wal` often took its colours from the previous one.

**Technical Details.** Same fix as kiro-wayfire: `variety -X && sleep 3 && wal -i ...`. Alt+Shift+U runs only `wal` and needs no wait. pywal16 (replaces pywal 3.3) also stops `wal` failing on flat wallpapers.

**Files Modified.** `etc/skel/.config/ohmychadwm/sxhkd/sxhkdrc`

## 2026.10.22

### Power menu key calls kiro-powermenu

**What Changed.** Super+Shift+X now runs `kiro-powermenu` instead of the old name `edu-powermenu`, and the keybindings cheatsheet says so. The package now depends on `kiro-powermenu`, so the menu is always installed with this desktop.

**Technical Details.** Plain rename of the command. `kiro-powermenu` still ships `edu-powermenu` as a second command, so configs users already have in `~/.config` keep working.

**Files Modified.** `etc/skel/.config/ohmychadwm/keybindings.txt`, `etc/skel/.config/ohmychadwm/sxhkd/sxhkdrc`, `etc/skel/.config/ohmychadwm/keybindings-qwerty.txt`, `etc/skel/.config/ohmychadwm/keybindings-azerty.txt`

## 2026.10.19

### What Changed
- Added 14 Omarchy-style keybindings so people coming from Omarchy find their habits work. Only combinations that were free in ohmychadwm, and only apps it already uses, so no new packages and no existing binding changed:
  - Super+K shows keybindings (Super+Ctrl+S still works)
  - Super+W closes a window
  - Super+Up / Super+Down move focus up and down the stack
  - Super+Ctrl+L locks the screen
  - Super+Ctrl+A opens pavucontrol
  - Super+Shift+F opens thunar, Super+Shift+B vivaldi, Super+Shift+N code, Super+Shift+M spotify
  - XF86AudioMicMute mutes the microphone
  - Alt+volume keys change the volume by 1%
  - Super+Ctrl+Shift+A opens an AI agent (`alacritty -e claude`). Claude Code is not part of Kiro; without it the terminal closes straight away
- Super+Ctrl+Shift+R was bound twice in `config.def.h`, so one press started two rebuilds at once. Kept only the one that rebuilds inside an alacritty window, so the build output stays visible

### Technical Details
- Super+W and Super+Up/Down live in `config.def.h` (`killclient`, `focusstack`) and need a rebuild (Super+Ctrl+Shift+R). The rest are in `sxhkdrc` and work after an sxhkd reload.
- Letter keys use their keysym on both layouts, like the existing dwm letter bindings, so the AZERTY build needs no extra macros. Super+Ctrl+A has no AZERTY swap partner: Super+Ctrl+Q already kills all windows.
- dwm grabs XF86AudioRaise/LowerVolume only without modifiers, so the Alt variants in sxhkd don't clash. Mic mute uses `pamixer --default-source -t`, the same tool as the other volume keys.
- Omarchy keys that do something else in ohmychadwm (Super+Shift+Return, Super+Left/Right, Super+V, Super+X, Super+T, Super+G) were left alone.

### Files Modified
- `etc/skel/.config/ohmychadwm/sxhkd/sxhkdrc`
- `etc/skel/.config/ohmychadwm/chadwm/config.def.h`
- `etc/skel/.config/ohmychadwm/keybindings.txt`
- `etc/skel/.config/ohmychadwm/keybindings-qwerty.txt`
- `etc/skel/.config/ohmychadwm/keybindings-azerty.txt`

## 2026.10.03

### What Changed
- Fixed the Catppuccin bar theme, which stopped ohmychadwm from starting. `THEME_ICONSIZE` was defined as `18   18`, so the compiled icon font became `JetBrainsMono Nerd Font Mono:style=Bold:size=18 18`. It compiled fine but broke at login. Reported by a user on YouTube.

### Technical Details
- `config.def.h` turns `THEME_ICONSIZE` into text with `_STR()`, so the compiler never sees the duplicate. It only shows up as an invalid fontconfig size at runtime. The bad value had been there since 2026-04-07 (`d7fa16a`). No other theme header has it.
- Existing users keep their broken copy in `~/.config/ohmychadwm/chadwm/themes/catppuccin.h`. They need to fix that line by hand and rebuild.

### Files Modified
- `etc/skel/.config/ohmychadwm/chadwm/themes/catppuccin.h`

## 2026.10.01

### What Changed
- New keybinding **Ctrl+Alt+X** launches `oma` (ohmychadwm Appearance: GTK theme, icons, cursor, font and bar theme in one place). Ctrl+Alt+M was the first choice but belongs to mintstick, so X was picked from the four free Ctrl+Alt letters (j, n, x, y).

### Technical Details
- X sits in the same place on AZERTY and QWERTY, so it needs no swap-partner binding (unlike z/w and m/,). dwm itself grabs only Ctrl+Alt+Delete, so there's no clash with `keys[]`.
- Added to `sxhkdrc` next to the other tweak tools, and to all three cheatsheets.
- Regenerated the three cheatsheets from `config.def.h` + `sxhkdrc`: the Ctrl+Alt+X line now sits with the other Ctrl+Alt tweak tools, and the header is the user-friendly one again ("Reference for the default bindings. Changed yours? Edit this file to match.") — the 2026.09.27 header fix had been lost. `keybindings.txt` stays the QWERTY copy because the shipped `config.def.h` has `KIRO_AZERTY false`.

### Files Modified
- `etc/skel/.config/ohmychadwm/sxhkd/sxhkdrc`
- `etc/skel/.config/ohmychadwm/keybindings.txt`
- `etc/skel/.config/ohmychadwm/keybindings-azerty.txt`
- `etc/skel/.config/ohmychadwm/keybindings-qwerty.txt`

## 2026.09.27

### What Changed
- Reworded the `keybindings.txt` header: dropped "DO NOT EDIT BY HAND" and the generator name, added a line telling users it lists the default bindings and they can edit it to match their own. A user changed a binding, expected the file to update itself, and went looking for a generator that isn't part of Kiro.

### Technical Details
- `Generated:` now carries only the date, so the kiro-keybindings HTML/PDF footer (which prints everything after `Generated:`) shows a clean date. The new line is a `#` comment, which both kiro-keybindings parsers skip. Bindings unchanged.

### Files Modified
- `etc/skel/.config/ohmychadwm/keybindings.txt`

## 2026.09.12

### What Changed
- **The menu README advertised a polybar toggle that `ohmychadwm-menu` has never implemented.** The
  usage line for `ohmychadwm-menu toggle` read `# toggle menu (nightlight, polybar, autolock)`; the
  actual `show_toggle_menu()` offers **night light, auto-lock, picom and fastcompmgr**. The line now
  names those four. Surfaced while auditing why `kiro-polybar` was on the ISO at all — polybar's
  binary was never shipped, so the advertised toggle could not have worked even if it existed.

### Technical Details
- Documentation only; `ohmychadwm-menu.sh` is unchanged and was already correct.
- The remaining `polybar` mention (the Omarchy/Wayland → X11 equivalence table, `waybar` signals →
  `polybar IPC / pkill -SIGUSR1`) is left in place — it names the generic X11 counterpart to a
  Wayland mechanism, not a feature of this menu.

### Files Modified
- `etc/skel/.config/ohmychadwm/menu/ohmychadwm-menu-README.md`

## 2026.08.16

### What Changed
- **The bar menu launcher now has its own font and size, independent of the bar font.** It was rendering at `THEME_FONTSIZE` (13) and sat visibly smaller than the tags beside it. Three new overridable defines — `THEME_MENUICONFONT`, `THEME_MENUICONSTYLE`, `THEME_MENUICONSIZE` — drive a dedicated `menufonts[]` fontset used for that one icon. `THEME_MENUICONSIZE` defaults to `THEME_ICONSIZE` (18), which takes the icon from 11px to 15px of drawn ink against 17px for a CJK tag.
- **Swapped the launcher glyph** from `󱪾` (U+F1ABE) to the Arch logo `󰣇` (U+F08C7), which is drawn about twice as large inside its cell.
- **Corrected the misleading font-chain comment** above `fonts[]`, which claimed bar icons are "always rendered at THEME_ICONSIZE". Fontconfig only falls through to a later font entry for codepoints the earlier ones do not cover, and `THEME_FONT` is itself a Nerd Font in every theme except `hippo.h` — so that entry was never reached. This is the root cause the two items above address.

- **Landed the ARGB bar-transparency work in the package.** `THEME_BAROPACITY` and `THEME_BORDEROPACITY` existed only in the local working copy and had never been committed, so the shipped build had no code behind them — setting either in a theme did nothing on a fresh install. The ARGB visual plumbing (`xinitvisual()`, `systraybgpixmap()`, the per-scheme `alphas[]`, and the `Drw` visual/depth/cmap fields) is now in the repo, and `THEME_BAROPACITY` is a real knob, defaulting to 85.
- **Corrected the compositor note** in `config.def.h`: it claimed "ohmychadwm autostarts picom", but `scripts/run.sh` autostarts `fastcompmgr -c`.

### Technical Details
- Merge direction for the transparency copy-forward was verified rather than assumed: the repo had no independent commits on `dwm.c`/`drw.c`/`drw.h` since 2026-04-09, and every repo-only line was the pre-transparency version of a line the working copy had changed. No `config.mk` or `Makefile` change was needed — both were already byte-identical and already linked `-lXrender -lImlib2 -lXext`.
- Measured whether fastcompmgr actually composites the ARGB bar, since only picom had ever been tested. Sampling the mean colour of the bar strip: picom 62,58,87 — fastcompmgr 62,58,87 — no compositor 42,44,57 (the opaque `#282A36` background). fastcompmgr blends identically, so the shipped `run.sh` default and the `optdepends` entry both stay as they are.
- All 45 themes were compile-checked against the merged tree, not just a sample: every one builds with 0 warnings. The `#ifndef` guards mean no theme file needed editing.
- `drw_fontset_create()` assigns `drw->fonts` as a side effect, so `setup()` saves the main fontset and restores it after building `menufnt`. `menufnt` is released in `cleanup()` before `drw_free()`, which only frees `drw->fonts`.
- Two helpers in `dwm.c` swap `drw->fonts` around the launcher: `launcherw()` for width and `drawlauncher()` for the draw. **Both** are required — the three former `TEXTW(launchers[i].name)` call sites (`buttonpress`, `drawbar`, `motionnotify`) feed the bar hit-test, so measuring with one font and drawing with another would shift every tag hit-box by the width delta.
- Sizing verified against real Xft metrics rather than font-table arithmetic: at 18pt the font height is 33px and the launcher is drawn into a `bh - 2 * borderpx` = 37px box, so it does not clip. 20pt would not fit; drop `THEME_MENUICONSIZE` to 16 if a theme uses a taller face.
- Glyph outlines measured in `JetBrainsMonoNerdFontMono-Bold.ttf` (1000 units/em): U+F1ABE is 428 x 308 units where U+F08C7, U+F003B, U+F07C4 and U+F0C9E fill a full 600 x 600. Nothing in the Nerd range is drawn taller than ~600 units except powerline separators, so the glyph swap alone could not have closed the gap — hence the fontset change.
- Rejected alternatives: raising `THEME_FONTSIZE` enlarges every bar element and shifts `bh`; pointing `fonts[0]` at a non-Nerd family is unsafe because plain `JetBrainsMono` is not installed, so `fc-match` silently falls back to Noto Sans Mono and changes the bar typeface.

### Files Modified
- `etc/skel/.config/ohmychadwm/chadwm/dwm.c`
- `etc/skel/.config/ohmychadwm/chadwm/drw.c`
- `etc/skel/.config/ohmychadwm/chadwm/drw.h`
- `etc/skel/.config/ohmychadwm/chadwm/config.def.h`
- `etc/skel/.config/ohmychadwm/chadwm/config.def.h.default`
- `etc/skel/.config/ohmychadwm/chadwm/themes/dracul.h`
- `KIRO-PKG-BUILD-APPS/ohmychadwm/PKGBUILD` (pkgrel 112 -> 113)

## 2026.06.30

### What Changed
- Removed the `update-system` keybinding (`ctrl + alt + shift + F1` and `super + ctrl + shift + F1`). `update-system` is a personal maintenance script that had originally slipped into this config and propagated to every other Kiro environment from here; it is not part of the shipped desktop, so the binding is gone. All cheatsheet `.txt` variants were updated to match.
- Deleted the generated `keybindings.html` / `keybindings.pdf` cheatsheets — these will be regenerated by a different process.
- Removed the HTML/PDF cheatsheet regeneration from `up.sh`'s `ensure_qwerty_default` — the publish flow still pins `KIRO_AZERTY false` and copies `keybindings-qwerty.txt` → `keybindings.txt`, but no longer runs `kiro-keybindings-html.py`. HTML/PDF generation is now left to the user.
- **Grouped the `super + F1`–`F12` app-launchers into one contiguous ascending block** in the cheatsheet (they were scattered among the other launchers), per the new ordering rule in `/kiro-create-keybindings`.
- **Guardrail against shipping generated cheatsheets:** added a `.gitignore` rule for `keybindings.html`/`keybindings.pdf` plus an `up.sh` commit-guard that aborts the push if either is ever tracked — they are generated on demand by the kiro-keybindings app, never committed.
- Removed the HTML/PDF regeneration from `etc/skel/.bin/ohmychadwm-keyboard-layout` too (the layout switcher) — like `up.sh` it now only swaps the `.txt`, leaving HTML/PDF to the app.

### Technical Details
- Removed the `#update` block (both binding pairs) from `sxhkd/sxhkdrc`, and deleted the matching lines from all three cheatsheet variants.
- Dropped the `gen=`/`kiro-keybindings-html.py` lookup-and-invoke block from `ensure_qwerty_default` in `up.sh`.

### Files Modified
- `etc/skel/.config/ohmychadwm/sxhkd/sxhkdrc`
- `etc/skel/.config/ohmychadwm/keybindings.txt`
- `etc/skel/.config/ohmychadwm/keybindings-azerty.txt`
- `etc/skel/.config/ohmychadwm/keybindings-qwerty.txt`
- `up.sh`
- `.gitignore`
- `etc/skel/.bin/ohmychadwm-keyboard-layout`

### Files Removed
- `etc/skel/.config/ohmychadwm/keybindings.html`
- `etc/skel/.config/ohmychadwm/keybindings.pdf`

## 2026.06.29

### What Changed
- Added a `ctrl + alt + w` partner binding for `fastfetch-tweak-tool` in `sxhkd/sxhkdrc` (previously bound to `ctrl + alt + z` only). On AZERTY the `z` and `w` keys swap physical position relative to QWERTY, so a `z`-only binding fired on the wrong physical key (or not at all) depending on the layout sxhkd loaded under.
- Regenerated all three keybindings cheatsheets (`keybindings.txt` / `-qwerty.txt` / `-azerty.txt`) plus `keybindings.html` + `keybindings.pdf` to catch up with the sxhkd changes since the 2026.06.28 generation. Four deltas folded in: `ctrl + alt + z` and `ctrl + alt + w` → `fastfetch-tweak-tool` (new), `ctrl + alt + r` → `archlinux-betterlockscreen` (new), and `ctrl + alt + l` → `archlinux-logout --settings` (was plain `archlinux-logout`). 160 bindings, 8 sections.

### Technical Details
- sxhkd resolves keysyms to keycodes at load time and grabs the keycode for its lifetime; under a layout switch the bound keysym moves to a different physical key. The fix follows the existing layout-robustness pattern in this file — `a`+`q` and `m`+`,` are already double-bound to the same command for the same reason. `z`+`w` was the missing pair. `ctrl + alt + w` was confirmed free before adding.
- Cheatsheets regenerated via `/kiro-create-keybindings`: edited the QWERTY `keybindings.txt`, mirrored it to `-qwerty.txt`, and applied the same layout-independent sxhkd deltas to `-azerty.txt` (preserving its AZERTY tag/gap key names), then ran `~/.bin/kiro-keybindings-html.py` to re-emit HTML + PDF. Also patched that generator to `resolve()` its input/output paths so a relative `keybindings.txt` argument no longer crashes in `Path.as_uri()` (the generator lives in `~/.bin`, outside this repo, so that fix is not part of this commit).

### Files Modified
- `etc/skel/.config/ohmychadwm/sxhkd/sxhkdrc`
- `etc/skel/.config/ohmychadwm/keybindings.txt`
- `etc/skel/.config/ohmychadwm/keybindings-qwerty.txt`
- `etc/skel/.config/ohmychadwm/keybindings-azerty.txt`
- `etc/skel/.config/ohmychadwm/keybindings.html`
- `etc/skel/.config/ohmychadwm/keybindings.pdf`

## 2026.06.28

### What Changed
- Regenerated all three keybindings cheatsheets (`keybindings.txt` shipped default + `keybindings-qwerty.txt` + `keybindings-azerty.txt`) in the canonical 8-section `/kiro-create-keybindings` format, parsed fresh from the real binding sources (`chadwm/config.def.h` keys[]/buttons[] + `sxhkd/sxhkdrc`). 157 bindings captured; commented-out bindings (`focusstack`, `togglefloating`, `hidewin`) were not included since they are inactive.
- ohmychadwm now ships **QWERTY by default** (was AZERTY). The shipped `keybindings.txt` is the QWERTY variant and `config.def.h` keeps `#define KIRO_AZERTY false`.
- `up.sh` now pins the repo to QWERTY before every commit/push (`ensure_qwerty_default`), so local AZERTY testing can never leak into a publish/build.
- `ohmychadwm-keyboard-layout` now re-renders `keybindings.html` + `keybindings.pdf` after swapping the active `.txt`, so all three artifacts stay in sync on a layout switch (previously only the `.txt` was swapped, leaving the HTML/PDF stale).

### Technical Details
- The AZERTY/QWERTY variants differ only in the `KIRO_AZERTY`-toggled keys: view-all-tags (`0` vs `agrave`), the four gap keys (`6/7/8/9` vs `section/egrave/exclam/ccedilla`), and focus-next-monitor (`period` vs `semicolon`). Tag switching stays `1..9` in both (physical key position). AZERTY was built from the QWERTY file via targeted `sed` on those lines plus the header, guaranteeing sections 1/2/6/7/8 are byte-identical.
- The HTML generator (`kiro-keybindings-html.py`) requires an **absolute** path — it raises `relative paths can't be expressed as file URIs` otherwise. Both `up.sh` and the layout tool pass absolute paths, so this only bites manual invocations.
- The layout tool's `regen_cheatsheet()` and `up.sh`'s generator call both fall back from `command -v kiro-keybindings-html.py` to `$HOME/.bin/kiro-keybindings-html.py` and warn (non-fatal) if neither is found.
- Synced the edited tool from `etc/skel/.bin/ohmychadwm-keyboard-layout` to the running `~/.bin/` copy.

### Files Modified
- `etc/skel/.config/ohmychadwm/keybindings.txt`
- `etc/skel/.config/ohmychadwm/keybindings-qwerty.txt`
- `etc/skel/.config/ohmychadwm/keybindings-azerty.txt`
- `etc/skel/.config/ohmychadwm/keybindings.html` (regenerated)
- `etc/skel/.config/ohmychadwm/keybindings.pdf` (regenerated)
- `etc/skel/.bin/ohmychadwm-keyboard-layout`
- `up.sh`

## 2026.06.17

### What Changed
- The `rebuild` command (`usr/bin/rebuild`) now runs `kiro-skell` before recompiling, so a rebuild first restores the known-good config + chadwm source from `/etc/skel`, then hands off to `chadwm/rebuild.sh` to `make`/`make install`. Motivated by an ohmychadwm session that "did not load fully" and looped on autologin (SDDM logged the `exec-ohmychadwm` session crashing with exit code 1 across several boots) — refreshing source before recompiling is the recovery path. `kiro-skell` is interactive, so answering "n" at its prompt keeps local edits and just recompiles as before.
- `scripts/run.sh` now wraps the window-manager loop in a crash guard: it captures `ohmychadwm`'s stderr to `~/.cache/ohmychadwm/session.log`, and if the WM dies within 5s of launch it counts a crash and relaunches up to 3 times, then opens a recovery terminal (alacritty/xterm) instead of letting an autologin crash-loop lock you out of X. Normal Super+Shift+R restart (exit 0) and Super+Shift+Q logout (non-zero after real uptime) behave exactly as before.

### Technical Details
- Placed the `kiro-skell` call in the `rebuild` wrapper (which lives in `/usr/bin`, outside `$HOME`) rather than `rebuild.sh` (which lives under `~/.config` and would be overwritten mid-run by `kiro-skell`). Running it first can also recreate `~/.config/ohmychadwm/chadwm` if it is missing, before the dir check.
- Guarded the call with `command -v kiro-skell` so the script still works where the Kiro tool is absent.
- Note: `kiro-skell` restores the *entire* `~/.config` (date-stamped backup of only what it overwrites), not just chadwm — a rebuild now also offers to refresh the whole home config.
- Crash guard keys on **uptime, not exit code**: `dwm.c`'s `quit()` and a fatal `die()` both return `EXIT_FAILURE`, so the exit code can't tell a deliberate logout from a crash; a short uptime (< `MIN_UPTIME=5`) is what marks a crash-on-launch. `restart()` returns `EXIT_SUCCESS` (0) and always relaunches. Verified the three paths (crash→terminal, logout→exit, restart→relaunch) with a stubbed loop.
- The in-X recovery terminal is best-effort (no WM is running, so it relies on X's default pointer focus); the guaranteed recovery path remains `Ctrl+Alt+F2` → TTY → `rebuild`.

### Files Modified
- `usr/bin/rebuild`
- `etc/skel/.config/ohmychadwm/scripts/run.sh`

## 2026.06.08

### What Changed
- Rebound `Super + F9` from `lollypop` to `virt-manager` in the sxhkd config (committed earlier today) and regenerated the keybindings cheatsheet to match. This change is ohmychadwm-only — the other Kiro TWMs still bind `Super + F9` to their own app (mostly `lollypop`).

### Technical Details
- Updated `Super + F9` in both `keybindings-azerty.txt` and `keybindings-qwerty.txt` (the F9 app launchers live in the shared sxhkd layer, identical across layouts), then copied the active AZERTY variant over `keybindings.txt` (shipped default, `KIRO_AZERTY true`). Re-rendered `keybindings.html` + `keybindings.pdf` via `kiro-keybindings-html.py`. Generated cheatsheets are a pure transform of the `.txt` — never hand-edited.

### Files Modified
- `etc/skel/.config/ohmychadwm/keybindings.txt`
- `etc/skel/.config/ohmychadwm/keybindings-azerty.txt`
- `etc/skel/.config/ohmychadwm/keybindings-qwerty.txt`
- `etc/skel/.config/ohmychadwm/keybindings.html`
- `etc/skel/.config/ohmychadwm/keybindings.pdf`

## 2026.06.02

### What Changed
- **AZERTY ⇄ QWERTY switching for ohmychadwm.** chadwm is compiled dwm — its keybindings live in `config.def.h`, not a runtime config — so the rest of the Kiro ecosystem's startup auto-detection approach (kiro-bspwm/kiro-qtile detect `be` via `setxkbmap -query`) does not apply. Instead a single compile-time toggle `#define KIRO_AZERTY true|false` selects the tag, gap-resize, view-all and focus-monitor keysyms (only those differ between layouts), and a one-command switch script flips it and rebuilds. Ships AZERTY by default (Erik's build); QWERTY for the rest of the world.
- Added `.bin/ohmychadwm-keyboard-layout` — toggles AZERTY⇄QWERTY (or `azerty`/`qwerty` to force, `--dry-run` to preview): flips the `#define`, recompiles + `sudo make install`s the WM, swaps the matching keybindings cheatsheet, and prompts for `Super+Shift+R`.
- Added a **Keyboard layout** entry to the rofi system menu (Style → Customise) so users can switch without the CLI, alongside the other config-editing entries (Tags/Border/Gaps).
- Generated `keybindings-azerty.txt` / `keybindings-qwerty.txt` cheatsheet variants; the switch script copies the active one over `keybindings.txt`.
- Documented the AZERTY↔QWERTY switch for end users in the config-dir `README.md` (new "Keyboard layout" section: why it matters, the menu route, the `ohmychadwm-keyboard-layout` CLI, and the distinction between the WM binding layout and the system keymap).
- Fixed a stale `README.md` keybinding reference: the cheatsheet opener is `Super + Ctrl + S` (the universal Kiro hotkey), not the old `Super + K` — the table and the prose under it were never updated when the binding moved on 2026.06.01.
- Aligned `scripts/run.sh` to the canonical [TWM autostart standard](/home/erik/Insync/Kiro/Kiro-HQ/AUTOSTART_TEMPLATE.md) `run()` — ohmychadwm is the gold-standard file, but it was still using the older loose `run()` (`pgrep $1`), the one place the reference diverged from the rule it inspired. Now matches.
- Dropped the `ckb-next` special-case workaround: the loose `pgrep` used to false-match `ckb-next-daemon`, which forced a manual `! pgrep -x ckb-next` guard. The robust `run()` (exact-match `pgrep -x`) distinguishes the GUI from the daemon, so ckb-next is now a normal guarded `run` call (`command -v ckb-next … && run ckb-next --background`).

### Technical Details
- `config.def.h`: `#if KIRO_AZERTY` block defines `KEY_TAG0..8`, `KEY_GAP_IH/IV/OH/OV`, `KEY_VIEWALL`, `KEY_FOCUSMON_NEXT` as AZERTY keysyms (`XK_ampersand`, `XK_eacute`, …, `XK_agrave`, `XK_semicolon`); the `#else` branch maps them to QWERTY (`XK_1`..`XK_9`, `XK_0`, `XK_period`). `TAGKEYS()` and the gap/view/focusmon bindings reference the `KEY_*` macros so the same `keys[]` array serves both layouts. Local `true`/`false` macros are guarded with `#ifndef`. Verified both branches compile cleanly (`make` AZERTY → OK, flipped to QWERTY → OK) in a throwaway copy.
- `ohmychadwm-keyboard-layout` follows the standard bash template; `swap_cheatsheet` warns (not fails) if a variant cheatsheet is missing. Validated with `bash -n`.
- `menu/ohmychadwm-menu.sh`: new `show_keyboard_layout_menu` mirrors `_apply_border` (edit → rebuild in terminal) but delegates to the switch script via `$HOME/.bin/ohmychadwm-keyboard-layout <target>`, run in alacritty for the sudo prompt. Validated with `bash -n`.
- `run()` → `if ! pgrep -x "$(basename "$1" | head -c 15)" >/dev/null; then "$@" &`. Because it now uses quoted `"$@"`, all `run "…"` calls were **unquoted** to canonical style (`run nm-applet`, `run numlockx on`, …) — the two-word `run "numlockx on"` would otherwise have been treated as a single command name and failed.
- No behavior change to which apps autostart; AZERTY default, slstatus, and the hq-host Claude terminal are untouched.
- Validated with `sh -n`.

### Files Modified
- etc/skel/.config/ohmychadwm/chadwm/config.def.h
- etc/skel/.bin/ohmychadwm-keyboard-layout
- etc/skel/.config/ohmychadwm/menu/ohmychadwm-menu.sh
- etc/skel/.config/ohmychadwm/keybindings-azerty.txt
- etc/skel/.config/ohmychadwm/keybindings-qwerty.txt
- etc/skel/.config/ohmychadwm/keybindings.txt
- etc/skel/.config/ohmychadwm/README.md
- etc/skel/.config/ohmychadwm/scripts/run.sh

## 2026.06.01

### What Changed
- Repointed the "show keybindings" action to the new **kiro-keybindings** app (a slick PySide6/QML
  searchable cheatsheet) instead of the local `scripts/show-keybindings.sh` rofi script. The opener
  is `Super + Ctrl + S` — the universal cheatsheet hotkey shared across all Kiro tiling window
  managers ("S" = Shortcuts; AZERTY-safe). The Learn / Trigger / System menu "Keybindings" entries
  also launch `kiro-keybindings`.
- Removed the old `super + k → kiro-keybindings` block from `sxhkd/sxhkdrc`, so `super + k` reverts
  to its native chadwm meaning.
- `scripts/show-keybindings.sh` is intentionally left in place as a no-dependency fallback (not deleted).

### Technical Details
- `sxhkd/sxhkdrc`: added `super + ctrl + s` → `kiro-keybindings` and removed the previous
  `super + k` → `kiro-keybindings` binding (super+k now falls back to chadwm's native action).
- `menu/ohmychadwm-menu.sh`: the three `*Keybindings*)` cases now call `kiro-keybindings`.
- `keybindings.txt`: fully regenerated via `/kiro-keybindings-all-twms` — now lists
  `super + ctrl + s → kiro-keybindings` under Applications & Launchers, with no `super + k` opener.
- kiro-keybindings ships from `nemesis_repo`.

### Files Modified
- etc/skel/.config/ohmychadwm/sxhkd/sxhkdrc
- etc/skel/.config/ohmychadwm/menu/ohmychadwm-menu.sh
- etc/skel/.config/ohmychadwm/keybindings.txt

## 2026.05.31

### What Changed
- Fixed a name-leakage / breakage bug: the pristine chadwm template `config.def.h.default` hardcoded `/home/erik` in the right-click root menu spawn, while the live `config.def.h` already used `~`. Because `config.def.h.default` is the template that lands in `/etc/skel` and is copied verbatim into every new user's home, the menu binding was broken for any user not named `erik` (it pointed at a non-existent `/home/erik/...` path). Caught by the `/kiro-syscheck` step-19 runtime name-leakage scan on a Kiro install.

### Technical Details
- `chadwm/config.def.h.default` line 238: `ohmychadwm_menu[]` changed `"/home/erik/.config/ohmychadwm/menu/ohmychadwm-menu.sh"` → `"~/.config/ohmychadwm/menu/ohmychadwm-menu.sh"`, matching `config.def.h`. `/bin/sh -c` performs tilde expansion to `$HOME`, so it resolves correctly for any user. `config.h` left untouched (regenerated by `make`).

### Files Modified
- etc/skel/.config/ohmychadwm/chadwm/config.def.h.default

## 2026.05.26

### What Changed
- Added a unified `super + g` keybinding to toggle **fastcompmgr** (the default compositor), matching the binding used across the other Kiro window managers. picom is intentionally kept here — ohmychadwm remains dual-compositor — so `super + p` still toggles picom.
- Relabeled the mislabeled `#Picom Toggle` comment on the `ctrl + alt + o` → `opera` binding to `#Opera` (it never toggled picom).

### Technical Details
- Created `scripts/fastcompmgr-toggle.sh` — a start/stop toggle that kills picom first (mutual exclusion, mirroring `picom-toggle.sh`) so only one compositor runs at a time.
- `sxhkd/sxhkdrc`: added the `#Compositor Toggle (fastcompmgr)` block on `super + g`; kept the `#Picom Toggle` block on `super + p`; `#Opera` relabel.

### Files Modified
- etc/skel/.config/ohmychadwm/scripts/fastcompmgr-toggle.sh (created)
- etc/skel/.config/ohmychadwm/sxhkd/sxhkdrc

## 2026.05.25

### What Changed
- De-brand (user-visible): the `Print` screenshot binding in `sxhkdrc` saved files
  as `ArcoLinux-<date>_screenshot.jpg`. Changed the prefix to `Kiro-`. Part of the
  ecosystem-wide arcolinux de-brand sweep.

### Files Modified
- `etc/skel/.config/ohmychadwm/sxhkd/sxhkdrc`

## 2026.05.21

### What Changed
- Added the four other required markdown scaffold files (created stubs for whichever of `IDEAS.md` / `TODO.md` / `CLAUDE.md` were missing) per the new ecosystem MD-scaffold rule codified in [Kiro-HQ/CLAUDE.md](/home/erik/Insync/Kiro/Kiro-HQ/CLAUDE.md#required-markdown-scaffold-every-repo). README was already substantial; left untouched.

### Files Modified
- CHANGELOG.md
- IDEAS.md (created where missing)
- TODO.md (created where missing)
- CLAUDE.md (created where missing)

## 2026.05.21

**What Changed**
Ported the ckb-next (Corsair keyboard) autostart line from the live `~/.config/ohmychadwm/` into the EDU skel mirror so new installs launch ckb-next when the package is installed.

**Technical Details**
Added a guarded one-liner in `scripts/run.sh` right after `blueberry-tray`. Bypasses the local `run()` helper because `pgrep ckb-next` (loose substring) matches the already-running `ckb-next-daemon` and falsely concludes the GUI is up — uses `pgrep -x ckb-next` instead. Whole line is gated by `command -v ckb-next` so it's a silent no-op on machines without the package.

**Files Modified**
- etc/skel/.config/ohmychadwm/scripts/run.sh

## 2026.05.01

**What Changed**
Added CLAUDE.md to provide Claude Code with architectural context for this repository.

**Technical Details**
Documents the config→compile→run flow (dwm uses C headers, not runtime config), the two-daemon keybinding split (dwm keys compiled in, sxhkd hot-reloadable), the theme system (43 `.h` files included at compile time), and a quick-reference table for common edit targets.

**Files Modified**
- CLAUDE.md (created)
- CHANGELOG.md (created)
