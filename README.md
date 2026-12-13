# Hospoda a pivotéka Vršava

**Live demo:** https://s1gnes.github.io/hospoda-vrsava/

A website concept for Hospoda a pivotéka Vršava, a pub and bottle shop at Vršava I 2538, Zlín. I made it as a portfolio piece. It is hand-drawn throughout, in ink-and-brush style, and avoids the usual template look: no gradients, no glow, no spinner.

## What's on the page

- **Beer-pouring loader.** The tap opens and a tilted mug straightens as it fills. The beer stays level and sloshes as the mug moves. The foam head builds up bubble by bubble, then the mug smiles and blinks. Captions follow the steps a bartender takes, in Czech, with a counter in litres instead of a percentage. At the end the screen leaves in three curved layers.
- **Table reservation in three steps:** day and time, number of guests, contact details. A mug fills by a third with each step. The time slots follow the real opening hours. Every field is checked and errors are shown in Czech. The page asks for GDPR consent. After booking, the guest can add the reservation to their calendar as an `.ics` file.
- **Keg sale (Prodej sudů)** with its own phone number, e-mail and Facebook link.
- **Opening hours** with today highlighted. The contacts include the address, the phone, Google Maps navigation, Mapy.cz, Instagram, the amenities and the Google rating.
- **Structured data for search engines** (JSON-LD `BarOrPub`): address, location on the map, opening hours and contacts.

The texts and contact details come from Google Maps and Mapy.cz.

## Files

| File | What it is |
| --- | --- |
| `index.html` | The page: layout, styles, mug illustrations and the reservation logic |
| `beer-loader.js` | The loader as a separate file. Include it right after `<body>`: `<script src="beer-loader.js"></script>` |
| `paper.jpg` | The paper background, a seamless 512 px tile |

Fonts come from Google Fonts: Amatic SC for headings, Patrick Hand for body text.

## How it's drawn

- **Wobbling lines.** On desktop, SVG noise filters bend the lines about 8 times per second, like frame-by-frame hand animation. A dry-brush filter breaks up the ink edges.
- **On phones** those filters cause stutter, so the loader and the mugs swap between three pre-bent copies of every line instead, and the dry-brush edges come from a ready-made streak mask. The look stays close and costs almost nothing. Phone mode turns on for touch screens and for windows narrower than 600 px.
- **Scroll is locked** while the loader plays, iOS included. The page animations pause while they are hidden under it.
- **`prefers-reduced-motion`** gets a shortened, calmer version.

### Loader API

```js
BeerLoader.setProgress(0.6);   // drive the fill yourself (0–1)
BeerLoader.done();             // finish as soon as the minimum time has passed
document.addEventListener('beerloader:leave', ...); // the loader starts sliding away
document.addEventListener('beerloader:done', ...);  // the loader is removed
```

Without these calls the loader waits for `window.load` and runs for at least 3.3 s.

## Status

This is a demo. The reservation form does not send anything yet. Requests are meant to go to the pub's e-mail, with an SMS confirmation to the guest. They plug in at `sendReservation()` in `index.html`:

```js
async function sendReservation(data) {
  // return fetch('/api/rezervace', { method: 'POST', ... }).then(r => r.ok);
}
```

`data` holds the day, time, number of guests, occasion, name, phone, e-mail and note.

## Run it locally

Any static server works:

```sh
python -m http.server 8000
```

Then open http://localhost:8000/.
