# events.abdulrahman.im

A small, static events hub for the student hackathons, game jams, and developer
sprints hosted by AbdulRahman at FIC.

It is intentionally plain HTML and CSS. No framework, no build step, no tracking.

## Pages

- `index.html` - events hub (`events.abdulrahman.im`)
- `404.html` - not-found page
- `styling/style.css`, `js/main.js`, `assets/` - hub assets
- `hack-dev/` - standalone Hack-Dev site (`hackdev.abdulrahman.im`) with its own
  `index.html`, `styling/`, `js/`, and `assets/`

## Local preview

From the project root:

```bash
python -m http.server 4173
```

Then open `http://localhost:4173`.

Any static server works, including `npx serve`.

## Deploy

The site has no build step and is two separate deployments.

**Events hub** - point the host at the repository root:

- Framework preset: None
- Build command: none
- Build output directory: `/` (repository root)
- Custom domain: `events.abdulrahman.im`

**Hack-Dev** - point a second project at the `hack-dev/` folder:

- Framework preset: None
- Build command: none
- Build output directory: `hack-dev`
- Custom domain: `hackdev.abdulrahman.im`

For GitHub Pages, publish the repository root for the hub. The `hack-dev/` folder
can be served as its own site from any static host.

## Updating the event

Date and venue are deliberately marked as pending. When they are confirmed,
update them in two places:

- `hack-dev/index.html` inside `.meta-bar`
- `index.html` inside `.event-facts`

The schedule is in `hack-dev/index.html` and can be edited row by row.

## Waitlist webhook

The Hack-Dev waitlist posts directly to a Discord webhook from
`hack-dev/js/main.js`. Each submission shows up as an embed with the name, email,
date of birth, college ID, and grade/section. The form has native validation, a
hidden honeypot field, and a 30-second client-side cooldown.

The webhook URL is visible to anyone who views the page source. That is fine for
a small student event, but it can be spammed. If that happens:

1. Rotate the webhook in Discord.
2. Replace `WEBHOOK_URL` in `hack-dev/js/main.js`.
3. For a permanent fix, proxy the request through a small Cloudflare Worker so
   the real webhook stays private. Point `WEBHOOK_URL` at the Worker instead.

To change where submissions go, edit the single `WEBHOOK_URL` constant in
`hack-dev/js/main.js`.

## Adding another event

1. Add another card in `index.html` linking to the event URL.
2. If the event gets its own site, duplicate `hack-dev/` into a new folder and
   update its content, assets, and metadata.
3. Add the new URL to `sitemap.xml` only if it is hosted on the same domain.

## Design notes

The visual system follows the main portfolio:

```css
--bg: #011a0f;
--bg2: #072b1c;
--text: #ffffff;
--text2: #d5ebe2;
--btn: #03bd98;
```

- Excalifont for display and body text.
- Double frame: teal outer border, light mint inner border.
- Solid one-pixel rules instead of cards everywhere.
- System monospace only for small technical details such as times and the meta
  labels.

Excalifont is by Excalidraw and is distributed under the SIL Open Font License.
The local file is the Latin subset served by Excalidraw.
