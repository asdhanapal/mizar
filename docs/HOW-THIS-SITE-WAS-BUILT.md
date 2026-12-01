# How the Skandava 3D website was built

A plain-language record of how this site was made: what was decided, why, which tools and skills
were used, which basics you need to understand it, and exactly where every image came from.

Project folder: `/Users/skandava/Desktop/Save/skandava-site`
Stack: Astro 7 · Tailwind 4 · Three.js · GSAP
Commits: `47de47a` (first dark version) → `cf84bc5` (Apple-style redesign, current)

---

## 1. The short answers to your questions

### "Which skills did you install?"

**None were installed.** Nothing was added to Claude Code for this project. Two skills that were
already available were *used*:

| Skill / tool | What it is | What I used it for |
|---|---|---|
| `frontend-design` skill (from the official plugins) | A set of design rules loaded into the conversation | Made me write a design plan (colours, type, layout) and check it against generic "AI-looking" defaults before coding |
| `claude-in-chrome` skill + the Chrome browser tools | Lets Claude open pages in your Chrome, take screenshots, run JavaScript | Checking the real page: scroll states, mobile layout, logo, bugs |
| `WebSearch` / `WebFetch` | Built-in web research tools | Reading current articles on Apple-style scroll sites, 3D assets and SEO (section 4) |
| `Bash`, `Read`, `Write`, `Edit` | Built-in file and terminal tools | Creating and editing all files, running `npm`, building, committing |

Things that were **discussed but not used**:

- **Blender MCP, Tripo, Rodin, fal.ai, Replicate, Veo, Kling, Runway.** These were described as ways
  people generate 3D models, images and video with third-party AI. None were installed or used here.
- **`ui-ux-pro-max` and the other design skills** that were available. I did not need them.
- **No MCP server was installed.** The Chrome tools were already connected; I only loaded them.

### "Where did you get the images?"

**There is no stock photography and no AI-generated imagery in this site.** Every visual is one of:

1. **Your own files** (client logos, the Skandava logo), taken from the old site.
2. **Drawn in code** (the phone screens, dashboard, code editor, search result, chat, diagrams).
3. **Rendered by the site's own 3D scene** (the two tile pictures).

The full list, file by file, is in section 8.

### "How did you think about it?"

In this order: *what does the visitor need to see* → *what must Google be able to read* → *what
makes it feel premium* → *how do I build that with the least code and the fewest downloads* →
*how do I prove it works.* Sections 5 and 6 walk through this.

---

## 2. What was built

- A marketing site for Skandava with 13 pages: home, five service pages, a CORE app page, about,
  contact, blog (index + one post), and a 404.
- Home page: a hero, then **four pinned scroll sections** (SaaS, digital marketing, web
  development, CORE). In each, a 3D object rises in the centre, slides to the right while the text
  appears on the left, animates while you keep scrolling, then lifts away as the next one rises.
- Every service page has its own pinned 3D hero.
- SEO groundwork: real HTML text, one `h1` per page, canonical URLs, Open Graph tags, JSON-LD
  structured data, generated sitemap and `robots.txt`.

The four objects:

| Section | 3D object | What it does on scroll |
|---|---|---|
| SaaS | A studio display showing an app dashboard | Billing, team and usage panels pop out in front of the screen |
| Digital marketing | Floating search, traffic and keyword cards | The stacked cards fan out |
| Web development | A laptop | The lid opens and shows a code editor |
| CORE | A phone | Rotates while its screen changes: call detected → recording → synced to CRM |

Service pages also use two more objects: a chat phone (WhatsApp) and an exploded stack of chip-style
layers (Cloud & AWS).

---

## 3. Timeline: what happened, in order

1. **Feasibility talk.** You asked whether an Apple-style 3D site is realistic with MCPs and
   skills. Answer: yes for the code, but the *assets* are the hard part.
2. **Research** (web articles): how people build scroll-driven 3D sites, which tools generate
   assets, how SEO works in 2026.
3. **Look at the old site** (`backup_archive/mizar`): an Astro 4.7 template by Majestico, already
   customised with Skandava copy and five client logos. Used only as a source of copy and logos.
4. **Decisions with you**: new folder, full company site, scroll story with light 3D, best stack for SEO.
5. **Stack check**: I ran `npm view` to get the real current versions (Astro 7.3.3, Tailwind 4.3.3,
   Three 0.186, GSAP 3.15, Lenis 1.3) instead of trusting memory.
6. **Version 1: dark theme.** Committed as `47de47a`.
7. **Version 2: bright colourful "toy" theme.** You rejected it ("looks like a toy shop").
   Never committed, deleted. See section 5.
8. **Version 3: Apple-style.** White, grey and black, one blue accent, one product. Kept.
9. **The 3D phone**, built from geometry, with screens drawn on a canvas.
10. **Chrome verification.** You asked me to check it myself. This found real bugs (section 9).
11. **Service objects** (laptop, cards, stack, chat phone) and the **SaaS display**.
12. **Showcase engine**: one scene holding all four objects with a shared scroll timeline.
13. **Spacing fixes** after your feedback (gap under the hero, empty space between sections).
14. **Logo.** First attempt used a wrong traced SVG (it misread the V as W). The real logo was a
    PNG embedded in the old `Navigation.astro`; that is what the site uses now.
15. **Header**: switched to a light bar so the green logo is readable, then made it taller.
16. **Commit** `cf84bc5`.

---

## 4. Research that shaped the decisions

I read these before building. They are mostly agency and tool-vendor blogs, so their cost and speed
claims (for example "a landing page for under $10") are best-case marketing and were **not** treated
as facts.

| Topic | Source | What I took from it |
|---|---|---|
| Apple-style scroll sites | builder.io `/blog/3d-gsap` | The "video → frames on a canvas → scrubbed by scroll" technique, and its warnings: keep it lower on the page, avoid scroll-jacking, optimise images, test on slow devices |
| Apple-style scroll sites | mindstudio.ai (animated 3D sites with Claude Code) | Generate the visuals first because they decide the look; `prefers-reduced-motion` and mobile autoplay rules |
| Apple-style scroll sites | vulk.dev (Apple-style scroll website with AI) | The five building blocks: Lenis + GSAP loop, pinned scenes, scrubbed media, staggered text, beat-based art direction. Also: top-tier bespoke 3D is still studio work |
| 3D assets with AI | harknessai.nz and the `ahujasid/blender-mcp` repo | Blender + Claude works for simple shapes, struggles with organic detail; paid credits for the AI model generators |
| Asset MCP options | fast.io "best MCP servers for creative AI" | Names of the image/video/3D MCPs (fal.ai, Replicate, Tripo…). Background only |
| Design trends | index.dev web design trends 2026 | 3D moving from "one floating hero object" to a scroll-tied storytelling layer |
| How Google works | developers.google.com SEO starter guide | Crawl → index → rank; no guarantees; changes take hours to months |
| Ranking factors | yellowhead.com, aioseo.com case studies | Content quality and intent matter more than raw speed; authority and time matter |
| SEO tooling | `AgriciDaniel/claude-seo`, gautamkhorana.com, seo-kreativ.de | Ways to audit a site with Claude and Lighthouse. **Not run on this site** (see section 11) |
| Framework choice | alexbobes.com Astro vs Next.js | Astro ships far less JavaScript on content pages, which helps Core Web Vitals |

---

## 5. How I thought about the design

### 5.1 The version that failed, and why

Version 2 used cobalt, yellow and mint, glossy "toy brick" 3D shapes and chunky offset shadows. I
had read "bright theme + interesting assets" as "colourful and playful". You said it looked like a
toy shop and asked for apple.com.

**Lesson written into my notes:** when you name a reference site, copy *its* conventions first
(palette, type scale, rhythm) and only then add personality. Do not invent a look from an adjective.

### 5.2 What "Apple-like" means here

I broke apple.com's look into rules and followed them literally:

| Rule | How it shows up in the site |
|---|---|
| Almost no colour | White `#fff`, light grey `#f5f5f7`, black tiles, text `#1d1d1f`, secondary text `#6e6e73` |
| One accent | Logo green `#227e0d` for buttons and links (it was blue until the logo colour was adopted) |
| Huge, tight, centred headlines | `h1` up to ~98px (5.75rem on a 17px root), weight 600, letter-spacing −0.035em, line-height 1.03 |
| System font | `SF Pro Display, -apple-system, …, Inter` so it renders as San Francisco on Apple devices |
| Big rounded tiles | 28px radius, black and grey checkerboard |
| One product doing the talking | A single 3D object per section, nothing else competing |
| Pinned scroll storytelling | Sticky 100vh stages whose content changes as you scroll |
| Words that light up on scroll | The "Great software is not found by accident…" paragraph |
| Quiet nav | A thin translucent frosted bar |

The `frontend-design` skill added a second check: list the look I was about to produce and compare
it to the clichés of generated pages (ALL-CAPS eyebrow labels, a gradient on one headline word,
identical rounded cards, arrows on every link). I removed those from the design.

### 5.3 Why these four objects

Each object is a picture of what the service actually is:

- **SaaS → display with dashboard + popping panels.** A SaaS product is a dashboard plus billing,
  users and usage. Pulling those panels forward shows the parts.
- **Digital marketing → search, traffic and keyword cards.** That is literally what SEO/marketing
  produces: rankings, traffic, keywords.
- **Web development → laptop opening onto code.** The universal picture of building websites.
- **CORE → phone with three screens.** CORE is an Android app, so the phone tells its story:
  detect → record → sync.

### 5.4 Why 3D is an enhancement, not the page

You wanted a site that ranks on Google **and** looks like Apple. Those pull in opposite directions
(3D is heavy, Google likes light HTML), so the rule is:

> Every word, heading, link and image description is normal HTML that exists without any JavaScript.
> The 3D scene is layered on top only when the browser can handle it.

That is called **progressive enhancement**. Concretely:

- Text is in the HTML, so Google reads all of it.
- The 3D code (~149 KB gzipped) is loaded **on demand**, when the browser is idle.
- It is skipped for visitors who asked for reduced motion, who are on data-saver, or who have very
  low-power devices, and it is skipped if WebGL is unavailable.
- In those cases the page shows a plain stacked layout with flat 2D mockups instead. Nothing is missing, just static.

---

## 6. Why this stack

| Choice | Why |
|---|---|
| **Astro 7** | Generates ready-made HTML pages. Ships almost no JavaScript unless you ask. Best fit for a site that must rank. (mizar was on Astro 4.7, an old version) |
| **Tailwind 4** | Fast styling with small CSS output; design tokens in one file (`src/styles/global.css`) |
| **Content collections** (`src/content`) | Services and blog posts are Markdown files with structured fields (title, SEO title, FAQ…). Adding a page = adding a file |
| **Three.js** | The standard library for 3D in the browser (WebGL) |
| **GSAP + ScrollTrigger** | Only for the word-by-word text reveal. Loaded lazily |
| Not chosen: **Next.js** | More JavaScript per page; only worth it for an app, not a marketing site |
| Not chosen: **AI video frames** | Needs paid accounts and heavy downloads; also worse for mobile and SEO |

---

## 7. The basics you need to understand (and how each is used here)

You do not need to know all of this to *run* the site. You need it to *change* the 3D parts with confidence.

### 7.1 Web basics
- **HTML / CSS / JavaScript.** HTML is the content, CSS the look, JavaScript the behaviour.
- **Static site generation (Astro).** `npm run build` turns every page into a finished `.html`
  file in `dist/`. Visitors and Google get complete pages instantly.
- **Components** (`.astro` files) are reusable pieces (`Header.astro`, `Footer.astro`).
- **Content collections.** `src/content/services/*.md` holds each service as a Markdown file with
  structured fields. `src/content.config.ts` defines the allowed fields and Astro checks them.
  (A colon in a title once broke the build until I quoted the value. YAML is strict.)
- **Design tokens** live in `src/styles/global.css` (`--color-blue`, `--color-fog`, …) so changing a
  colour in one place changes the whole site.

### 7.2 Three.js basics (the 3D library)
A 3D scene needs five things:

| Piece | Meaning | In this project |
|---|---|---|
| **Scene** | The world that holds everything | One scene for the home page |
| **Camera** | Where you look from | `PerspectiveCamera`, field of view 40°, 10 units back |
| **Renderer** | Draws the scene to a `<canvas>` | `WebGLRenderer` with a transparent background so the white page shows through |
| **Mesh** | A visible object = geometry (shape) + material (surface) | Every piece of every object |
| **Lights** | Without light nothing is visible | One directional light plus an environment map |

Other ideas that mattered:

- **Environment map / reflections.** Metal and glossy plastic look real only when they reflect
  something. I used Three's built-in `RoomEnvironment` (a small fake studio room generated in code)
  instead of downloading an HDRI photo. No image file needed.
- **PBR materials.** `MeshPhysicalMaterial` has `metalness` (0 = plastic, 1 = metal), `roughness`
  (0 = mirror, 1 = matte) and `clearcoat` (a glossy lacquer layer). The phone frame is dark metal
  (`metalness 0.9`, `roughness 0.32`); the laptop is brushed silver.
- **Tone mapping.** `ACESFilmicToneMapping` makes highlights look filmic. Screens use
  `MeshBasicMaterial` with `toneMapped: false` so UI colours stay exact and screens look self-lit.
- **Groups and pivots.** A `Group` moves/rotates its children together. The laptop lid is a group
  whose origin sits on the back edge, so rotating the group makes it swing open like a hinge.
- **Transforms.** `position`, `rotation` (in radians, not degrees) and `scale`.
- **The animation loop.** `requestAnimationFrame` calls a function ~60 times a second; each call
  updates positions and renders one frame.
- **Cleaning up.** Geometries, materials and textures hold GPU memory. The code keeps lists of them
  and calls `.dispose()` in `destroy()`.

### 7.3 How each object was built
No 3D models were downloaded. Every object is built from a few primitives.

**Phone** (`src/scripts/scene.ts` → `buildPhone`)
1. Draw a rounded rectangle outline with a `Shape` (four straight lines and four arcs).
2. `ExtrudeGeometry` pushes that outline into a slab and adds a rounded `bevel`, which gives the
   glossy edge highlight of a real phone.
3. A black rounded plane sits on the front (the bezel) and a slightly smaller plane on top of it is the screen.
4. Four small `RoundedBoxGeometry` boxes are the side buttons.
5. **UV fix:** a `ShapeGeometry`'s texture coordinates are in shape units, not 0–1, so I recompute them
   from each vertex position so the picture maps correctly onto the screen.

**Laptop** (`stage.ts` → `buildLaptop`): base = rounded box; keys = a transparent texture of drawn
keys laid on top; lid = rounded box inside a hinge group; screen = a plane on the lid's underside
(which faces the viewer after the lid rotates up ~106°).

**Cards** (`buildCards`): each card is a thin extruded rounded rectangle plus a plane carrying its
drawn face (search result, traffic chart, keywords). Scroll blends each card from a "stacked" pose to a "fanned" pose.

**Chip stack** (`buildStack`): four rounded slabs, each with a top texture (label + circuit grid).
Scroll increases the vertical gap between them (an "exploded view").

**SaaS display** (`buildSaas`): a big rounded box (the display), a black bezel, a screen plane
with the dashboard texture, a neck and a foot, and three floating cards (billing, team, usage).

### 7.4 Drawing textures with the Canvas 2D API
Every screen is *drawn by code*. A hidden `<canvas>` is created, drawn on with commands like
`fillRect`, `arc`, `bezierCurveTo`, `fillText`, then wrapped in a `CanvasTexture` and used as a
material map.

Details that matter: set `colorSpace = SRGBColorSpace` so colours are not washed out, and
`anisotropy` (up to 8) so text stays sharp at an angle. The three phone screens are 540×1189 px.

### 7.5 Scroll-linked animation basics
- **Pinning with CSS `position: sticky`.** A section is made very tall (for example 250vh). Inside it a
  100vh child is `sticky; top: 0`, so it stays on screen while you scroll through the tall section.
- **Scroll → progress.** Progress = (current scroll − section start) ÷ (section length), clamped to 0–1.
- **Interpolation:** `lerp(a, b, t)` blends two values; `smoothstep` (`t*t*(3-2t)`) makes the blend ease in and out.
- **Easing curves.** `1 − (1−t)^2.4` starts fast and settles; `t^2.2` starts slow and accelerates. Choosing which
  object uses which is what made the hand-off look continuous (section 10).
- **GSAP ScrollTrigger** scrubs the text colour
  word by word in the statement paragraph.

### 7.6 SEO basics used
- Real text in HTML, one `h1` per page, a unique `<title>` and meta description per page.
- `canonical` URL, Open Graph tags (link previews), `sitemap-index.xml`, `robots.txt`.
- **JSON-LD structured data**: `Organization`, `WebSite`, `ProfessionalService`, `Service`,
  `SoftwareApplication` (CORE), `FAQPage`, `BlogPosting`, `BreadcrumbList`.
- Fast pages: tiny JavaScript for every page except the 3D parts, images lazy-loaded, sizes set to avoid layout jumps.
- **Honest limit:** all of this only removes technical obstacles. Rankings still depend on content quality, authority (links) and time.

### 7.7 Accessibility and performance basics
- The 3D `<canvas>` is `aria-hidden` (decorative). All meaning is in the text.
- `prefers-reduced-motion` turns off the 3D scene, smooth scrolling and animations.
- Pixel ratio capped at 2 so phones do not render millions of extra pixels.
- Rendering pauses when the 3D area is off-screen or the tab is hidden, and resumes when it returns.
- The 3D code is loaded with a dynamic `import()` only when needed.

### 7.8 Tooling
Node.js and npm (packages), Git (history), TypeScript's compiler for type-checking the 3D files,
`sharp` (an image library) for cropping/compositing logo and preview images, Chrome for verification.

---

## 8. Where every image and asset came from

**Rule of thumb:** nothing was downloaded from a stock or AI image site.

| File / asset | What it is | Where it came from |
|---|---|---|
| `src/assets/clients/gsquare-logo.webp`, `rayala-logo.svg`, `seagreen-logo.jpg`, `gra-logo.png`, `logonw-logo.webp` | Client logos on the home page | **Copied unchanged from your old site** (`backup_archive/mizar/public/clients/`). I did not check whether you have permission to display each client logo publicly. That is worth confirming. |
| `public/logo.png` | The Skandava logo (green diamond + "SKANDAVA") | **Extracted from your old site**: it is a base64-encoded PNG (845×221) embedded in `mizar/src/components/headers/Navigation.astro`, lines 142–150. Used as it is. |
| `public/favicon.png`, `public/apple-touch-icon.png` | Browser tab and phone home-screen icon | Cropped from `logo.png` (the diamond only) with the `sharp` library |
| `public/og.png` | The picture shown when a link is shared | Generated with `sharp`: white canvas + `logo.png` + headline text rendered from an SVG snippet (Helvetica/Arial) |
| `src/assets/tiles/tile-whatsapp.png`, `tile-cloud.png` | The two 3D pictures in the "And the rest of what we build" tiles | **Rendered by this site's own 3D scene.** I opened the service pages in Chrome, called `canvas.toDataURL()` on the WebGL canvas (transparent background), and a small temporary Node script on port 4400 saved the files. The script was deleted afterwards. |
| Phone screens, dashboard, code editor, laptop keyboard, search-result card, traffic chart, keyword card, chat screens, billing/team/usage panels, chip-stack labels | Everything you see *on* the 3D objects | **Drawn by code at runtime** with the Canvas 2D API in `src/scripts/scene.ts` and `src/scripts/stage.ts`. No image files. |
| `src/components/art/*.astro` (phone, chat, search, code window, diagram, dashboard) | Flat fallback mockups shown when 3D is unavailable | Written by hand in HTML/CSS/SVG |
| Reflections on metal/glass | Lighting | Three.js built-in `RoomEnvironment` (generated in code, no HDRI file) |
| Fonts | Text | System font stack (San Francisco on Apple devices); `Inter Variable` from the `@fontsource-variable/inter` npm package as the fallback. |

**Content that is invented (please read before launch):**
- Names and numbers inside the mockups (Ravi Kumar, Priya S., Anita M., Sunrise Bakery, "12,480 users",
  "$48.2k", "72%") are made-up sample data, not real customers or results.
- The SaaS and web-development service copy, the blog post, and several headlines were written by me.
- The About page and CORE page copy were adapted from your old site's content.
- The old site's "works" (NexaCore, QuantumFlow…), sample blog posts and testimonial were template placeholders and were **not** reused.

**Not used anywhere:** Unsplash, Pexels, Freepik, Shutterstock, Sketchfab, Poly Haven, any downloaded
`.glb`/`.gltf` model, any AI image or video generator.

Screenshots I took while checking the site were only for my own review, are not part of the project, and were kept in temporary folders.

---

## 9. Problems found while building, and how they were fixed

Most of these were only found because the page was opened in a real browser.

| # | Problem | Cause | Fix |
|---|---|---|---|
| 1 | The 3D phone froze after switching tabs and coming back | The render loop stopped when the tab was hidden and nothing restarted it | One `sync()` function: run only while *(scene on screen) AND (tab visible)*; it re-runs on `visibilitychange` |
| 2 | A component showed old colours after I changed the file | The dev server had cached a stale copy | Restarted the dev server (rule: if CSS looks stale, restart `npm run dev`) |
| 3 | My test scroll jumps did not land | The site's CSS has `scroll-behavior: smooth`; a background tab cannot finish the animation | Test with `scrollTo({ behavior: 'instant' })` |
| 4 | A page failed to compile | Astro read `{ … }` in the code-editor sample as an expression | The sample is a string passed with `set:html` |
| 5 | Build failed on a service page | A colon inside an unquoted YAML title | Quoted the values |
| 6 | A stray "phone" shape at the bottom of every screenshot | It was Astro's dev-toolbar button, visible only in development | Confirmed with `document.elementsFromPoint`, ignored |
| 7 | Could not shrink the browser to phone width | The window would not resize below a minimum | Loaded the page inside a 390px-wide `<iframe>` (media queries and `innerWidth` follow the iframe) |
| 8 | 3D animation did nothing in my Chrome tab | The tab was in the background, and browsers pause `requestAnimationFrame` there | Added **dev-only hooks**: `window.__showcase.snap()` and `window.__stage.snap(p)` render one frame at a chosen scroll state |
| 9 | Big gap between hero text and the first object | The object rested too low | Raised its "peek" height (`DROP` in `showcase.ts`) |
| 10 | Huge empty space between sections | The old object left while the new one was still below the screen | Overlapped the hand-off and used different easing (section 10) |
| 11 | Tiny white smudges on the SaaS screen before the panels pop out | Panels were scaled to 30% but still visible | Hide them until they start moving (`visible = e > 0.03`) |
| 12 | Cloud stack labels turned sideways and hid each other | Too much rotation, too little tilt | Less rotation, more tilt toward the viewer |
| 13 | Laptop overlapped the headline | Object sat too far left | Moved it right, scaled it down |
| 14 | Wrong logo | The first file I found was a traced SVG that read "SKANDAWA" | Found the real PNG in `Navigation.astro`; spelling is **SKANDAVA** |
| 15 | Green logo unreadable on the dark nav | Dark green on dark grey has low contrast | Switched to a light frosted nav bar |
| 16 | Lazy images looked missing in test screenshots | `loading="lazy"` images do not load in a hidden tab | Only a test artefact; real visitors are fine |

---

## 10. How the scroll timeline works (the heart of the home page)

### 10.1 The idea
Four sections, four objects, **one** 3D scene. Each object has a life with five phases:

```
                 ┌──────────── section i (tall, text pinned) ────────────┐
scroll  →  enter │ move │            hold (object animates)         │ exit │
object     rises   slides   laptop opens / cards fan / panels pop /    lifts
           to      to the   phone screens change                       away
           centre  right
```

Times are measured in **viewport heights** (`vh`), see `src/scripts/timeline.ts`:

| Constant | Value | Meaning |
|---|---|---|
| `enterLen` | 0.6 vh | How long the incoming object takes to rise (overlaps the previous section's exit) |
| `moveLen` | 0.5 vh | How long it takes to slide from centre to the right |
| `exitLen` | 0.6 vh | How long the outgoing object takes to leave |
| block length | 260vh | Set in `index.astro`. Longer = more scrolling per section |

`phases(scrollY, viewportHeight, section, isFirst)` returns, for one object: `visible`, `enter`,
`move`, `a` (progress of its own animation while holding), `exit`, and `text` (opacity of that
section's text). It is a pure function, which makes it easy to reason about and test.

### 10.2 The hand-off trick
Two objects crossing the screen can leave an empty middle. What fixed it:

- The **outgoing** object accelerates away: `y += 5.9 × exit^2.2` (slow at first, then fast).
- The **incoming** object rises fast at the start: `1 − (1 − enter)^2.4`, and starts already close to mid-screen.
- Result: at the half-way point the old one is still in the upper half and the new one already in
  the lower half, so they touch in the middle. No blank band.
- The first object is special: it *peeks* from the bottom of the hero (`DROP[0] = 2.6`); the others rise to mid-screen (`DROP = 0.7`).

### 10.3 Wide screens vs phones
On wide screens the object slides to the right and the text sits on the left. On narrow screens
(`aspect ratio < 1.2`) the text is on top, centred, and the object sits below it, smaller.
Each object declares both layouts (`wide`, `narrow`: x, y, scale) in `stage.ts`.

### 10.4 File map

```
src/
  site.ts                    name, url, nav links, placeholder email
  content.config.ts          allowed fields for services/blog Markdown
  content/services/*.md      the five service pages (title, SEO, FAQ, features)
  content/blog/*.md          blog posts
  layouts/Base.astro         <head>: SEO tags, JSON-LD, icons; header/footer
  components/
    Header.astro Footer.astro PageHero.astro
    art/*.astro              flat 2D mockups (fallback when 3D is unavailable)
  pages/
    index.astro              home (hero, four sections, statement, tiles, clients, CTA)
    core.astro about.astro contact.astro 404.astro
    services/index.astro     services/[slug].astro     (each has a 3D hero)
    blog/index.astro         blog/[slug].astro
    robots.txt.ts
  scripts/
    timeline.ts              scroll → phases (no 3D, tiny)
    home.ts                  home page controller: Lenis, text reveal, section tracking
    showcase.ts              the single scene with four objects for the home page
    stage.ts                 builders for all objects + the one-object stage for service pages
    scene.ts                 shared helpers, the phone builder and CORE screen drawings
    service.ts               service page controller
    reveal.ts                tiny "fade in when visible" helper
  styles/global.css          design tokens, buttons, tiles, typography
  assets/clients, assets/tiles   logos and the two 3D renders
public/                      logo.png, favicon, touch icon, og.png
docs/                        this document
```

### 10.5 Recipes: how to change things

| I want to… | Edit |
|---|---|
| Change a colour or the blue | `--color-*` values at the top of `src/styles/global.css` |
| Change the hero or a section's words | `index.astro` (arrays `showcase` and `chapters`) |
| Edit a service page | `src/content/services/<name>.md` |
| Scroll longer/shorter per section | `len` values in `index.astro` (in `vh`) |
| Faster/slower hand-off | `enterLen`, `moveLen`, `exitLen` in `timeline.ts` |
| Move an object left/right/up/down or resize it | `wide` / `narrow` in its builder in `stage.ts` |
| Make an object peek higher/lower | `DROP` in `showcase.ts` |
| Change what is on a screen | The `draw…` functions in `scene.ts` / `stage.ts` (Canvas 2D drawing) |
| Add a new 3D object | Write `buildX(c: Ctx): Built` in `stage.ts`, add it to `builders` and to `kinds` in `services/[slug].astro` |
| Add a new service | Add a Markdown file in `content/services/` and map its slug in `[slug].astro` |
| Re-render the tile pictures | On a service page in dev: `window.__stage.capture(w, h, progress, {x, y, s})` returns a transparent PNG (data URL) |
| Run it | `npm run dev` · build: `npm run build` · check the build: `npm run preview` |

---

## 11. Honest limits and what is still to do

### Not verified
- **Only tested in Chrome on a Mac**, plus a 390px-wide frame for mobile layout. Not tested in Safari,
  Firefox, or on real iPhones/Android phones. 3D performance on older phones is unknown.
- **Scrolling was checked by jumping to scroll positions**, because the browser tab was in the
  background. I did not watch a live, smooth scroll, so the *feel* (speed, pacing) needs your eyes.
- **Lighthouse and Core Web Vitals were never run.** I measured file sizes only: home page script
  1.4 KB, 3D code about 149 KB gzipped (loaded when idle), GSAP 27 KB, Lenis 5 KB.
- **Accessibility was not audited** with a screen reader. The canvas is hidden from assistive
  technology and the text is real HTML, but that is not a full audit.
- **The mobile menu** with the taller header was not opened and checked.

### Placeholders and decisions you must make
- `src/site.ts`: the email `hello@skandava.com` is a placeholder, there is no phone number, and the
  domain `skandava.com` is assumed.
- **The contact form does not send anything.** It opens the visitor's email app. Connect a real
  backend (for example a Cloudflare function, Resend or Formspree).
- **Client logos:** confirm you may show them.
- **Case studies / testimonials:** none included on purpose (the old ones were template placeholders).
- **Sample data** in the mockups (names, numbers) should stay clearly illustrative.
- The two tile pictures are **static renders**. If you change the 3D objects, re-render them (recipe in section 10.5).

### Housekeeping
- `package.json` still lists three font packages that are no longer imported
  (`bricolage-grotesque`, `instrument-sans`, `space-grotesk`). They are harmless but can be removed.
- The dev-only hooks (`window.__showcase`, `window.__stage`) are guarded by `import.meta.env.DEV`
  and are not included in the production build.
- Library licences (Three.js, GSAP, Lenis, Astro, Tailwind) are your responsibility to review before a commercial launch.

### Before you launch
1. Real email/phone, real domain, real contact-form backend.
2. Add the site to Google Search Console and submit `sitemap-index.xml`.
3. Add analytics.
4. Run Lighthouse on the built site (`npm run build && npm run preview`) and on a real phone.
5. Write real case studies and more blog posts. Content and links are what move rankings; the technical setup only removes obstacles.
6. Deploy (Cloudflare Pages, Netlify or Vercel all work with `dist/`).

---

## 12. How to learn this yourself, and how to ask for changes

### A sensible learning order
1. HTML, CSS and JavaScript basics (MDN Web Docs).
2. The Astro tutorial (docs.astro.build).
3. The Three.js manual and examples (threejs.org). Start with "scene, camera, renderer, mesh".
4. The Canvas 2D API tutorial (MDN) for drawing the screens.
5. CSS `position: sticky`, then GSAP ScrollTrigger docs (gsap.com) for scroll animation.
6. Google Search Central's SEO starter guide (developers.google.com/search).

### How to ask Claude for changes so it lands first time
- **Name a reference and say what to copy** ("like apple.com's iPhone page: white, huge centred
  type, one product"), not only an adjective ("bright", "modern").
- **Say the order and motion you want** ("1 SaaS, 2 marketing, 3 web, 4 CORE; each object starts
  centred and slides right").
- **Say what is wrong in plain words** ("too much gap under the hero", "empty space between
  sections"). That is enough to find and fix the cause.
- **Ask it to check in Chrome** for anything visual. Layout and 3D problems are hard to see from code alone.
- **Ask for a commit** when you are happy, so you can always go back.

### Glossary
| Term | Meaning |
|---|---|
| **WebGL** | The browser feature that draws 3D on your graphics chip |
| **Three.js** | A JavaScript library that makes WebGL much easier |
| **Mesh** | A 3D object = shape (geometry) + surface (material) |
| **Texture / UV** | A picture wrapped on a shape; UVs say which part of the picture goes where |
| **PBR** | Physically based rendering: metalness/roughness materials that react to light realistically |
| **Environment map** | A surround image the shiny surfaces reflect |
| **Bevel** | A small rounded edge that catches light |
| **Canvas 2D** | Drawing shapes and text with code onto a flat picture |
| **Lerp** | Linear interpolation: blending between two values |
| **Easing** | Making a change start slowly, end slowly, or both, instead of moving at a constant speed |
| **Pinned / sticky section** | A section that stays on screen while you scroll through a taller container |
| **Progressive enhancement** | A plain working page first, fancy extras only when the browser can handle them |
| **SSG** | Static site generation: pages are built ahead of time as HTML files |
| **JSON-LD** | A block of data in the page that tells search engines what the page is about |
| **Core Web Vitals** | Google's speed and stability measurements (LCP, INP, CLS) |
| **Lazy loading** | Loading something only when it is needed |

---

## 13. Changes made after this document was first written

| Change | Why |
|---|---|
| **Accent colour blue → logo green** (`#227e0d`, lighter `#5dd435` on dark screens). The two tile pictures were re-rendered | You asked for the site to use the logo green |
| **Lenis smooth-scroll removed; native scrolling** | It fought the browser's own wheel/touch scrolling and made swipes skip or stall |
| **Scroll timing measured with a fixed 100vh probe** instead of `innerHeight` | On phones the address bar changes `innerHeight` mid-swipe and made objects jump |
| **Shorter chapters (~0.37 screens), last chapter longer, text fades later** | One swipe should reach the next chapter, and the last chapter should need one more swipe to leave |
| **Three chapters for SaaS, marketing and web development** (like CORE) | You asked for more wording and scrolling content |
| **Network / DNA / mesh art behind each 3D object** and softer gradient washes | You asked for abstract elements and gradients |
| **Om Shakthy added to the clients; all client logos in full colour on white cards** | You asked for it |
| **Contact form sends real email through Resend** (see `docs/CONTACT-FORM-SETUP.md`) | The old form only showed a thank-you message |
| **Search titles and descriptions tightened**, brand no longer repeated, OG image size/alt, contact point in structured data | Site audit: five titles were too long, one description too long |
| **Rayala logo converted from a 46 KB SVG to a 4.6 KB image** | Site audit: it was the heaviest logo and was shipped twice |
| **Privacy notice page**, linked from the footer and the contact form | The form collects personal data. The text describes only what the site does today. **Have it reviewed before launch and update it if you add analytics** |
| **Mobile menu "Book a consultation" button; blog posts end with a call to action** | Site audit: dead ends |
