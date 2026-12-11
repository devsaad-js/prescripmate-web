/** Non-translatable site config. Override per environment with NEXT_PUBLIC_* vars (see .env.example). */
export const site = {
  name: 'PrescripMate',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://prescripmate.com',
  appUrl: process.env.NEXT_PUBLIC_APP_URL ?? 'https://app.prescripmate.com',
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? 'hello@prescripmate.com',
}

/** Where "Get started" goes (the app's login/registration). */
export const appHref = `${site.appUrl}/login`
