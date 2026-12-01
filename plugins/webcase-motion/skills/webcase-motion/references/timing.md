# Timing aprobat

Valorile de mai jos sunt cele aprobate după testare pe desktop și iPhone. Nu le „îmbunătăți” fără cerere: diferențe de 0,1–0,2s se simt.

## Easing
| Token | Valoare | Folosire |
|---|---|---|
| `EASE` | `power3.out` | apariții standard (`reveal-wipe`, intro rise), hover JS |
| `EXPO` | `expo.out` | titluri pe rânduri, intrarea primului ecran |
| `LAND` | `back.out(1.4)` | carduri care aterizează (slider, fly-cards) |
| `SOFT` | `cubic-bezier(0.25, 1, 0.5, 1)` | ritmul „soft”, 1,2s: `chars-flip` |
| `SOFT_IN` | `cubic-bezier(0.5, 0, 0.75, 0)` | zoom-ul spre poză din `dive-in` |
| `SOFT_INOUT` | `cubic-bezier(0.75, 0, 0.25, 1)` | `slide-reveal`, zoom-ul din `window-merge` |
| — | `back.out(1.6)` | fan hover (cardul se îndreaptă) |
| — | `back.out(2.5)` | iconițe/bife care „pocnesc” |
| — | `power2.out` | carduri care se opresc lin, fără recul (pin-cards) |
| — | `power2.inOut` | loader (numărătoarea), linii desenate, accordion la închidere |
| — | `expo.inOut` | foaia loader-ului care urcă |
| — | `sine.inOut` | plutire în buclă |
| CSS | `cubic-bezier(0.22, 1, 0.36, 1)` | tranziții CSS (hover, topbar, countdown) |
| CSS | `cubic-bezier(0.5, 0, 0.75, 0)` | `text-swap`: literele care pleacă (accelerează) |
| CSS | `cubic-bezier(0.2, 0.7, 0.1, 1)` | `text-swap`: literele care se așază (frânează lin) |

## Durate
- Text: 0,8s (`reveal-wipe`) · 0,9s (`split-lines`) · 1s (H1 în intro); stagger între rânduri 0,1s.
- Carduri: 0,9–1,1s; stagger 0,07–0,08s.
- Hover: 300ms CSS (ridicare/înclinare) · 550ms GSAP (fan).
- Accordion 0,4s · topbar 450ms · cifre countdown 380ms.
- Ritmul „soft” (doar animațiile noi, după ERA): 1,2s; `chars-flip` cu 0,05s între litere; `slide-reveal` 1,2s.
- `story-sticky`: poza intră 1,2s `SOFT_INOUT` (tranziție CSS pe `clip-path` și `transform`), pașii neactivi se estompează în 500ms (`--wm-ease-out`).
- `deck-slider`: cardul care pleacă urcă 0,4s `power2.in` (la anterioara: 0,35s `power2.out`), apoi se așază 0,55s `power3.out`; celelalte pornesc la 0,25s (următoarea) / 0,2s (anterioara), 0,55s `power3.out`; revenirea după o tragere scurtă 0,4s.
- `text-swap`: ieșire 0,42s (18ms între litere) → intrare 0,7s (28ms între litere) · schimbare la 4,8s · blur 14px, ±0,12em pe verticală.
- Loader: numărătoare 0,65s → conținutul iese la 0,7s (0,35s) → foaia urcă la 0,8s (0,8s) → intrarea paginii pornește la **1,3s** (după ce foaia a trecut de titlu, altfel titlul se animă sub loader).

## Când pornesc (ScrollTrigger)
| Animație | start | end | scrub |
|---|---|---|---|
| `reveal-wipe` | `top 80%` | — (o dată) | — |
| `split-lines` | `top 82%` | — | — |
| `split-sides` | `top 80%` | `center 40%` | 1.2 |
| `words-scrub` | `top 85%` | `top 40%` | true |
| `rows-wipe` scroll | `top 85%` | `bottom 45%` | 0.8 |
| `rows-wipe` enter | `top 80%` | — | — (0,16s între rânduri) |
| `pin-cards` desktop | `center 55%` | +1,8 × înălțimea ecranului | 0.6 |
| `pin-cards` mobil | `top 90%` / `top 84%` | `top 50%` / `top 42%` | 0.6 |
| `fly-cards` desktop | primul card `top 95%`→`center center`, restul fixat | +1,8 ecrane | 0.6 |
| `fly-cards` mobil | `top 90%` | `top 30%` | 0.8 |
| `cross-reveal` | `top 88%` | `top 26%` | 0.4 |
| `title-pass` (fiecare card) | `top bottom` | `bottom top` | true |
| `stack-cards` (trigger: cardul următor) | `top bottom` | `top 15%` | true |
| `chars-flip` | `top 85%` | o dată (sau invers la urcare cu `data-wm-back="hide"`) | nu |
| `slide-reveal` | `top 85%` | o dată | nu |
| `parallax` img | `top bottom` | `bottom top` | 0.5 |
| `parallax` block | `top 125%` | `bottom -25%` | 0.5 |
| `dive-in` | `top top` | `bottom bottom` (secțiune de 4 ecrane, conținut sticky) | true |
| `window-merge` | `top top` | `bottom bottom` (3 ecrane: 50% aliniere, 10% unire, 40% zoom) | true |
| `frame-close` | `bottom bottom` | `bottom top` | 0.5 |
| `story-sticky` | pasul activ = cel care trece prin mijlocul ecranului (IntersectionObserver, bandă la 50%) | — | nu (tranziții CSS) |
| `fan-emerge` deschidere | `top 45%` | `bottom top` | 0.6 |

Reguli: titlurile nu pornesc prea devreme (sub ~80% din ecran) și nici prea repede; scrub-ul legat de scroll trebuie să aibă drum lung, ca mișcarea să se vadă.

## Distanțe
- Mască de jos: +24px · din stânga: −16px · rânduri: `yPercent: 125`.
- `split-sides`: ±40% din lățimea rândului.
- Hover: −5px (carduri) / −6px (carduri mari), ±1° înclinare, fan hover −14px + scale 1,06.
- `slider-tilt`: 1,5° stânga → 6° la marginea dreaptă → max 9° în afara ecranului.
- `fly-cards`: ±62% din lățimea ecranului, ±25°, scale 1,15 (desktop); ±75%, ±16°, 1,08 (mobil).
- `cross-reveal`: 16px de la margine, imaginea de la 1,7 la 1, crucea dispare pe ultimele 8% din drum.
- `title-pass`: y de la +depth × k la −depth × k, cu k = 90 (desktop) și 30 (mobil).
- `stack-cards`: top 16px + i × 10px, cardul de dedesubt scade la 0,93.
- `chars-flip`: rotateY 90° → 0, yPercent 50 → 0.
- `slide-reveal`: mască `polygon(100% 0, 100% 0, 101% 100%, 125% 100%)` → dreptunghi plin; imaginea scale 1,5 → 1, xPercent 25 → 0.
- `parallax`: img ±15% (scale 1,3), block ±10%.
- `dive-in`: textul urcă 90% din ecran, imaginea 12%; zoom 1 → 2 din 50% 75%; cercul urcă de jos până la 30% din ecran; spațiul dintre cuvinte 0 → 4em.
- `window-merge`: ferestre 22–49% și 51–78% pe lățime, decalate (26–90% și 10–74%) → aliniate la 18–82% → unite → zoom 1,84; decorul iese în lateral cu 50%.
- `story-sticky`: mască `SLIDE_FROM` → `SLIDE_TO`, poza din interior `translateX(25%) scale(1.5)` → `none`; pașii neactivi la opacitate 0,28; ultimul pas stă fix 0,9 ecrane.
- `deck-slider`: fiecare card din spate +1,4em mai jos și −5% mai mic; cardul care pleacă se rotește −6° (anterioara: +6°) și urcă 75% din înălțimea lui, cât încape în secțiune (minus marginea oblică, minus lățime/2 × sin 6°, minus 24px); tragere ×0,6, 0,02°/px, prag 50px.
- `frame-close`: inset 0 → 8% 22% (desktop), 4% 32% (mobil); secțiunea următoare 0,75 → 1.
- Plutire: ±2px / ±1° (insigne), ±5px / ±1,5° (carduri fan pe mobil).
