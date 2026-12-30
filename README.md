# Raul Rodrigues portfolio

Personal portfolio for [Raul Rodrigues](https://50bucks.github.io), used when applying to remote roles in paid media, performance marketing, customer success, technical support, and GoHighLevel / CRM automation.

The live site is served by GitHub Pages from the `main` branch of this repository: [https://50bucks.github.io](https://50bucks.github.io).

## What the site includes

- Hero with name, title, and summary
- Key result cards
- Experience timeline
- Selected work as achievement cards drawn from the CV
- Skills, tools, and languages
- Education and certifications
- Contact details and a CV download

All professional claims on the site come from `assets/Raul_Rodrigues_CV.pdf`. The site does not add clients, logos, testimonials, or case studies that are not on that CV.

## Stack

Static HTML, CSS, and JavaScript. GitHub Pages can serve the repository as-is. There is no build step.

| Path | Purpose |
| --- | --- |
| `index.html` | Single-page portfolio |
| `css/styles.css` | Layout and visual design |
| `js/main.js` | Mobile navigation, language toggle, footer year |
| `assets/Raul_Rodrigues_CV.pdf` | Downloadable CV |
| `assets/favicon.svg` | Site icon |
| `assets/og-image.png` | Open Graph preview image |

The default language is English. An ES toggle switches the interface to Spanish and remembers the choice in the browser.

## Contact shown on the site

- Email: [lepokehlrulo@gmail.com](mailto:lepokehlrulo@gmail.com)
- Phone / WhatsApp: [+52 56 3947 7214](https://wa.me/525639477214)
- Location: Mexico City (remote)

## Local preview

From the repository root:

```bash
python3 -m http.server 8080
```

Then open [http://localhost:8080](http://localhost:8080).

## Updating the CV

Replace `assets/Raul_Rodrigues_CV.pdf` and keep the filename the same so the Download CV buttons continue to work. Update the page copy if any CV facts change.

## SEO

The homepage includes a canonical URL, meta description, Open Graph tags, Twitter card tags, and Person structured data for `https://50bucks.github.io/`.
