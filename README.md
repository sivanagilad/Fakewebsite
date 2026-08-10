# Northwind — demo shop

A small, deliberately imperfect checkout page. It exists to be **reviewed**, not shipped.

It is the subject of the [Pinpoint](https://github.com/sivangilad_microsoft/pinpoint-screenshot-review)
demo: the Pinpoint browser extension captures this page, a reviewer draws a region over
something that looks wrong, and the comment is handed to a coding agent that opens a pull
request against this repository.

That is the whole point of it being real code rather than a mockup. When the extension
captures a live page it records the URL and the CSS selector of the annotated element, so
the agent is handed `.summary-card__totals` rather than a rectangle on a PNG — a lead it
can actually grep for.

## Running it

```bash
npm install
npm run dev      # http://localhost:5180
```

`npm run build` typechecks and builds; `npm run preview` serves the build.

## The bugs are on purpose

Please do not "fix" these casually — they are the demo:

| Where | What is wrong |
| --- | --- |
| `.summary-card__totals` | A `max-height` clips the block, slicing the **Total** row in half. Subtotal, shipping and tax read fine, so it looks like a rendering glitch rather than a missing element. |
| `.summary-card__note` | `#b3b8c2` on white is roughly 2.2:1 — below the WCAG AA minimum of 4.5:1 for body text. |

Both are the kind of thing a designer catches in a screenshot and a developer cannot
reproduce from a description, which is exactly the handover Pinpoint is about.

## Layout

```
index.html              markup, with the class names the agent will be given
src/main.ts             renders cart lines and totals
src/cart.ts             the cart data and the money maths
src/styles/base.css     shell, header, shared tokens
src/styles/checkout.css the checkout grid and the order summary
```
