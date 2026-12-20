<div align="center">

<img src="assets/og-night-garage-grid-blue.jpg" alt="Night Garage, LED valve lights, Chattogram" width="100%">

### The detail your bike was missing.

A one-product store for a small LED light that screws onto your tyre valve and glows as the wheel turns.<br>
From Chattogram, for riders across Bangladesh. **৳299 a pair** · Cash on delivery · 7-day replacement.

<br>

<img src="docs/hero.jpg" alt="The Night Garage valve light glowing blue on a black stage (shown lit)" width="100%">
<sub>Shown lit</sub>

</div>

---

## Not a template, a night ride

Most small-shop sites are a product grid with a cart. Night Garage sells **one thing** and treats the scroll like a short film:

- **A garage at night.** It is black all the way down, and the only colour on the page is the light itself. The order button's dot glows in the colour you last picked.
- **Product on a turntable.** The light comes into view standing still and unlit. As it spins up it switches on, the same way the real motion switch does on your wheel. Drag it to turn it yourself.
- **Before / after on the same wheel.** Drag the line to swap the stock cap for the light.
- **Questions that open where you tap.** On a phone, the question you tap shrinks to its own words and the answer opens right under it. On a desktop it runs as a small chat.
- **Mix your colours.** The page and the checkout use the same pair picker, so one blue and two red at **৳799** arrive at checkout exactly as you built them.
- **A receipt that prints.** The order ends on a dot-matrix preview of your lights and a paper receipt that feeds out of a little printer.

<p align="center"><img src="docs/phone.jpg" alt="Three phone screens: the hero, the questions list with one answer open, and the colour picker with one blue and two red pairs" width="100%"></p>

## Honest by design

Small brands earn trust by never over-promising, so this site follows a few rules:

| We say | We don't say |
|---|---|
| The body is plastic with a chrome finish | "Metal" |
| When the wheel turns it draws a line of light: short when slow, longer when fast | "Full ring of light". A full circle only shows up in long-exposure photos |
| Multi shows one colour at a time | "Rainbow" |
| Every still image that shows the glow is labelled **Shown lit** | Any waterproof or battery-life claim, until it is tested |
| Real prices, real bundle savings | Fake timers, fake stock counts or "Popular" badges with no data behind them |

Answers the owner has not confirmed yet carry a visible `confirm` tag instead of a guess.

## A look around

| | |
|---|---|
| <img src="docs/colour.jpg" alt="Colour picker with the green light, shown lit"> | <img src="docs/pairs.jpg" alt="How many pairs: price ladder with 3 pairs marked Best value, and the colour steppers"> |
| **Pick your colour.** Five colours, each photographed lit. | **How many pairs?** 1 for ৳299, 2 for ৳549, 3 for **৳799 (best value)**. |
| <img src="docs/checkout.jpg" alt="Checkout step 1 with the mix drawn as a dot-matrix preview"> | <img src="docs/end.jpg" alt="NIGHT GARAGE in tall letters with five lit valve lights standing on a glossy floor, shown lit"> |
| **Checkout in 7 short steps.** No account, nothing to pay now. | **The last scene.** The camera sinks to floor level as you arrive. |

## Run it

It is plain HTML, CSS and JavaScript: no build step and no dependencies to install.

```bash
git clone https://github.com/twaseenmustafa/Night-Garage.git
cd Night-Garage
python -m http.server 8000
# open http://localhost:8000
```

| File | What it is |
|---|---|
| `index.html` · `site.css` · `site.js` | The landing page and its scroll scenes (one rAF loop, optional Lenis smooth scroll) |
| `checkout.html` | 7-step checkout with live validation and the dot-matrix preview |
| `order.html` · `receipt.js` | Order page, shared cart maths, the printing receipt and its PNG download |
| `AUDIT.md` | The design log, round by round |

### Built to be kind to the visitor

- **Phones first.** Tested at 375×667, 390×844, 1280×800 and 1440×900, with nothing off-screen and nothing hidden under the floating order bar.
- **Reduced motion respected.** With reduced motion turned on, the scenes settle into still frames.
- **Light on data.** On Save-Data or slow connections the hero film is replaced by a poster.
- **Private by default.** The order page and its URL never contain your name, phone number or address. The link to checkout carries colour counts only, e.g. `?m=blue1.red2`.

> **Prototype note:** orders are kept in the browser (`localStorage`) for this demo. A live store would read orders from a server instead.

---

<div align="center">

**Your bike is one minute from finished.**<br>
Clone it, run it, scroll it at night.

<sub>© 2026 Night Garage · Chattogram, Bangladesh</sub>

</div>
