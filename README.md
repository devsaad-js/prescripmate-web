# PrescripMate marketing website

Next.js showcase site for **prescripmate.com** (separate from the app at `app.prescripmate.com`, which lives in `../frontend`).

Pages: Home, Features, Pricing, Contact (+ sitemap, robots). All static.

```
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Configure (see `.env.example`)
- `NEXT_PUBLIC_APP_URL`: where the "Start prescribing free" / "Get started" buttons go (default `https://app.prescripmate.com/login`).
- `NEXT_PUBLIC_SITE_URL`: canonical URL for metadata/sitemap.
- `NEXT_PUBLIC_CONTACT_EMAIL`: contact address (default `hello@prescripmate.com`, **confirm it exists**).

## Languages (English default, Bangla)
Same URLs for both languages (no /bn subfolder). All copy lives in two JSON files loaded with i18next:
- `src/locales/en.json`
- `src/locales/bn.json` (keep the same structure as en.json)

The header button switches language; the choice is saved in the browser (`localStorage` key `pm.lang`) and `<html lang>` changes, which also switches the font to Hind Siliguri. Pages are static English HTML first, then switch to Bangla for returning Bangla visitors after load. Search engines therefore index English only; if Bangla SEO matters later, switch to separate URLs.

Features are marked **live** or **soon** in the JSON (`status`). **Pricing amounts are placeholders** ("Contact us"): edit `pricing.plans` in both files.

The contact form has no mail backend yet: it opens the visitor's email app (mailto). Swap `ContactForm.tsx` for a server action or form service when ready.

Theme tokens mirror the app's "Clinical calm" palette (`src/app/globals.css`), with automatic dark mode.
