-- BizGrow – Local Business Promotion and Market Analytics Portal
-- Complete PostgreSQL / Supabase Schema, Trigger, Seed Categories & RLS Policies

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. profiles (linked 1:1 with auth.users)
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT NOT NULL DEFAULT '',
  email TEXT UNIQUE NOT NULL,
  mobile_number TEXT,
  role TEXT NOT NULL DEFAULT 'customer' CHECK (role IN ('customer', 'owner', 'admin')),
  city TEXT DEFAULT 'Mangalore',
  avatar_url TEXT,
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'suspended')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Automatically create a profile row when a user signs up in Supabase Auth
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name, email, mobile_number, role)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'full_name', ''),
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'mobile_number', ''),
    COALESCE(NEW.raw_user_meta_data->>'role', 'customer')
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- 2. business_categories
CREATE TABLE IF NOT EXISTS public.business_categories (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT UNIQUE NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  icon TEXT DEFAULT 'Store',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Seed the 11 standard local business categories
INSERT INTO public.business_categories (name, slug, icon) VALUES
  ('Restaurants and Hotels', 'restaurants-and-hotels', 'Utensils'),
  ('Grocery Stores', 'grocery-stores', 'ShoppingBag'),
  ('Clothing Shops', 'clothing-shops', 'Shirt'),
  ('Electronics Shops', 'electronics-shops', 'Cpu'),
  ('Medical Stores', 'medical-stores', 'HeartPulse'),
  ('Educational Institutions', 'educational-institutions', 'GraduationCap'),
  ('Beauty Salons', 'beauty-salons', 'Sparkles'),
  ('Fitness Centres', 'fitness-centres', 'Dumbbell'),
  ('Automobile Services', 'automobile-services', 'Car'),
  ('Home Services', 'home-services', 'Wrench'),
  ('Other Local Businesses', 'other-local-businesses', 'Store')
ON CONFLICT (name) DO NOTHING;

-- 3. businesses
CREATE TABLE IF NOT EXISTS public.businesses (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  owner_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  category_id UUID REFERENCES public.business_categories(id) ON DELETE SET NULL,
  category TEXT NOT NULL DEFAULT 'Other Local Businesses',
  name TEXT NOT NULL,
  description TEXT,
  address TEXT,
  city TEXT DEFAULT 'Mangalore',
  phone TEXT,
  email TEXT,
  website TEXT,
  maps_url TEXT,
  logo_url TEXT,
  photos TEXT[] DEFAULT '{}',
  opening_hours JSONB DEFAULT '{"mon":"9:00 AM - 9:00 PM","tue":"9:00 AM - 9:00 PM","wed":"9:00 AM - 9:00 PM","thu":"9:00 AM - 9:00 PM","fri":"9:00 AM - 9:00 PM","sat":"9:00 AM - 9:00 PM","sun":"10:00 AM - 8:00 PM"}'::jsonb,
  latitude DOUBLE PRECISION DEFAULT 12.8886,
  longitude DOUBLE PRECISION DEFAULT 74.9182,
  is_open BOOLEAN NOT NULL DEFAULT TRUE,
  is_verified BOOLEAN NOT NULL DEFAULT FALSE,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
  rating NUMERIC(3,2) NOT NULL DEFAULT 0,
  total_reviews INTEGER NOT NULL DEFAULT 0,
  total_views INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. products_services
CREATE TABLE IF NOT EXISTS public.products_services (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  business_id UUID NOT NULL REFERENCES public.businesses(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  category TEXT,
  description TEXT,
  price NUMERIC(10,2) NOT NULL DEFAULT 0 CHECK (price >= 0),
  image_url TEXT,
  in_stock BOOLEAN NOT NULL DEFAULT TRUE,
  views INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 5. promotions
CREATE TABLE IF NOT EXISTS public.promotions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  business_id UUID NOT NULL REFERENCES public.businesses(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  offer_type TEXT DEFAULT 'discount' CHECK (offer_type IN ('discount', 'festival', 'banner', 'flash')),
  discount_value NUMERIC(10,2) DEFAULT 0,
  discount_type TEXT DEFAULT 'percentage' CHECK (discount_type IN ('percentage', 'fixed')),
  promo_code TEXT,
  banner_url TEXT,
  start_date DATE NOT NULL,
  end_date DATE NOT NULL,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  impressions INTEGER NOT NULL DEFAULT 0,
  clicks INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 6. reviews
CREATE TABLE IF NOT EXISTS public.reviews (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  business_id UUID NOT NULL REFERENCES public.businesses(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  rating INTEGER NOT NULL CHECK (rating BETWEEN 1 AND 5),
  comment TEXT NOT NULL,
  owner_reply TEXT,
  reported BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (business_id, user_id)
);

-- 7. favourites
CREATE TABLE IF NOT EXISTS public.favourites (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  business_id UUID NOT NULL REFERENCES public.businesses(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (user_id, business_id)
);

-- 8. enquiries
CREATE TABLE IF NOT EXISTS public.enquiries (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  business_id UUID NOT NULL REFERENCES public.businesses(id) ON DELETE CASCADE,
  user_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  sender_name TEXT NOT NULL,
  sender_email TEXT NOT NULL,
  sender_phone TEXT,
  message TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'replied', 'closed')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 9. analytics_events
CREATE TABLE IF NOT EXISTS public.analytics_events (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  business_id UUID REFERENCES public.businesses(id) ON DELETE CASCADE,
  user_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  event_type TEXT NOT NULL CHECK (event_type IN ('profile_view', 'product_view', 'search', 'promo_click', 'enquiry')),
  search_query TEXT,
  category TEXT,
  city TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Enable Row Level Security (RLS)
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.business_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.businesses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products_services ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.promotions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.favourites ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.enquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.analytics_events ENABLE ROW LEVEL SECURITY;

-- Helper to check admin role safely
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin'
  );
$$ LANGUAGE sql SECURITY DEFINER STABLE;

-- Profiles Policies
CREATE POLICY "Users can view own profile or admins view all"
  ON public.profiles FOR SELECT USING (auth.uid() = id OR public.is_admin());
CREATE POLICY "Users can update own profile"
  ON public.profiles FOR UPDATE USING (auth.uid() = id OR public.is_admin());

-- Categories Policies
CREATE POLICY "Anyone can view categories"
  ON public.business_categories FOR SELECT USING (TRUE);
CREATE POLICY "Admins can manage categories"
  ON public.business_categories FOR ALL USING (public.is_admin());

-- Businesses Policies
CREATE POLICY "Public approved businesses viewable by all"
  ON public.businesses FOR SELECT USING (status = 'approved' OR auth.uid() = owner_id OR public.is_admin());
CREATE POLICY "Owners can insert businesses"
  ON public.businesses FOR INSERT WITH CHECK (auth.uid() = owner_id);
CREATE POLICY "Owners or admins can update businesses"
  ON public.businesses FOR UPDATE USING (auth.uid() = owner_id OR public.is_admin());
CREATE POLICY "Owners or admins can delete businesses"
  ON public.businesses FOR DELETE USING (auth.uid() = owner_id OR public.is_admin());

-- Products/Services Policies
CREATE POLICY "Anyone can view products"
  ON public.products_services FOR SELECT USING (TRUE);
CREATE POLICY "Owners can manage own products"
  ON public.products_services FOR ALL USING (
    EXISTS (SELECT 1 FROM public.businesses b WHERE b.id = business_id AND (b.owner_id = auth.uid() OR public.is_admin()))
  );

-- Promotions Policies
CREATE POLICY "Anyone can view promotions"
  ON public.promotions FOR SELECT USING (TRUE);
CREATE POLICY "Owners or admins can manage promotions"
  ON public.promotions FOR ALL USING (
    EXISTS (SELECT 1 FROM public.businesses b WHERE b.id = business_id AND (b.owner_id = auth.uid() OR public.is_admin()))
  );

-- Reviews Policies
CREATE POLICY "Anyone can view reviews"
  ON public.reviews FOR SELECT USING (TRUE);
CREATE POLICY "Authenticated users can insert own reviews"
  ON public.reviews FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users update own reviews or owners reply"
  ON public.reviews FOR UPDATE USING (
    auth.uid() = user_id
    OR public.is_admin()
    OR EXISTS (SELECT 1 FROM public.businesses b WHERE b.id = business_id AND b.owner_id = auth.uid())
  );
CREATE POLICY "Users or admins delete reviews"
  ON public.reviews FOR DELETE USING (auth.uid() = user_id OR public.is_admin());

-- Favourites Policies
CREATE POLICY "Users manage own favourites"
  ON public.favourites FOR ALL USING (auth.uid() = user_id);

-- Enquiries Policies
CREATE POLICY "Senders, business owners, and admins view enquiries"
  ON public.enquiries FOR SELECT USING (
    auth.uid() = user_id
    OR public.is_admin()
    OR EXISTS (SELECT 1 FROM public.businesses b WHERE b.id = business_id AND b.owner_id = auth.uid())
  );
CREATE POLICY "Anyone can create enquiries"
  ON public.enquiries FOR INSERT WITH CHECK (TRUE);

-- Analytics Events Policies
CREATE POLICY "Anyone can log analytics events"
  ON public.analytics_events FOR INSERT WITH CHECK (TRUE);
CREATE POLICY "Owners and admins view analytics events"
  ON public.analytics_events FOR SELECT USING (
    public.is_admin()
    OR EXISTS (SELECT 1 FROM public.businesses b WHERE b.id = business_id AND b.owner_id = auth.uid())
  );
