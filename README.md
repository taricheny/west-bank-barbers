# West Bank Barbers

**A mobile-friendly barbershop site and appointment simulator by Carlos Tariche.**

A customer sees a haircut they like, checks the price and duration, then picks a barber and time. This fictional Fort Lee shop shows how that journey can work on one page.

<img src="shop.webp" width="600" alt="Monochrome barber campaign image">

## Try the demo

Download the repository ZIP, extract it and open `index.html` in a browser. Everything runs locally with no installation.

1. Open **Gallery** and select a haircut to inspect the style.
2. Select the **$60 Cut & beard** service and choose a Saturday.
3. Change the service to **Hot towel shave**. The shorter service fits later in the day.
4. Confirm the sample booking and use **Change selection** to revise it.

| High fade | Classic side part | Fade & beard | Textured waves |
| --- | --- | --- | --- |
| ![High fade](style0.webp) | ![Side part](style1.webp) | ![Beard](style2.webp) | ![Waves](style3.webp) |

## How it works

The page uses HTML, CSS and vanilla JavaScript. The booking form preselects a service or barber based on where the customer enters. The scheduler calculates the next ten opening days in New Jersey time, skips Sunday and Monday, and filters out appointments that would run past closing.

The hosted owner version includes a separate photo editor for replacing images and captions. This standalone demo uses only bundled sample images. It contains no client uploads or owner credentials.

## Scope

This is a portfolio concept with fictional staff, illustrative pricing and AI-generated imagery. Times are simulated. Confirming a selection creates no reservation and sends no customer information. A real shop would need a connection to its scheduling system.

Barlow Condensed is distributed under the [SIL Open Font License](OFL.txt).
