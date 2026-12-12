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
- News: edit the `news` array in `assets/main.js` (title, caption, image, link)
- Everything else is plain markup in `index.html`
