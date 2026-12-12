export const siteConfig = {
  name: "Coozin",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3004",
  appStoreUrl: process.env.NEXT_PUBLIC_APP_STORE_URL,
  googlePlayUrl: process.env.NEXT_PUBLIC_GOOGLE_PLAY_URL,
  gaId: process.env.NEXT_PUBLIC_GA_ID,
  eduUrl: process.env.NEXT_PUBLIC_EDU_URL,
  contactPhone: process.env.NEXT_PUBLIC_CONTACT_PHONE,
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL,
  contactAddress: process.env.NEXT_PUBLIC_CONTACT_ADDRESS,
  telegramUrl: process.env.NEXT_PUBLIC_TELEGRAM_URL,
  instagramUrl: process.env.NEXT_PUBLIC_INSTAGRAM_URL,
} as const;
