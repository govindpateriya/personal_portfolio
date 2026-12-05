# Govind Pateriya — Portfolio

Personal portfolio of **Govind Pateriya**, MERN Stack Developer (React.js · Next.js · Node.js · Express.js · MongoDB) based in Jaipur, India.

**Stack:** React 19 · Vite · Tailwind CSS v4 · Framer Motion · lucide-react

## Features

- **Design from Figma:** the warm, dark "Portfolio v2" design. The colour tokens in `src/index.css` match the Figma variables. Light theme is also available; dark is the default, and a visitor's choice is remembered.
- **Case studies, not just project cards:** each project has a browser-style preview drawn in code, and a Problem → Approach → Result breakdown.
- **Sections:** hero with a live "system status" card, impact metrics, selected work, about, experience, "What I bring", a bento stack grid, process, and contact.
- **⌘K / Ctrl+K command menu** to jump to any project or section, copy the email address, switch theme, or open the résumé and profiles.
- **Contact form that sends directly** to your inbox (see below), with topic chips, a saved draft, and ⌘/Ctrl + Enter to send.
- **404 page** for unknown URLs (`vercel.json` routes them to the app).
- **Social preview image** (`public/og-image.png`, exported from Figma) for LinkedIn, WhatsApp and X.
- **Skeleton loading**, an auto-hiding floating navbar, and a back-to-top button.
- **Fully responsive and accessible:** semantic landmarks, a skip link, keyboard-operable menus and dialogs, visible focus styles, and support for *Reduce motion*.
- **Single content file:** all text, experience, projects and links live in [`src/data/portfolio.js`](src/data/portfolio.js).

## Project structure

```
src/
├── data/portfolio.js       # ← edit your content here
├── components/
│   ├── Navbar.jsx          # floating pill nav, active-section pill, mobile menu
│   ├── Hero.jsx            # headline, portrait + status card, live clock
│   ├── Impact.jsx          # 4 metric strip
│   ├── Work.jsx            # case studies
│   ├── BrowserMock.jsx     # code-drawn product previews
│   ├── About.jsx
│   ├── Experience.jsx      # job cards + education
│   ├── Principles.jsx      # "What I bring"
│   ├── Stack.jsx           # bento grid
│   ├── Process.jsx
│   ├── Contact.jsx
│   ├── ContactForm.jsx
│   ├── Footer.jsx
│   ├── NotFound.jsx        # 404 page
│   ├── CommandPalette.jsx  # ⌘K menu
│   ├── ThemeToggle.jsx
│   ├── Toaster.jsx         # "Email copied" notifications
│   ├── BackToTop.jsx
│   ├── icons.jsx           # brand SVG icons
│   └── ui.jsx              # Container, Section, Eyebrow, Reveal, Logo, SkeletonImage…
├── hooks/                  # useActiveSection, useLocalTime
├── lib/                    # theme, contact, shared actions, button styles
├── index.css               # design tokens (light/dark) + utilities
├── App.jsx
└── main.jsx
```

## Getting started

```bash
git clone https://github.com/govindpateriya/personal_portfolio.git
cd personal_portfolio
npm install
npm run dev        # start the dev server
npm run build      # production build → dist/
npm run preview    # serve the production build locally
npm run lint
```

## Contact form

The form in the Contact section works without a backend:

Messages go straight to your inbox and visitors never leave the page.

- **No setup (default):** uses [FormSubmit](https://formsubmit.co). The first message sends a one-time "Activate form" email to the address in `src/data/portfolio.js`. Click it once, and every message after that is delivered.
- **Optional:** get a free access key at [web3forms.com](https://web3forms.com) and set `VITE_WEB3FORMS_KEY` in `.env.local` (or in your host's settings). The form then uses Web3Forms instead.

It also has topic chips, inline validation, a saved draft that survives a refresh, ⌘/Ctrl + Enter to send, a spam honeypot, and loading, success and error states. If sending fails, the draft is kept and an email link is offered.

## Search engines (SEO)

Set `SITE_URL` to the live address (for example `https://govindpateriya.vercel.app`) in `.env.local` or in your host's environment settings. Each build then adds a canonical link, `og:url`, `sitemap.xml` and a `robots.txt` that points to the sitemap. Without it, only a plain `robots.txt` is generated.

After deploying, verify the site in [Google Search Console](https://search.google.com/search-console) and submit `sitemap.xml`.

## Updating content

Edit [`src/data/portfolio.js`](src/data/portfolio.js). To update the resume, replace [`public/Govind_Pateriya_MERN_Stack_Resume.pdf`](public/Govind_Pateriya_MERN_Stack_Resume.pdf), keeping the same file name. Project `github` and `live` links are optional: if neither is set, the card shows "Private client project" instead of a broken link.

## Contact

[LinkedIn](https://www.linkedin.com/in/govind-r-pateriya-97842a218/) · [GitHub](https://github.com/govindpateriya) · govpateriya07@gmail.com
