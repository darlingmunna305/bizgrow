# BizGrow – Local Business Promotion and Market Analytics Portal

A full-stack web application built with **React, Tailwind CSS, Supabase (PostgreSQL + Authentication + RLS), Recharts, and Express.js** for local business discovery, promotion, and market analytics.

## Supabase Setup (Required for Real Auth & Database)

1. Create a free project at [supabase.com](https://supabase.com).
2. Open the **SQL Editor** in your Supabase dashboard and run the entire script from [`supabase/schema.sql`](./supabase/schema.sql).
   - This creates all 9 relational tables (`profiles`, `business_categories`, `businesses`, `products_services`, `promotions`, `reviews`, `favourites`, `enquiries`, `analytics_events`), seeds all 11 business categories, sets up the `on_auth_user_created` profile trigger, and enables Row Level Security (RLS).
3. In **Authentication → Providers → Email**, enable **Confirm email** and ensure your email template includes `{{ .Token }}` for 6-digit Email OTP verification (`/verify-otp`).
4. Create `bizgrow/.env` from `.env.example`:
   ```env
   VITE_SUPABASE_URL=https://YOUR_PROJECT_ID.supabase.co
   VITE_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
   ```

## Running Locally

```bash
cd bizgrow
npm install
npm run dev
```

Open **http://localhost:5173**.

### Lint & Production Build

```bash
npm run lint
npm run build
```

## Key Pages

- `/` — Landing Page
- `/explore` — Explore Local Businesses (11 categories, Mangalore directory)
- `/promotions` — Active & Expired Promotions and Festival Offers
- `/market-insights` — Market Analytics & Trends
- `/business/:id` — Business Details, Map, Products, Enquiries & Reviews
- `/register`, `/login`, `/forgot-password`, `/verify-otp`, `/reset-password` — Real Supabase Auth & Email OTP flows
- `/customer`, `/profile` — Customer Dashboard & Profile/Password Management
- `/owner/*` — Business Owner Dashboard (Profile, Products, Promotions, Enquiries, Analytics, AI Insights, Reviews)
- `/admin` — Administrator Control Center
