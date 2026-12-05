# Govind Pateriya — Portfolio

Personal portfolio of **Govind Pateriya**, MERN Stack Developer (React.js · Next.js · Node.js · Express.js · MongoDB) based in Jaipur, India.

**Stack:** React 19 · Vite · Tailwind CSS v4 · Framer Motion · lucide-react

## Features

- **Clean, minimal design** with light and dark themes. Dark by default. A visitor's choice is remembered, and switching plays a circular reveal animation.
- **⌘K / Ctrl+K command menu** to jump to any section, copy the email address, switch theme, or open the resume and social profiles.
- **Interactive terminal** in the About section. Try `help`, `projects`, `cd contact` or `sudo hire-me`. It supports command history (↑/↓) and Tab completion, and has tap-friendly quick commands on mobile.
- **Cursor-spotlight cards**, a bento-style About grid, animated stats and a live local-time clock.
- **Skeleton loading**: the page layout appears instantly from HTML before the app loads, and photos show a shimmer until they're ready.
- **Comfortable scrolling**: the navbar hides as you scroll down and returns when you scroll up, and a back-to-top button appears on long scrolls.
- **Fully responsive**, from small phones to wide desktops, including safe-area insets on notched phones.
- **Accessible**: semantic landmarks, a skip link, keyboard-operable menus and dialogs, visible focus styles, and support for the *Reduce motion* setting.
- **Single content file**: all text, experience, projects and links live in [`src/data/portfolio.js`](src/data/portfolio.js).
- **SEO-ready**: meta description, Open Graph / Twitter tags and `Person` structured data in [`index.html`](index.html).

## Project structure

```
src/
├── data/portfolio.js       # ← edit your content here
├── components/
│   ├── Navbar.jsx          # sticky nav, active-section pill, mobile menu
│   ├── Hero.jsx            # headline, portrait, live clock, stats
│   ├── About.jsx           # bento grid (terminal, role, impact, education…)
│   ├── Terminal.jsx        # interactive terminal
│   ├── Experience.jsx      # timeline
│   ├── Projects.jsx
│   ├── Skills.jsx
│   ├── Contact.jsx
│   ├── Footer.jsx
│   ├── CommandPalette.jsx  # ⌘K menu
│   ├── ThemeToggle.jsx
│   ├── Toaster.jsx         # "Email copied" notifications
│   ├── BackToTop.jsx       # floating back-to-top button
│   ├── ContactForm.jsx     # validated contact form
│   ├── SocialLinks.jsx
│   ├── icons.jsx           # brand SVG icons
│   └── ui.jsx              # Container, Section, Reveal, SpotlightCard, Chip, SkeletonImage
├── hooks/                  # useActiveSection, useLocalTime
├── lib/                    # theme, shared actions, button styles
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
