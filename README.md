# T.H. Matari Global Concept Limited — website (React)

React + TypeScript + Vite version of `TH-Matari-Website-V2.html`.

```bash
npm install
npm run dev       # local dev server
npm run build     # production build in dist/ (one ready-made HTML file per page)
npm run preview   # serve the production build
```

## Structure

- `src/main.tsx`: entry point. Wraps the app in React Router's `BrowserRouter`.
- `src/App.tsx`: layout and routes (`/`, `/about`, `/services`, `/how-we-work`, `/industries`, `/contact`, `/travel-enquiry`, `/privacy`, `/transport-partners`). On each navigation it sets the page title, scrolls to a `#section` if the URL has one, and moves focus to the new page heading. Unknown paths show `src/pages/NotFound.tsx`.
- `src/routes.ts`: paths, page titles and navigation items.
- `src/pages/*`: one component per page.
- `src/components/Header.tsx`: navigation with the mobile menu (Escape closes it).
- `src/components/Footer.tsx`: footer and the floating WhatsApp button.
- `src/components/LogoCarousel.tsx`: the "Companies we've worked with" slideshow on the home page (auto-advances, pauses on hover/focus, has a pause button, starts paused for reduced-motion users).
- `src/data/clients.ts`: the client list used by both the home slideshow and the About page grid. Edit it in one place.
- `src/components/forms/`: haulage quote form, travel enquiry form, truck registration form (`PartnerForm.tsx`) and shared form parts (error summary, success panel, honeypot).
- `src/lib/enquiry.ts`: form fields and validation rules, shared by the forms and the email function.
- `api/enquiry.ts`: Vercel Function that emails each enquiry to info@matariglobal.com (see **Enquiry emails** below).
- `public/images/`: photos (WebP) and partner logos (PNG), served as-is at `/images/<name>`.
- `public/favicon.svg`: the "TH" browser-tab icon.
- `src/styles.css`: Tailwind CSS v4 setup. Brand colours and fonts are in `@theme` (use them as `bg-navy`, `text-gold-ink`, `border-line`, `font-heading`, etc.). Shared pieces used across pages (`.btn`, `.card`, `.eyebrow`, header, footer, form controls) are in `@layer components`. Everything else is styled with Tailwind classes in the components.

## Hosting (Vercel)

Import the project in Vercel (framework preset: Vite; build command `npm run build`, output `dist`), then point the domain at it from GoDaddy (Vercel shows the DNS records under Project > Settings > Domains). Pick one address as the main one (e.g. `matariglobal.com`) and let Vercel redirect the other (`www.`) to it.

`vercel.json` serves `/about` from `about.html` (clean addresses), returns a real 404 for unknown addresses, and lets browsers cache files that never change.

## SEO

- **Every page is pre-built as HTML** (`scripts/prerender.mjs`, run by `npm run build`), so Google, Bing and link previews (WhatsApp, LinkedIn, X) see the full content, title and tags without running JavaScript. In the browser, React then takes over the page.
- **Page titles, descriptions, structured data and the sitemap** all come from one file: `src/seo.ts`. Edit wording there.
- **Site address**: `https://matariglobal.com` by default. If the live domain differs, set `VITE_SITE_URL` in Vercel's environment variables and redeploy.
- **Generated on each build**: `sitemap.xml`, `robots.txt`, a `404.html` that search engines won't index.
- **Share image**: `public/og-image.jpg` (1200×630). `public/logo.png` is the logo given to Google in the business data.

**After the site is live (off-site steps, they matter as much as the code):**

1. **Google Search Console** (search.google.com/search-console): add the domain, verify it with the DNS TXT record it gives you (in GoDaddy), then submit `https://matariglobal.com/sitemap.xml`.
2. **Bing Webmaster Tools** (bing.com/webmasters): import the site from Search Console. This also covers DuckDuckGo and Yahoo.
3. **Google Business Profile** (business.google.com): create the listing for Mile 12 International Market, Block 17, Kosofe, Lagos with the same name, phone and hours as the website, category "Trucking company" or "Logistics service", the website link, and photos. This is what puts the business on Google Maps and in "haulage company near me" results.
4. **Reviews**: ask satisfied customers to leave a Google review on that profile.
5. **Listings**: add the business, with the same name, address and phone, to Nigerian directories such as VConnect, BusinessList.com.ng and Finelib, and link the website from the Instagram bio.

## Enquiry emails

All three forms (haulage quote, travel enquiry, truck registration) post to `/api/enquiry`. The function checks the enquiry again on the server, drops bot submissions (the hidden "website" field), and emails it to **info@matariglobal.com** through [Resend](https://resend.com). The email comes **from** `website@enquiry.matariglobal.com` with the customer as **Reply-To**, so pressing Reply answers the customer.

**Setup, once:**

1. Create a Resend account and add the sending domain. This site uses the subdomain `enquiry.matariglobal.com` (Domains > Add domain), so emails come from `website@enquiry.matariglobal.com`. If you verify a different domain, set `ENQUIRY_FROM` in Vercel to an address on it.
2. Resend then lists DNS records. Add each one in GoDaddy (My Products > matariglobal.com > DNS), exactly as shown:
   - **DKIM**: a TXT record named `resend._domainkey`.
   - **SPF**: an MX and a TXT record on the `send` subdomain. These don't touch the SPF record your mailbox provider already uses on the main domain, so don't merge or delete that one.
   - **DMARC**: if the domain has no `_dmarc` TXT record yet, add one: name `_dmarc`, value `v=DMARC1; p=none; rua=mailto:info@matariglobal.com`.
3. Wait until Resend shows the domain as **Verified** (usually minutes, can take a few hours).
4. Create an API key in Resend (sending access only) and add it in Vercel > Project > Settings > Environment Variables as `RESEND_API_KEY`. Redeploy.
5. Send a test enquiry from the live site. If it lands in spam the first time, mark it **Not spam** and add `website@enquiry.matariglobal.com` to the inbox's contacts.

**Truck registration documents** are attached to the registration email. Photos are shrunk in the visitor's browser first; all documents together must stay under 4 MB (Vercel's upload limit is 4.5 MB per request), so applicants with larger files are told to send them on WhatsApp with their reference. The email has no Reply-To when the applicant leaves their email blank; call them instead.

Optional variables: `ENQUIRY_TO` (another inbox) and `ENQUIRY_FROM` (another sender; must be on the verified domain).

**Locally**, `npm run dev` runs the function too. Without `RESEND_API_KEY` it prints the email in the terminal instead of sending it. To send real emails locally, put `RESEND_API_KEY=...` in a `.env.local` file (it's git-ignored, never commit it).

## Still to do before launch

- **Turn on enquiry emails**: follow the setup steps under **Enquiry emails** above.
- **Client names are placeholders.** "Lorem Ipsum Ltd", "Dolor Sit Plc" and the rest in `src/data/clients.ts` need replacing with real, approved clients (add a `logo` to show their logo).
- **Other placeholder text.** The Privacy Policy's effective date ("Lorem ipsum 2026") and `[approved response time]` in both form success messages.
