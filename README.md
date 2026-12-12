# WEB-MI — MI Al-Hikmah school website

The one-page website for MI Al-Hikmah Jati Padang, an Islamic elementary school in Pasar Minggu, South Jakarta. Live at https://mialhikmahjatipadang.my.id/

## Sections

Hero, school profile and history, extracurricular carousel, news carousel, photo gallery, and a footer with the school's address, phone numbers, email, WhatsApp, Instagram and YouTube, plus WhatsApp and email buttons for sending a message.

## Stack

Plain HTML, CSS and vanilla JavaScript. No framework, no build step, no dependencies. Hosted on GitHub Pages from `main`, served on the custom domain in `CNAME`.

## Files

- `index.html` — the whole page, with meta tags, Open Graph tags and JSON-LD for search engines
- `assets/style.css` — all styling
- `assets/main.js` — the data for both carousels and the news cards, plus the small UI helpers (mobile menu, smooth scroll)
- `assets/img/` — photos and the school logo
- `robots.txt`, `sitemap.xml` — search engine files

## Run locally

Open `index.html` directly in a browser, or serve the folder:

```
python3 -m http.server 8000
```

then open http://localhost:8000

## Updating content

- Photos: add the file to `assets/img/`, then list it in the `ekskuls` or `galeriItems` array in `assets/main.js`
- News: edit the `news` array in `assets/main.js` (title, caption, image, link, date) and the matching page under `berita/<slug>/`
- Everything else is plain markup in `index.html`

### Dates on news items

Each item in the `news` array has a `date` field in `YYYY-MM-DD` form, for example `"2025-10-08"`. That one value drives three things: the date shown on the homepage card, the date shown on the news page, and the `datePublished` in the page's NewsArticle structured data that Google reads.

Leave it as an empty string `""` when the date is not known. An empty value means no date is displayed and no date is sent to Google, which is better than a wrong date.

A date change touches two places, because the site is plain HTML with no build step: the `date` value in `assets/main.js`, and the `<time datetime="...">` line plus the `datePublished` / `dateModified` values in `berita/<slug>/index.html`. The three news pages that do not have a date yet carry a comment in their `<head>` explaining exactly which lines to add; copy the block from `berita/kompac-2025-pembukaan/index.html`.
