# Connected Security Specialists Ltd – Lead-Gen Website (Next.js + Tailwind)

## 1) Install
npm install

## 2) Run locally
npm run dev
Open http://localhost:3000

## Important: Replace placeholders
- /public/logo.png  (replace with your logo image)
- Google Analytics ID: search for `G-XXXXXXX` in components/SiteComponents.js and replace with your GA4 Measurement ID
- Booking embed: replace Calendly link in BookingSection (components/SiteComponents.js)
- Map/Reviews embed: replace embed URLs as needed

## Contact form email (production)
Set environment variables (Vercel → Project Settings → Environment Variables):
- SMTP_HOST
- SMTP_PORT
- SMTP_USER
- SMTP_PASS
- CONTACT_TO (e.g. info@connected-security.co.uk)

## Deploy
1) Push this folder to GitHub
2) Import repo into Vercel
3) Add your domain in Vercel and set DNS in one.com
