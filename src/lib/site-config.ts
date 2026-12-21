export const SITE_CONFIG = {
  "brand": "Penny Plan",
  "slugName": "penny-plan",
  "tagline": "Simple savings challenge charts, printable budget trackers, and beginner money plans.",
  "heroTitle": "Penny Plan: Clear Trackers & Savings Challenges",
  "heroSubtitle": "Verified savings charts, no-spend challenge rules, and interactive calculators built for beginners.",
  "niche": "Budgeting & Printable Trackers",
  "pinterest": "@thepennyplan",
  "postRoute": "blog",
  "privacyRoute": "privacy-policy",
  "extraLegal": "disclaimer",
  "aboutSummary": "Penny Plan publishes printable savings trackers, no-spend challenge guides, and beginner budgeting examples.",
  "honestyNote": "Educational budgeting examples only — not personalised financial advice. All chart totals are verified arithmetically.",
  "categories": [
    {
      "name": "Budgeting Tips for Beginners",
      "slug": "budgeting-tips-for-beginners"
    },
    {
      "name": "Savings Challenge Ideas",
      "slug": "savings-challenge-ideas"
    },
    {
      "name": "Printable Budget Trackers",
      "slug": "printable-budget-trackers"
    },
    {
      "name": "No Spend Challenge Ideas",
      "slug": "no-spend-challenge-ideas"
    },
    {
      "name": "Simple Money Saving Tips",
      "slug": "simple-money-saving-tips"
    }
  ]
} as const;
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://penny-plan.vercel.app').replace(/\/+$/, '');
