# v5 audit: three passes

Tested in the browser pane at 1234×949 (desktop) and at 375×667 and 375×812 (phone). Served from `localhost:5180`.

## Pass 1: Full-stack developer

| # | Finding | Fix | Status |
|---|---|---|---|
| D1 | In checkout, focus landed on the step heading, not the input. Typing went nowhere and Enter did nothing | Focus the step's input first, then fall back to the heading | Fixed, checked |
| D2 | Chapters stayed on 01/03 when reduced motion was on | Chapter switching now runs before the reduced-motion early return | Fixed, checked (steps 01→02→03; all statement words show) |
| D3 | The menu's Order button picked up the giant serif link style | Scoped the link style to `.menu ol a` | Fixed, checked |
| D4 | Tab could leave the open menu and reach the page behind it | `inert` on main, footer and order bar while the menu is open; Esc closes it and returns focus | Fixed, checked (nothing outside the menu can take focus) |
| D5 | The menu button's accessible name was "Menu Open menu" | The visible label is `aria-hidden` | Fixed |
| D6 | The browser kept an old checkout from cache during testing | The real site needs versioned file names or no-cache HTML | Note for deploy |
| D7 | Phone numbers in Bangla digits or with +880 | Normalised to `01XXXXXXXXX`. Checked: ০১৭১২৩৪৫৬৭৮ → 01712345678 | Checked |
| D8 | Order flow end to end | Red, 2 pairs, outside Chattogram, total ৳679. The order page shows items and total only. sessionStorage is cleared after ordering, and utm/fbclid stay in the URL | Checked |
| D9 | Console errors and failed requests | None. The hero film plays (readyState 4) | Checked |

## Pass 2: Senior UX designer

| # | Finding | Fix | Status |
|---|---|---|---|
| U1 | On a 375 px phone, the colour image was below the buttons, so picking a colour changed nothing you could see | On phones the image sits above the buttons (48% of the screen) | Fixed, checked |
| U2 | Two Order buttons on screen at once (chapter button + order bar; packs/end button + order bar) | Chapter button hidden on phones. The order bar hides while a big Order button is visible | Fixed, checked |
| U3 | After choosing red, the wheel photos further down still glowed blue | Photos are tinted to the chosen colour | Fixed, checked |
| U4 | After Edit on the review step, you had to walk through every later step again | Edit → change → "Save and review" goes straight back | Fixed, checked (phone edited, back on step 7 with the new number) |
| U5 | The phone's back button inside checkout left the page | Each step is a history entry, so Back goes to the previous step | Checked |
| U6 | Lost typing on refresh | Progress is saved for the tab session | Built |
| U7 | First screen on a phone | Headline, one-line benefit, a full-width Order button with the price, and "Pay cash when it arrives" all fit at 375×667 | Checked |
| U8 | Tap targets | Header Order raised from 42 to 44 px. The only smaller elements are the hidden radio inputs; their whole label row (76 px) is the tap target | Fixed, checked |
| U9 | Plain words | Copy reworded for non-technical riders: "Screw them on by hand", "the same valve a petrol-pump air hose fits" | Done |

## Pass 3: Awards judge

What would score:
- One clear idea from start to finish: dark, one light.
- The real NG logo and the corner-bracket labels from the brand board are used as the signature, and only there.
- The motion has a purpose:
  - The headline blurs in word by word.
  - The film zooms as you scroll.
  - Words light up and the last one takes the LED colour.
  - The 01/03 chapters swap images and reveal titles letter by letter.
  - The colour picker wipes the image to the new colour.
  - The spoke shot rises through "Darkness ends here".
- The whole page picks up the colour you choose: dots, statement, photos, checkout bar.

What still holds it back (needs your input or credits):

| # | Gap | What it needs |
|---|---|---|
| A1 | No premium motorcycle footage or stills. The road shot is a cropped commuter bike | Your premium bike photos, or about 10–20 Higgsfield credits for 2–3 stills (over the 100 cap, so your call) |
| A2 | The colour renders are 480×600 and look soft at full height on desktop | Re-render from the Blender model at 1600×2000. Free, takes local render time |
| A3 | The hero film is studio only. Nothing shows a wheel moving at night | A riding clip. Real footage is best; otherwise generated, which costs credits |
| A4 | No Bangla version | Planned after the English copy is approved |
| A5 | Delivery days, battery life and rain use are marked "confirm" | Your facts |
| A6 | No Facebook, Instagram, Messenger or WhatsApp links | Your page links |

## Second round (after review)

| # | Finding | Fix | Status |
|---|---|---|---|
| R1 | Rise: the spoke photo covered "Darkness ends here" completely, so the two never read together | The words sit in front at 28% white with a soft shadow, and the photo rises behind them | Fixed, checked |
| R2 | Desktop checkout was a thin column with empty black on both sides | Form on the left, a dot-matrix render of the chosen light on the right (your login-page reference). Phones unchanged | Fixed, checked |
| R3 | The phone header was crowded ("Step 1 of 7" next to the logo) | Shows "1 / 7"; screen readers hear "Step 1 of 7" | Fixed |
| R4 | Checkout at 375×667 | The last pack row clears the Continue bar. The summary card sits above the step without crowding it | Checked |

## Round 3 (2026-12-19), stress test
- [x] Mixed colours: 4 blue + 2 red + 10 multi = 16 pairs → ৳4,294 (5×799 + 299), saving ৳490; per-colour cap 10
- [x] Zero items: Continue reads "Add a pair to continue"; pressing it shows the error and focuses the first +
- [x] Bangla name and address render in the slip (Noto Sans Bengali fallback); +৮৮০ Bangla-digit phone → 01712345678
- [x] Receipt "Change" → edit → "Save and review" returns to step 7 with the new value
- [x] Browser back/forward between steps; refresh on order page skips the print animation
- [x] Triple-click Confirm → one order record; Back disabled while placing; session cleared after
- [x] Order page and PNG contain no name, phone or address
- [x] 375×667: no horizontal scroll, action bar clears content, phone banner lens drifts along the light
- [x] Desktop 900–1150 px: form no longer runs under the light panel
- [x] Reduced motion: rise and end layers hold still (--p fixed); printer skips the feed
- [x] Script failure cannot submit the form as a GET (inline preventDefault); orderId falls back when randomUUID is missing (plain http)
- [x] 375×667: the colour the visitor arrived with is on screen on load (light banner moved under the rows)
- [ ] Not checked: real iOS Safari keyboard, real touch drag on the lens (emulated only)

## Round 4 (19 Dec 2026)
Changes
- Colour switch: ~320 ms clip-path reveal, rotating circle / split / diagonal / wipe.
- Road image regenerated: one valve, straight light, one disc on the right.
- Buy: order first (packs, CTA, one promise line); FAQ is now a "Questions you may have" chat (aria-live log, typing bubble, reduced motion answers at once).
- End: lineup_on photo, then headline, then a cut-out of the lights over it, moving at different speeds and landing together.
- Checkout panel: fog on glass over the dot matrix; wipe radius grows with speed; fogs back over ~7 s; touch wipes on sideways swipe. Step 1 stacks real colour cut-outs on damped springs (lean ~20° max).
- Delivery copy: only Steadfast's own estimates (steadfast.com.bd/coverage, read 19 Dec 2026): next day in Chattogram city, ~1–4 days elsewhere.
- Receipt: numbered lines, compact totals, bold TOTAL, dark logo, editable details in two columns. Phone: step 7 hides the heading, summary and barcode so the whole slip fits 375×667 above the action bar.
- New: before/after drag compare (#bfa) and an install photo for chapter 03, built from the product video (chrome threaded cap, frosted tube, screws on by hand over the stock cap). Range input drives it (keyboard + touch); one sweep on first view, none under reduced motion.
Checks
- [x] Desktop + 375×667: no horizontal scroll on index and checkout
- [x] Fog wipe visible; stack settles upright; caption no longer overlaps on phone
- [x] Receipt fits 375×667 (paper bottom 600 vs bar 586: only the bottom margin is under the bar)
- [x] Before/after photos register within ~2 px; slider moves with input events
- [x] Full flow to order.html: no name, phone or address on the page or in the URL; PNG receipt renders logo, numbered lines, TOTAL
- [x] Slider: real mouse drag tracks the pointer (12% / 79%)
- [ ] Not checked: real devices, real touch drag on the slider
Open
- Pricing rule (3s first) awaiting owner confirmation; confirmation-call time; battery life and rain claims stay as confirm tags.
- The road photo (and the after photo) show the light lit on a parked wheel; the before/after now says "Shown lit", the road copy predates this round and was left as is. media/d5.webp is no longer used.

## Round 5 (19 Dec 2026)
Changes
- Straight light: `media/after.webp` and `media/wheel.webp` are the supplied fixed photo (refs/round5/06). `media/before.webp` is the same frame edited with gpt_image_2 (medium): plain black stock cap, no blue glow. Registration offset 0 px (phase correlation at full size). `media/install.webp` was angled ~20°; re-edited upright (880×1168). Round-4 files moved (not deleted) to `../_archive/v5-round4-media/`. The road copy now ends "Shown lit here."
- Road: desktop shows the photo on the right 62% with the words on black at left; phones use a closer crop (scale 1.45) so it doesn't repeat the before/after frame right above it.
- End/footer: tall condensed type (Anton, 18vw) spanning the width, "NIGHT [light] GARAGE". The light stands in front and overlaps the T and the G by ~.06em, so both words still read. It swaps to the real cut-out of the chosen colour (Multi cycles). Phones: NIGHT + light on one row (the light overlaps the T), GARAGE under it. The order CTA sits under it, then a footer with the brand, links, delivery line and ©.
- Checkout step 1: round-3 dot matrix + liquid lens restored from the earlier transcript (one full write plus 13 later edits, replayed). Fog and spring stack removed. Round-4 phone fixes kept; the sticky phone panel never actually stuck (its wrapper was as tall as the panel): fixed with `#artSlot{display:contents}`.
- Checkout + order page: calm slate surface with a faint blue mesh (CSS radial gradients, no WebGL). It starts as the landing page's black under the header and eases into slate. Static, with no animation that could stall (an animated fade-from-black overlay was tried and dropped for that risk). The sticky progress band matches it.
- Receipt: bigger, simple slip. Logo, order/date/payment, QTY · ITEM · AMOUNT (each colour at the 1-pair price), subtotal, bundle saving, delivery, big TOTAL, barcode, thank-you line. The delivery area sits on its own small line under "Delivery", so nothing wraps at narrow widths. The column adds up to the total. The PNG is drawn from the same lines. Step 7 on a phone hides the tagline, pay line, barcode and thank-you (the order page and the PNG show the full slip). One colour then needs ~34 px of scroll at 375×667, plus ~22 px per extra colour.
- SEO/safety: favicon, Open Graph/Twitter tags, Product JSON-LD (price 299 BDT) on index. Checkout/order theme colour matches the new surface. order.html validates the order code before inserting it.
Checks
- [x] 1440×860, 1024×768 and 375×667: no horizontal scroll on index, checkout, order; no console errors on any of them
- [x] Before/after offset 0 px; a contact sheet of all 13 images index uses shows straight lights (wheel shots lean only with the rim, in line with the stem)
- [x] Lens follows the cursor on desktop and drifts on phones; no console errors
- [x] Full flow (mixed colours, Bangla name, outside-Ctg delivery, note) to step 7 and order.html; order page shows no name, phone or address; PNG matches the slip
- [ ] Not checked: real devices/iOS Safari, the reduced-motion OS setting (code paths only), PNG Bangla rendering, the hero video frames
Open
- Add canonical and absolute og:image/og:url once the domain is known.
- Pricing rule (3s first), confirmation-call time, battery and rain claims: unchanged, still awaiting the owner.

## Round 6 (2026-12-20)

**Section 2: why it changed.** Right after the hero, a new visitor wants to see the thing properly and get three answers: will it fit my bike, do I have to switch it on, is it hard to fit. The old pinned word-by-word reveal made phones feel stuck and answered nothing. Section 2 (`#meet`) now scrolls like normal content:
- The same headline, plus those three questions with short, honest answers.
- The real product model as a 24-angle turntable, rendered in Blender from `3d/valve_light.blend` (`3d/spin.py`), one 6×4 sprite sheet per colour (`media/spin/*.webp`, about 75 KB each).
- True to the motion switch: it comes into view unlit and still, starts turning, and lights up as it gets going (unlit sheets `media/spin/*_off.webp` crossfade to the lit ones). It replays each time it comes back on screen. A caption says "Lights up as it turns, like on your wheel". Drag or swipe sideways to turn it. Sheets load only when the section is near, so they don't compete with the hero.
- The colour dots are the site's own colour buttons, so trying a colour also sets it for the order bar and checkout.
- No WebGL or 3D library is loaded: there was no CDN dependency to self-host, and nothing heavy for budget phones.
- With reduced motion it shows lit and stays still.
- The fit answer reuses the FAQ's existing wording (the valve a petrol-pump air hose fits: motorbikes, cars and most cycles), so it adds no new claim.

**Footer.**
- Desktop: all five lights (red, blue, green, yellow, multi) stand in a row in front of the lower half of NIGHT GARAGE. The top half of every letter stays clear, so the words read. Each light has its own coloured glow, lifts a little on hover, and the lights land with a small stagger.
- Phones: one light at a time beside NIGHT, in turn: red, blue, green, yellow (2.8 s each), then multi (4.8 s, so all four of its colours show), fading between them.
- The cycle runs only while the footer is on screen and the tab is visible. With reduced motion it stays on red.
- The old line that swapped the footer light to the picked colour is gone.

**Checkout step 1.**
- The round-4 spring physics stack is back: each new colour slides in from its side, leans and wobbles upright, and adding another pair of a colour makes it hop.
- It is drawn through the current dot matrix, with the same grid, dot sizes and threshold.
- Bright dots take the nearest of the four LED colours, so a mixed stack keeps each colour.
- A soft floor and a shadow under each light; lights further back sit a little higher and darker.
- The cursor/finger lens and its hint are removed.
- The loop runs only while something moves (multi repaints every 2.4 s).
- Empty state: "Your lights show up here". On phones the caption moved to the top of the strip so it doesn't cover the bases.
- The stack scales down to fit the panel width, so five colours fit at 1024 px.
- Green shows partly as grey dots. The old photo panel had the same share, so the dot rule was left exactly as it was.

**Checks.** Done at 1440×860 and 375×667 (phone checkout also at 375×667):
- No console errors on index or checkout.
- No horizontal scroll on the phone landing page.
- Drag turns the model.
- A swatch updates the order bar.
- The footer cycle advances.
- The checkout stack is readable with all five colours in the phone strip.

**Also checked:**
- 1024×768 for `#meet`, `#end` and checkout.
- A full checkout with mixed colours to step 7 and on to `order.html`: no name, phone or address shown, and no console errors.

**Not checked:** real phones, the reduced-motion OS setting.

**Still pinned to scroll:** `#fits` (chapters), `#rise`, and `#road` (parallax). These are candidates for the same "no scroll tricks" treatment if the owner agrees.

Cache numbers: `site.css?v=16`, `site.js?v=11`.

## Round 7 (2026-12-20)

### Reference analysis (screen recording, 44.6 s, 1914×914)
The file is 30 fps, so I stepped through at its native 30 fps. A 60 fps export would only have repeated frames. Contact sheets, 10 fps strips and 30 fps crops are in the session scratchpad.
- **Hero → section 2 (about 2.8–4.6 s).** The hero statement holds on black while you scroll. A small window opens just right of centre, starting at about 20% of the width and about 3:2. It grows until it fills the screen, which takes about 1.5 s of scrolling. Section 2 sits inside the window at its final size, so this is a clip mask: the type never scales. During the first third of the growth, the statement blurs and fades. Section 2 then holds for about 1 s before scrolling on.
- **Section 2 itself.** A full-bleed dark photo, with a two-line serif heading top left, a row of small marks along the bottom, a short paragraph and a hairline CTA at the bottom right.
- **Section 2 → section 3 (about 5.4–7.4 s).** A plain scroll. The text and photo of section 2 move at the same speed, so there is no parallax. Section 3 arrives as a blurred, darkened, full-screen copy of the first card image, with the card and its text on top.
- **Section 3 (chapters 01/03).**
  - The card stays pinned. The text column is a track: the old item rises out of the top and the next count and title rise in from below. They do not crossfade in place.
  - Each new card image opens inside the card as a small rectangle just right of centre. It grows outward over about 1.3 s while the image inside zooms from about 1.3× to 1×. Near the end it slightly overshoots the card edge and then settles.
  - The blurred background crossfades to the new image.
  - The title arrives dim, and its letters then sweep left to right in about 0.4 s. The leading letter takes the accent colour and the letters behind it turn white. Here that accent is `--led`, not the reference's red.
- **Copied nothing:** no text, logos or images. The reference's logo row is replaced by the brand's own corner-bracket meta labels.

### What changed
- **Sections 1 and 2 (`#duo`), the reference's hero → section 2 move.** The hero and the new section 2 share one sticky stage. As you scroll, a 3:2 window opens just right of centre and grows until section 2 fills the screen, at 70% of the pin. It then holds before scrolling on. The window is a `clip-path: inset()` set in `frame()`, so the type inside never scales. The hero heading, the lead line and the CTA blur out and fade as it opens.
  - **Section 2 content.** A new full-bleed render, `media/s2.webp`: the real Blender model lit blue on the dark studio floor, made with `3d/s2.py` at 2400×1350, 15 KB. It follows the chosen colour through `--hue`. On top sit the heading, the three short answers along the bottom and a hairline CTA. The corner label reads "NG_001 · shown lit".
  - **Phones.** Same stage and the same window. The photo becomes a band under the header that fades to black, and the words sit below it, because over the photo they covered the light.
  - **Scroll length.** The stage is 210svh on desktop and 190svh on phones. Stacked, the hero plus section 2 would be 200svh, so phones scroll slightly less than before and desktop adds 10svh for the hold.
  - **Order bar.** On phones it appears once the hero button has faded. On desktop it waits until the stage scrolls on, because section 2 has its own button where the bar would sit.
- **Section 3 (`#fits`), the reference's chapters.**
  - The card is sticky and the three texts scroll past it as a normal column. They no longer crossfade in place.
  - Each new image opens as a small window just right of the card's centre and zooms from 1.3× to 1× as it grows. The blurred background crossfades with it.
  - Both are scrubbed by scroll, so they also run backwards. Each title arrives dim, then lights up letter by letter, with the leading letter in the LED colour.
  - Chapter 01's card is now the round-6 turntable, so drag to turn still works.
  - **Pin length.** Desktop is 290svh, down from 320vh. On phones the card sticks under the header (44svh) and the texts scroll up under it, about 1.9 screens in total.
  - **No longer used here:** `assets/p_blue.webp` as a card. It is still the blurred background for chapter 01.
- **Footer stack.**
  - The five cut-outs stand as one tight group in front of NIGHT GARAGE: blue in front, red and green behind it, yellow and multi furthest back.
  - Depth comes from overlap (about 0.64 and 1.25 light widths apart), scale (1, .9, .8), brightness, a small upward offset for the back lights, a contact shadow under each base, and a drop shadow. The group drops in once on spring keyframes, back to front.
  - **Hover.** On hover-capable screens, hovering a light brightens it and grows its glow, and the others dim.
  - **Touch screens.** The highlight takes turns through the five (2.2 s each, multi 4.8 s so all four of its colours show), which keeps round 6's one-at-a-time request. A tap picks a light and holds it for 8 s.
  - **Phones.** The group stands in front of the lower half of GARAGE, so both words still read.
  - Multi still shows one colour at a time. With reduced motion everything stays still.
- **FAQ.** 13 plain-English questions:
  - Cash on delivery, delivery charge, delivery days, fit, how to put it on, broken or not working, check before paying, lights per pair, colours, battery, rain, full circle, and "Is it made of metal?" (plastic body with a chrome finish).
  - Facts are used exactly as given (৳70/৳130, Steadfast's own estimate, ৳299/549/799, three button batteries plus a motion switch). The "AG10" battery model is dropped: no source for it.
  - Confirm tags: battery life, rain, how to claim the 7-day replacement, and "can I check before I pay". No fact was supplied for those last two, so nothing was invented.
  - An asked question leaves the list. The thread scrolls inside itself (max 380px / 48svh), so asking questions never makes the page longer. On phones the questions sit in two rows that swipe sideways.
  - A `console.assert` checks that every question has an answer.
- **Mobile scroll pass.** At 375×667 the page went from **14.6 screens to 8.6**:
  - The phone pins are shorter (above).
  - `#rise` (2.4 screens of decoration) and `#road` (a second crop of the before/after frame) are hidden on phones. The road's arc and full-circle wording is still in the FAQ.
  - Tighter phone padding on before/after, colour and packs.
  - Desktop is now 13.2 screens at 1440×860 and 1024×768 (chapter 01 now holds before image 02 opens).
- **Fixes found while auditing.**
  - With a dozen questions, the chat's question strip pushed the packs/FAQ grid wider than the screen. The `overflow-x: clip` hid this from the `scrollWidth` check. Fixed with `minmax(0,1fr)`, and the audit now checks element bounds.
  - The turntable's `.spin` rules were global and also matched the checkout printer's `.spin` icon. They are now scoped to `.chap`.
  - The hero's corner labels painted over section 2. Fixed with stacking order.
  - The menu's "On the bike" now points to `#bfa`, because `#road` is hidden on phones.
  - The logo and "Back to top" point at `#hero`, which now sits inside the sticky stage, so they landed on section 2. `go()` now sends `#hero` to the top of the stage.
  - The next chapter image is hidden until it starts opening. At `--r:0` its starting window would otherwise show over the card, and under reduced motion it would stay there.
  - Keyboard focus moving into section 2 while it is still clipped scrolls the window open.
  - Footer hover scale and glow are limited to hover-capable screens, so a tap doesn't leave them stuck.
  - The hero film pauses once section 2 covers it.
  - The colour photo's phone crop now shows the top of the rod.
- **Files.** `media/s2_m.webp` (an interim phone crop) and the temporary reduced-motion test page were moved to `../_archive/v5-round7/`.

### Checks
- [x] 375×667, 1024×768, 1440×860: no element outside the viewport (bounds check, ignoring clipped parents), no console errors on index or checkout.
- [x] Checkout at 375×667: red ×2, inside Chattogram, through all 7 steps to `order.html`. Total ৳619. The order page and URL show no name, phone or address.
- [x] Final pass on css v30 / js v18: checkout at 1440×860 (red ×2, inside Chattogram, ৳619) and 1024×768 (multi ×3, outside Chattogram, ৳929) through step 7 to `order.html`, with no name, phone or address on the page or in the URL. No console errors. Bounds check clean at all three sizes; the only items past the edge on phones are the FAQ question strip, which swipes sideways on purpose. Phone page at 375×667: 8.64 screens, bounds clean, and checkout (green ×1, ৳369) through step 7 to `order.html` with no personal data shown.
- [x] Reduced motion (forced `rm` class on a temporary copy): the stage stacks with no clip, chapters switch at fixed points, footer lights are visible and still.
- [x] Footer hover: the hovered light is at brightness 1.18 and the others at .48 (computed styles). Touch cycle and tap code paths run in the 375 emulation.
- [ ] Not checked: real phones and iOS Safari, a real touch tap on a footer light, the reduced-motion OS setting itself (class path only).

### Open / for the owner
- "Can I check it before I pay?" and how to claim the 7-day replacement need your answers. Battery life and rain stay as confirm tags.
- Deploy note (D6 again): the browser cached `index.html` itself during testing. Serve HTML with `no-cache`.

Cache numbers: `site.css?v=30`, `site.js?v=18`.

## Round 8 (2026-12-20)

### What changed
- **Hero to section 2.** The window that opened section 2 is gone, and nothing from section 2 shows before you scroll.
  - The hero now stays pinned while section 2 slides up over it. Inside the hero, the film, the heading, the line under it and the buttons drift up at different speeds (film 7vh; heading 24vh, line 15vh, buttons 8vh, so they spread apart, finishing by 45% of the way so the speeds read before section 2 reaches them) and fade. The corner labels fade in place.
  - A black gradient climbs just ahead of section 2's top edge, and that edge starts black, so the two meet with no seam.
  - Inside section 2, the photo moves slower than the section and the words a little faster, so it has depth too.
  - The hero film pauses once it is covered. Scroll length is now just hero plus section 2, with no extra hold.
  - Reduced motion: the two simply stack.
- **Footer**, rebuilt from the user's prototype:
  - NIGHT over GARAGE in Anton, measured (cap height .86em, GARAGE 2.83em wide). Five lit lights (blue, red, yellow, blue, green) stand on a glossy floor in front of GARAGE.
  - Each light has its own blurred reflection. The floor also carries a faint upside-down GARAGE.
  - The coloured light falls on the letters (multiply) and pools on the floor (screen).
  - Line of text top left, Order now bottom left, Back to top bottom right. All sizes are in em of the type, so it scales as one piece.
  - Scrolling in plays a camera sinking to floor level (`--e`): near layers rise further than far ones (lights 40vh, GARAGE 22vh, NIGHT 14vh, text 10vh), and the set starts tilted as if seen from above.
  - Phones: same layout without the tilt.
  - The order bar hides as soon as the footer scene enters. The hover brightens a light. The old drop-in, dimming and phone cycling are removed.
- **Checkout preview:**
  - More than one pair of a colour now shows more lights of it, up to 4. Each extra light stands a step further back and to the right, slides out from behind with a spring and a small lean, and is a little darker.
  - Colours are laid out by their real width, so one never covers another, and the row shrinks to fit when wide.
  - Mouse hover opens a soft round window: the dots shrink away and the real render shows through. It eases open, follows the pointer and closes on leave. A hint ("Hover to see the light · shown lit") fades after first use. On touch screens there is no lens, because a touch on the sticky panel would fight the scroll.
  - Fixed: pale glass (green, yellow) used to come out as grey dots. Colour detection now uses relative saturation.

### Checks
- [x] 375×667, 1024×768, 1440×860: bounds check clean, no console errors on index, checkout or the order page.
- [x] Checkout at 375×667 (red ×2, blue ×1, green ×2, inside Chattogram, ৳1,418) through step 7 to `order.html`: no name, phone or address on the page or in the URL.
- [x] Reduced motion (class forced): hero not pinned, sections stack, footer set flat with no offsets.
- [x] Fixed during the pass: "Back to top" wrapped and then touched the edge on phones (the type was widening the grid; now `minmax(0,1fr)`), and the footer link was underlined.
- [ ] Not checked: real phones and iOS Safari, real touch, the OS reduced-motion setting, frame rate on a low-end Android (the footer stacks blend modes, blur and masks under a per-frame transform).

Cache numbers: `site.css?v=36`, `site.js?v=21`.

## Round 9 (2026-12-20)

### First-time visitor walk (desktop 1440×900, 1280×800; phone 375×667, 390×844), before fixes
What a newcomer would trip on, in page order. Screenshots: `r9-before-*.jpg` in the round-5 notes folder.

- **Hero → "Meet the light" (desktop).** The heading runs to four lines at 72px. The three answers and the outline Order button sit in one row 40px from the bottom edge, so it feels jammed. The answers repeat the hero line and chapters 02/03 almost word for word.
- **Chapters → "Pick your colour".** The sticky card lets go flush with the section's end, so a cut-off photo strip butts straight into the colour section. The blurred chapter background stops in a hard edge, and the colour section is a different black (`--k1` against `#000`).
- **"Small detail. / Big difference." is broken (bug, round 8).** The footer's `.w1`/`.w2` rules were global. They gave the rise words a light gradient background with no text clip, plus the footer's `top` and transform. Result: two light bands behind the text, a black gap between them, the light peeking out above and below, and the words' parallax gone. 240vh of scroll for a decoration.
- **Before/after → "Noticed, never loud" (desktop).** The bottom of the slider and its handle line hang above a ~500px empty black area. The section shows the same frame as the slider just above, then repeats the long-exposure line the FAQ also carries.
- **"How many pairs?" → "Questions you may have".** One narrow column: packs, button, promise line and then the chat with 13 question chips, with no break between buying and asking. A long scroll on desktop with empty sides.
- **Copy.** Too many lines say the same thing (fits / switches itself on / screws on by hand appear in the hero, section 2, chapters and FAQ). Several leads run to three lines. The FAQ asks things the page already answered (fit, how to put it on, lights per pair, colours).
- **Type.** Section headings range from 40 to 96px with different rules per section; on phones 36–48px headings eat a third of the screen.
- **Phone.** Sections touch (colour text ends 40px above the before/after label). The floating order bar sits over the colour chips and the colour CTA. On tall phones the slider's handle can be dragged under the right edge, so the knob is cut in half. The colour photo has no "shown lit" label.
- **Checkout (phone).** The step bar fades to transparent at its bottom and the dot preview sticks at a guessed offset, so "Choose your lights" shows through between them as you scroll.
- **Order page (phone).** The two buttons wrap at different widths and the receipt printer starts right under them. The page says "Your order is in." and nothing warm.
- **Not a bug, kept:** no stock counts or timers anywhere (honest). Open owner questions still open: check before paying, how to claim the 7-day replacement, battery life, rain.

### What changed
- **Root-cause bug.** The footer's `.w1`/`.w2` rules are now scoped to `.e-set`. "Small detail. / Big difference." sits on plain black again, with its parallax back. The rise scroll is shorter (240vh → 190vh).
- **One rhythm, one type scale.** New tokens in `:root`: `--sec` (section padding: 48–64px on phones, 88–136px on desktop), `--h1` and `--h2`. Every section heading uses them, replacing eight different `clamp()`s. Section headings are now 30–36px on phones and 40–64px on desktop.
- **Chapters → colour.** `.chap` has bottom padding, so the sticky card lets go with a gap. The blurred background fades to black, and the colour section is now `#000` like its neighbours. The colour text column is wider, so the five chips fit on one row at 1440.
- **"Noticed, never loud" removed** (it was already hidden on phones). It showed the same frame as the slider, and the FAQ keeps the long-exposure answer. Its CSS and JS went with it.
- **Section 2 (desktop).** More room above the answer row and inside it. The heading is shorter, and the three answers are one short line each.
- **Buying and asking.** At 1100px and up, packs sit left and the chat sits right. Below that they are split by a hairline and a full section gap. The order bar now hides over the whole `#buy` section, which has its own button.
- **Order bar.** It also hides while the colour chips or the colour button are on screen. The three chapter "Order now" buttons were removed: they repeated the bar and sat under it at 1280.
- **Copy.** About 40% fewer words.
  - Hero caption cut: it sat on the light's chrome base at 1280 and on phones.
  - Leads are one short line each.
  - The FAQ drops questions the page already answers (how to fit, lights per pair, colours). "Will it fit my bike?" stays, because it carries the "thin racing-cycle valves won't fit" limit.
  - Answers stay matched by `data-a` (checked).
  - Honest urgency only: "Nothing to pay now" in the hero and under the packs. The footer line is "Your bike is one minute from finished."
- **Shown lit.** The slider's After tag now reads "After · shown lit". The colour photo caption reads "Blue · shown lit" (set in `sync()`).
- **Slider.** The knob is clamped to 8–92% in JS, so it can't be dragged half off the edge. The range stays 0–100, so the line stays under the finger.
- **Reduced motion.** The rise section is one still screen (`--p:.5`), so the words and the light are framed. Before, it was 190vh of mostly empty black. The chapter card label and the rise light now say "shown lit".
- **Motion.** Lenis is softer (`lerp .075`, `wheelMultiplier .9`), and menu jumps glide over 1.4 s. Total scroll at 1440×900 went from 13.0 to 10.5 screens.
- **Checkout.** The step bar is opaque and a fixed 62px tall. On phones the dot preview sticks exactly below it (measured 126/126px at 375 and 390), so nothing shows through. Step headings are smaller.
- **Order page.** It now opens with "Thank you. Detail *upgraded.*", then "We call you before anything ships." On phones the buttons stack full width, with 56px before the receipt.

### Checks
- [x] 1440×900, 1280×800, 375×667, 390×844, with the scroll stepped through the whole page each time:
  - no element past the screen edge (bounds check that ignores clipped parents);
  - no text element with a painted background (new check: a background-image without a text clip);
  - no link, button, input or pack under the visible order bar;
  - no console errors.
- [x] Checkout at 375×667, 390×844 and 1440×900 (green ×2, inside Chattogram, ৳619) through step 7 to `order.html`. The order page and its URL show no name, phone or address.
- [ ] Not checked: real phones and iOS Safari, the OS reduced-motion setting, and frame rate on a low-end Android.
- Known, accepted: on desktop, chapter text can pass under the order bar for a moment while it scrolls. At rest the text sits mid-screen, clear of the bar.

Screenshots: `r9-before-*.jpg` and `r9-after-*.jpg` in the round-5 notes folder.
Cache numbers: `site.css?v=38` (index, checkout, order), `site.js?v=23`.

## Round 10 (2026-12-20)
- **Questions, phones.** The sideways two-row chip strip is gone. All 10 questions now sit in one list. Tapping a question shrinks its pill to its own words (it turns light), and the answer opens under it as a reply bubble. Only one is open at a time. If an answer above the tapped question closes, the page shifts to match, so the question stays under your finger (tested: q8 stayed at y=333). An opened answer is scrolled clear of the order bar. This follows the user's recording, in our own dark styles.
- **Questions, desktop.** The chat is unchanged, but asked questions are now hidden with a class instead of being removed, so switching between phone and desktop widths never loses a question.
- All 10 question/answer pairs were checked by hand after the change. Every "confirm" tag is kept.
- **Sections split.** `#faq` (Questions) now comes first, then `#buy` (How many pairs?). The menu has 5 items (04 Questions, 05 Price), and the footer nav matches. The order bar also hides while the questions list is on screen.
- **How many pairs?**
  - The 1/2/3 pack cards are replaced by the checkout's colour stepper rows. These come from the shared `NG.rowsHTML()` in `receipt.js`, and their CSS moved to `site.css`. Checkout step 1 is pixel-identical before and after at 390 and 1280.
  - A price ladder (1 / 2 / 3 pairs) can be tapped to jump to a total. "Best value · Save ৳98" is on 3 pairs, in the LED colour. **"Popular" on 2 pairs was dropped:** a new store has no data behind it. Owner: re-add it only once it is true.
  - The tally comes from `NG.totals`. The last − is disabled, so the total never drops below 1 pair.
  - CTA and order bar read e.g. "2 colours · 3 pairs · ৳799".
- **Mix carried to checkout** as `?m=blue1.red2`: colour counts only, encoded and decoded by `NG.enc/dec` with a self-check assert. Checkout reads `m`, falls back to the old `?c=&p=`, and then strips both from its URL; utm parameters stay. Reloading the landing page keeps the mix.
- **Colour chips.** A one-colour order moves to the tapped colour. A mixed order is kept, and the chip only previews that colour.
- **Tests.**
  - Audit at 1440×900, 1280×800, 375×667 and 390×844: nothing off-screen, no console errors.
  - Flow: blue1 + red2 → checkout shows ৳799, save ৳98 → order.html, with no name, phone or address on the page or in its URL. Old links work.
  - Page length at 1440×900 is 11.3 screens, up from 10.5, because of the split.
- css v39, js v24, receipt.js v11.
- **Re-checked after hiding the bar over the questions:** audit clean at all 4 sizes (nothing off-screen, nothing under the order bar, no console errors). Reduced-motion phone FAQ: one answer open at a time, the tapped question stays put, no errors.
- **Repo:** pushed to github.com/twaseenmustafa/Night-Garage (README with screenshots in docs/; FORGE-STUDY.md and renders no page uses are left out by .gitignore, not deleted).
- **Not checked:** a real touch device.
