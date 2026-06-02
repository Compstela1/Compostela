# Compostela — Barajas Foundation LLC

> Quality rental homes for families building a better future.  
> **Assumed Name:** Compostela | **Legal Entity:** Barajas Foundation LLC

---

## Project Structure

```
compostela/
├── index.html          # Homepage
├── about.html          # About page
├── services.html       # Properties / Services page
├── contact.html        # Contact page with inquiry form
├── robots.txt          # SEO crawler instructions
├── netlify.toml        # Netlify deployment config (forms + headers)
├── vercel.json         # Vercel deployment config
├── .gitignore
├── css/
│   └── styles.css      # Full design system + responsive layout
└── js/
    ├── nav.js          # Shared nav + footer (injected into each page)
    └── main.js         # Scroll effects, hamburger menu, form handling
```

---

## 🚀 Deployment Guide

### Option A — Netlify (Recommended — free forms included)

#### Step 1 — Push to GitHub

```bash
# 1. Create a new repo on github.com, then:
cd compostela
git init
git add .
git commit -m "Initial commit — Compostela website"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/compostela.git
git push -u origin main
```

#### Step 2 — Deploy on Netlify

1. Go to [app.netlify.com](https://app.netlify.com) and sign in (free account)
2. Click **"Add new site" → "Import an existing project"**
3. Choose **GitHub** and select your `compostela` repository
4. Set publish directory to `.` (the root)
5. Click **Deploy site**

Netlify will auto-detect `netlify.toml` for security headers.

#### Step 3 — Enable Netlify Forms (for contact form)

The contact form already has `data-netlify="true"` set. After first deploy:
1. Go to **Site Settings → Forms**
2. Your "contact" form will appear automatically
3. Set up email notifications under **Form notifications**

#### Step 4 — Add a Custom Domain

1. Go to **Site Settings → Domain management**
2. Click **Add custom domain** and enter `compostela.com` (or your domain)
3. Update your domain's DNS nameservers to Netlify's (provided in dashboard)
4. Netlify auto-provisions a free SSL certificate via Let's Encrypt ✓

---

### Option B — Vercel

#### Step 1 — Push to GitHub (same as above)

#### Step 2 — Deploy on Vercel

```bash
# Option 1: Vercel CLI
npm install -g vercel
cd compostela
vercel

# Option 2: Vercel Dashboard
# Go to vercel.com → New Project → Import from GitHub
```

1. Go to [vercel.com](https://vercel.com) and sign in
2. Click **"New Project"** → Import your GitHub repo
3. Framework preset: **Other** (static HTML)
4. Root directory: `.`
5. Click **Deploy**

#### Step 3 — Add a Custom Domain (Vercel)

1. Go to your project → **Settings → Domains**
2. Add `compostela.com`
3. Update your domain's DNS records as shown (A record or CNAME)
4. SSL is automatic ✓

---

## 📬 Contact Form Options

The form works with Netlify Forms out of the box. For other hosting:

### Formspree (works on Vercel or any host)
```html
<!-- In contact.html, change the form tag to: -->
<form action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
```
Sign up free at [formspree.io](https://formspree.io)

### EmailJS (client-side, no server needed)
Install via CDN and configure in `js/main.js` — see [emailjs.com](https://emailjs.com)

---

## 🔧 Customization Guide

### Update contact info
Edit `js/nav.js` — look for the footer section with email and address.

### Add real property photos
Replace the emoji placeholders in each property card:
```html
<!-- In services.html, replace: -->
<div class="card__img-placeholder">🏠</div>

<!-- With: -->
<img src="images/property-1.jpg" alt="Townhouse One exterior view" loading="lazy" />
```
Store photos in the `/images/` folder. Recommended size: **1200×900px, WebP format**.

### Update pricing / availability
Search for `"Available"` in `services.html` and `index.html` to update badge text.

### Change brand colors
Edit the CSS variables at the top of `css/styles.css`:
```css
:root {
  --terracotta: #C1623F;   /* Primary action color */
  --gold:       #B8943F;   /* Accent / eyebrow color */
  --charcoal:   #2C2520;   /* Dark background */
}
```

### Add Google Analytics
Paste your GA4 snippet just before `</head>` in each HTML file.

---

## ♿ Accessibility

- Semantic HTML5 landmarks (`<main>`, `<nav>`, `<footer>`, `<article>`, `<section>`)
- ARIA labels on all interactive elements
- Keyboard-navigable hamburger menu
- `alt` text on all images
- Color contrast meets WCAG AA

## 🔍 SEO

- Unique `<title>` and `<meta description>` per page
- Open Graph tags on every page
- `<link rel="canonical">` on every page
- `robots.txt` included
- Semantic heading hierarchy (one H1 per page)

---

## 📋 Post-Launch Checklist

- [ ] Replace placeholder email with real address in `js/nav.js` and `contact.html`
- [ ] Replace emoji placeholders with real property photos
- [ ] Update exact property addresses and square footage
- [ ] Set up contact form notifications (Netlify Forms or Formspree)
- [ ] Submit sitemap to Google Search Console
- [ ] Add Google Analytics or Plausible
- [ ] Set up Google Business Profile
- [ ] Test on mobile (iOS Safari + Android Chrome)
- [ ] Run Lighthouse audit (target 90+ on all metrics)

---

© 2025 Barajas Foundation LLC — Assumed Name: Compostela. All rights reserved.
