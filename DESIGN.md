# CreativeBooth — Visual Identity for Video Compositions

> Este archivo es leído automáticamente por el skill de HyperFrames antes de crear cualquier composición. Contiene la paleta exacta, tipografía, patrones de animación y las reglas de diseño del proyecto.

---

## Style Prompt

Dark cyberpunk-neon SaaS. Deep indigo backgrounds, neon cyan/violet/pink/gold accents. Premium, festive, fast. YouTube Shorts format (1080×1920 px, 30fps).

---

## Colors

| Role | Value |
|------|-------|
| Canvas background | `linear-gradient(160deg, #0f0c29 0%, #302b63 55%, #1a1040 100%)` |
| Signature gradient (hero titles, CTAs) | `linear-gradient(135deg, #00d4ff, #8c5fff, #ff6b9d, #ffd700)` |
| Problem/alarm gradient | `linear-gradient(135deg, #ff6b9d, #ffd700)` |
| Action/solution gradient | `linear-gradient(135deg, #00d4ff, #8c5fff)` |
| Cyan (trust, headings) | `#00d4ff` |
| Violet (AI, creativity) | `#8c5fff` |
| Pink (celebration) | `#ff6b9d` |
| Gold (premium, finishes) | `#ffd700` |
| Body text | `#ffffff` |
| Muted text | `rgba(255,255,255,0.55)` |
| Subtle text | `rgba(255,255,255,0.75)` |
| Eyebrow / label text | `rgba(255,255,255,0.45)` |

Ambient depth layers (always include):
- Orb 1 — violet `#8c5fff`, blur 90px, opacity 0.28, top-left corner
- Orb 2 — cyan `#00d4ff`, blur 90px, opacity 0.22, bottom-right corner
- Orb 3 — pink `#ff6b9d`, blur 90px, opacity 0.15, mid-left

---

## Typography

**Font:** Poppins (Google Fonts) — the ONLY font used in video compositions.

```html
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;600;700;800;900&display=swap" rel="stylesheet" />
```

| Role | Size | Weight |
|------|------|--------|
| Hero hook text | 66–72px | 700 |
| Gradient highlight / accent | 80–110px | 900 |
| Problem statement | 90–94px | 900 |
| Solution title (brand name) | 68px | 900 |
| Eyebrow / label | 34px | 600, uppercase, letter-spacing 0.18em |
| CTA title | 84–92px | 900 |
| CTA subtitle | 44px | 400 |
| CTA button | 48–54px | 800 |
| URL / domain | 40–44px | 300, letter-spacing 4px |

Applying gradient to text (standard pattern):
```css
.gradient-text {
  background: linear-gradient(135deg, #00d4ff, #8c5fff, #ff6b9d, #ffd700);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
```

---

## Canvas

- **Dimensions:** 1080 × 1920 px (YouTube Shorts / TikTok / Instagram Reels)
- **fps:** 30
- **Safe area:** keep critical content within `80–100px` inset from all edges

---

## Scene Structure (standard SaaS promo)

| # | Scene | Start | Duration | Purpose |
|---|-------|-------|----------|---------|
| 1 | Hook | 0s | 3s | Pain-point question, logo |
| 2 | Problem | 3s | 4s | Big bold statement |
| 3 | Solution | 7s | 6s | Templates scatter reveal |
| 4 | CTA | 13s | 3s | Logo + CTA button + URL |
| 5 | Logo Reveal | 16s | 5s | `assets/logo_reveal/Logo_Reveal_9-16.mp4` |

Total: 21s. Always `tl.set({}, {}, 21)` at the end.

---

## Template Scatter Technique (Scene 3)

This is the signature move of CreativeBooth videos. Templates fly in from the corners, land tilted, then gently float.

### Step 1 — Read assets.json for real dimensions

```
landscape (1800×1200): ratio 1.5  → display 480×320 or 460×307
portrait  (1200×1800): ratio 0.667 → display 300×450
story     (600×1800):  ratio 0.333 → display 220×660
```

**Never use arbitrary width/height.** Always calculate height = width / ratio.

### Step 2 — Position 4–5 templates with absolute coordinates

Typical layout for 1080×1920:
```
portrait  left:20px   top:380px   → 300×450
landscape left:572px  top:320px   → 480×320
landscape left:45px   top:870px   → 460×307
portrait  left:748px  top:760px   → 300×450
landscape left:200px  top:1445px  → 480×320
```

Title goes `position:absolute; top:72px; z-index:10` above all templates.

### Step 3 — Load images dynamically

```js
const templates = [
  { id: "tpl-1", src: "assets/templates/portrait/1200x1800_quince.png" },
  { id: "tpl-2", src: "assets/templates/landscape/1800x1200_wedding_nancy_esteban.png" },
  // ...
];
templates.forEach(({ id, src }) => {
  const img = document.createElement("img");
  img.src = src;
  img.style.cssText = "width:100%;height:100%;object-fit:cover;display:block;";
  document.getElementById(id).appendChild(img);
});
```

### Step 4 — GSAP: fromTo (NOT from)

Use `fromTo` so the final rotation is GSAP-controlled. With `from`, templates land at 0° rotation (flat, boring).

```js
// Each template: from its corner (x/y offset + big rotation + tiny scale) to resting position
tl.fromTo("#tpl-1",
  { x: -700, y: -650, rotation: -58, scale: 0.2, opacity: 0 }, // from corner
  { x: 0,    y: 0,    rotation: -12, scale: 1,   opacity: 1,   // to resting (slight tilt)
    duration: 0.85, ease: "power3.out" },
  7.8   // ← absolute time (3rd argument!)
);
// Stagger: tpl-2 at 8.25s, tpl-3 at 8.7s, tpl-4 at 9.15s, tpl-5 at 9.6s
```

Origins for each corner:
```
top-left:     x: -700, y: -650, rotation: -58
top-right:    x:  750, y: -580, rotation:  52
bottom-left:  x: -650, y:  650, rotation: -48
bottom-right: x:  650, y:  600, rotation:  46
bottom-center: x:   0, y:  800, rotation: -20
```

Optional gentle float after landing:
```js
tl.to("#tpl-1", { y: "+=14", duration: 1.6, yoyo: true, repeat: 1, ease: "sine.inOut" }, 10.8);
```

---

## CTA Button Style

```html
<div style="
  background: linear-gradient(135deg, #00d4ff, #8c5fff);
  padding: 46px 108px;
  border-radius: 100px;
  font-size: 54px;
  font-weight: 800;
  color: #fff;
  letter-spacing: 1px;
  box-shadow: 0 20px 60px rgba(0,212,255,0.55), 0 0 0 4px rgba(255,255,255,0.14);
">Try It Free</div>
```

GSAP pulse on CTA button:
```js
tl.to("#cta-btn", { scale: 1.06, duration: 0.26, yoyo: true, repeat: 3, ease: "power2.inOut" }, 15.4);
```

---

## Logo

```html
<img src="assets/logo/CreativeBooth_logo.svg"
     style="width:210px; filter:drop-shadow(0 0 40px rgba(0,212,255,0.8));" />
```

Note: logo is NOT in assets.json. Path is always `assets/logo/CreativeBooth_logo.svg`.

---

## What NOT to Do

1. **No CSS animations for entrances** — use GSAP `from` / `fromTo` only. CSS animations are not controllable by the renderer.
2. **No `Math.random()`** — all positions must be hardcoded. Renderer captures frames non-sequentially; random values produce different positions per frame.
3. **No generic fonts** — Poppins only. Never Roboto, Inter, or system-ui.
4. **No default colors** — never `#333`, `#3b82f6`, `gray`, or CSS named colors.
5. **No `from` for template scatter** — always `fromTo` so final rotation is controlled.
6. **No arbitrary template sizes** — always calculate from the real ratio in assets.json.
7. **No `tl.set()` calls on clip elements at page load** — the element may not exist yet; use timeline position parameter instead.
8. **No non-finite `repeat`** — never `repeat: -1`; always `repeat: N`.

---

## Available Assets

```
assets/logo/CreativeBooth_logo.svg
assets/logo_reveal/Logo_Reveal_9-16.mp4   (5s, 9:16, use as final scene)

templates/landscape/ (ratio 1.5 → 480×320):
  1800x1200_wedding_nancy_esteban.png  · christmas.png · christmas2.png
  quince.png · quince2.png · sweet16.png · sweet16_2.png
  13birthday_girl.png · teen_girl_birthday.png · adult_birthday.png
  halloween.png · enchanted_forest_birthday.png · 1800x600_christmas.png (ratio 3.0)

templates/portrait/ (ratio 0.667 → 300×450):
  1200x1800_quince.png · young_woman_birthday.png · 21birthday_girl.png

templates/story/ (ratio 0.333 → 220×660):
  600x1800_christmas.png
```
