# West Bank Barbers

**A mobile-friendly barbershop site and appointment simulator by Carlos Alejandro Tariche.**

A customer sees a haircut they like, checks the price and duration, then picks a barber and time. This fictional Fort Lee shop shows how that journey can work on one page.

<img src="shop.webp" width="600" alt="Monochrome barber campaign image">

## Try the demo

[Try your own photos](https://carlos-tariche.gptauteur.chatgpt.site/barbers/index.html#customize) · [Try the booking flow](https://carlos-tariche.gptauteur.chatgpt.site/barbers/index.html)

To run offline, download the repository ZIP, extract it and open `index.html` in a browser. Everything runs locally with no installation.

1. Open **Try your own photos**. Pick one of four spots, choose a JPEG, PNG or WebP up to 8 MB, add a caption and click **Preview photo**. Select the new tile to see it enlarged.
2. Select the **$60 Cut & beard** service and choose a Saturday.
3. Change the service to **Hot towel shave**. The shorter service fits later in the day.
4. Confirm the sample booking and use **Change selection** to revise it.

| High fade | Classic side part | Fade & beard | Textured waves |
| --- | --- | --- | --- |
| ![High fade](style0.webp) | ![Side part](style1.webp) | ![Beard](style2.webp) | ![Waves](style3.webp) |

## How it works

The page uses HTML, CSS and vanilla JavaScript. The booking form preselects a service or barber based on where the customer enters. The scheduler calculates the next ten opening days in New Jersey time, skips Sunday and Monday, and filters out appointments that would run past closing.

The gallery uses browser object URLs to preview local files. Photos stay in the current tab. **Restore all samples** or refresh to clear the preview.

A separate development version uses Node.js and PostgreSQL for saved appointments, service editing and an owner-managed gallery. This repository contains the standalone demo.

## Scope

This is a portfolio concept with fictional staff, illustrative pricing and AI-generated imagery. Times are simulated. Confirming a selection creates no reservation and sends no customer information. A real shop would need a connection to its scheduling system.

Barlow Condensed is distributed under the [SIL Open Font License](OFL.txt).
