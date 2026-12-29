# Epiphany Unlimited website

The source code for [epiphanyunltd.com](https://epiphanyunltd.com).

Epiphany Unlimited, Inc. turns small businesses' stories, photos and know-how into videos, books, and websites with voice agents.

## What we offer

- **Story to Content:** one recorded conversation becomes short videos, social posts, storyboards or an illustrated book.
- **Talking Website:** a website with a voice agent that answers visitors' questions from approved information.
- **Company Brain:** one place for a team to ask how the work gets done, powered by Raven, our own software.
- **Custom Apps:** a service that becomes part of how a business runs, built into an app of its own.
- **À la carte:** any single piece, quoted after a short consultation.

We also make [Colorable](https://play.google.com/store/apps/details?id=com.magiccoloringbook.colorable) and [FormWiz](https://play.google.com/store/apps/details?id=com.epiphanyunlimited.formwiz) for Android. Flow Better, a journal for self-reflection, is coming soon.

## Run it locally

You need [Node.js](https://nodejs.org) 20.19 or newer.

```
npm install
npm run dev
```

`npm run build` writes the finished site to `dist/`.

## Where things are

| Path | What it holds |
|---|---|
| `App.tsx` | Switches between the Home, Products and About pages |
| `components/Home.tsx` | Homepage text, including prices, questions and the What's new list |
| `components/Products.tsx`, `components/About.tsx` | The other two pages |
| `components/ContactForm.tsx` | Contact form |
| `components/LegalOverlay.tsx` | Privacy and Terms text |
| `styles/` | Styles |
| `public/media/` | Video and images used on the site |
| `assets-source/` | Original artwork, kept but not published |

The site uses React, TypeScript, Vite and Tailwind CSS.

## Publishing

Netlify publishes the `main` branch and builds a preview for each pull request.

Contact messages go through Netlify Forms. The hidden form in `index.html` must have the same field names as `components/ContactForm.tsx`, or messages will be lost.

## Contact

[info@epiphanyunltd.com](mailto:info@epiphanyunltd.com)

© 2026 Epiphany Unlimited, Inc.
