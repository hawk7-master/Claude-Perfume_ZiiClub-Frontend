-- ==========================================
-- CLOUDÉ PERFUMES: SUPABASE COMPLETE SCHEMA
-- Version 2.1 — Idempotent (safe to re-run)
-- Run this in: Supabase → SQL Editor → New Query
-- ==========================================

-- Enable required extensions
CREATE EXTENSION IF NOT EXISTS vector;
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ==========================================
-- 1. USERS TABLE (Extends Supabase Auth)
-- ==========================================
CREATE TABLE IF NOT EXISTS public.users (
    id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
    email TEXT UNIQUE NOT NULL,
    full_name TEXT,
    phone TEXT,
    gender TEXT,
    loyalty_tier TEXT DEFAULT 'Bronze' CHECK (loyalty_tier IN ('Bronze','Silver','Gold','Platinum')),
    fragrance_preferences JSONB DEFAULT '{}'::jsonb,
    scent_aura TEXT,
    total_spent DECIMAL(10,2) DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc', now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc', now()) NOT NULL
);

ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;

-- Drop existing policies before recreating
DROP POLICY IF EXISTS "Users can view own profile"   ON public.users;
DROP POLICY IF EXISTS "Users can update own profile" ON public.users;
DROP POLICY IF EXISTS "Admins can read all users"    ON public.users;

CREATE POLICY "Users can view own profile"
    ON public.users FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
    ON public.users FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Admins can read all users"
    ON public.users FOR SELECT
    USING ((auth.jwt() -> 'user_metadata' ->> 'role') = 'admin');

-- Auto-create user profile on Auth signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
    INSERT INTO public.users (id, email, full_name, phone, gender)
    VALUES (
        new.id,
        new.email,
        new.raw_user_meta_data ->> 'full_name',
        new.raw_user_meta_data ->> 'phone',
        new.raw_user_meta_data ->> 'gender'
    )
    ON CONFLICT (id) DO NOTHING;
    RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Auto-update updated_at
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER AS $$
BEGIN NEW.updated_at = NOW(); RETURN NEW; END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS users_updated_at ON public.users;
CREATE TRIGGER users_updated_at BEFORE UPDATE ON public.users
    FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();


-- ==========================================
-- 2. PRODUCTS TABLE
-- ==========================================
CREATE TABLE IF NOT EXISTS public.products (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    name TEXT NOT NULL,
    description TEXT,
    type TEXT,
    size TEXT,
    price DECIMAL(10,2) NOT NULL CHECK (price >= 0),
    notes TEXT,
    image_url TEXT,
    category TEXT,
    gender TEXT,
    family TEXT,
    scent_notes JSONB DEFAULT '{"top":[],"heart":[],"base":[]}'::jsonb,
    is_new BOOLEAN DEFAULT false,
    is_bestseller BOOLEAN DEFAULT false,
    is_visible BOOLEAN DEFAULT true,
    stock_count INTEGER DEFAULT 0 CHECK (stock_count >= 0),
    embedding vector(1536),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc', now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc', now()) NOT NULL
);

ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Products are publicly readable" ON public.products;
DROP POLICY IF EXISTS "Admins can manage products"     ON public.products;

CREATE POLICY "Products are publicly readable"
    ON public.products FOR SELECT USING (is_visible = true);

CREATE POLICY "Admins can manage products"
    ON public.products FOR ALL
    USING ((auth.jwt() -> 'user_metadata' ->> 'role') = 'admin');

DROP TRIGGER IF EXISTS products_updated_at ON public.products;
CREATE TRIGGER products_updated_at BEFORE UPDATE ON public.products
    FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE INDEX IF NOT EXISTS products_category_idx ON public.products(category);
CREATE INDEX IF NOT EXISTS products_family_idx    ON public.products(family);


-- ==========================================
-- 3. CATEGORIES TABLE
-- ==========================================
CREATE TABLE IF NOT EXISTS public.categories (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    name TEXT NOT NULL,
    description TEXT,
    slug TEXT UNIQUE NOT NULL,
    cover_image TEXT,
    display_order INTEGER DEFAULT 0,
    is_visible BOOLEAN DEFAULT true,
    product_ids UUID[] DEFAULT '{}',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc', now()) NOT NULL
);

ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Categories are publicly readable" ON public.categories;
DROP POLICY IF EXISTS "Admins can manage categories"     ON public.categories;

CREATE POLICY "Categories are publicly readable"
    ON public.categories FOR SELECT USING (is_visible = true);

CREATE POLICY "Admins can manage categories"
    ON public.categories FOR ALL
    USING ((auth.jwt() -> 'user_metadata' ->> 'role') = 'admin');


-- ==========================================
-- 4. ORDERS TABLE
-- ==========================================
CREATE TABLE IF NOT EXISTS public.orders (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    order_number TEXT UNIQUE NOT NULL DEFAULT ('CLD-' || upper(substring(uuid_generate_v4()::text, 1, 8))),
    user_id UUID REFERENCES public.users(id) ON DELETE SET NULL,
    customer_name TEXT NOT NULL,
    customer_email TEXT NOT NULL,
    customer_phone TEXT,
    shipping_address TEXT NOT NULL,
    shipping_city TEXT,
    shipping_state TEXT,
    shipping_pincode TEXT,
    subtotal DECIMAL(10,2) NOT NULL DEFAULT 0,
    shipping_fee DECIMAL(10,2) NOT NULL DEFAULT 0,
    total_amount DECIMAL(10,2) NOT NULL DEFAULT 0,
    payment_type TEXT NOT NULL DEFAULT 'cod' CHECK (payment_type IN ('online','cod')),
    payment_status TEXT NOT NULL DEFAULT 'pending' CHECK (payment_status IN ('pending','paid','failed','refunded')),
    stripe_session_id TEXT,
    delivery_status TEXT NOT NULL DEFAULT 'order-received'
        CHECK (delivery_status IN ('order-received','processing','packed','shipped','out-for-delivery','delivered','returned','failed-delivery')),
    tracking_number TEXT,
    estimated_delivery DATE,
    delivered_at TIMESTAMP WITH TIME ZONE,
    customer_received BOOLEAN DEFAULT false,
    admin_notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc', now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc', now()) NOT NULL
);

ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users can view own orders"    ON public.orders;
DROP POLICY IF EXISTS "Users can insert own orders"  ON public.orders;
DROP POLICY IF EXISTS "Admins can manage all orders" ON public.orders;
DROP POLICY IF EXISTS "Service role can insert orders" ON public.orders;

CREATE POLICY "Users can view own orders"
    ON public.orders FOR SELECT USING (auth.uid() = user_id);

-- Users can only insert orders assigned to themselves
CREATE POLICY "Users can insert own orders"
    ON public.orders FOR INSERT
    WITH CHECK (auth.uid() IS NOT NULL AND (user_id IS NULL OR auth.uid() = user_id));

-- Service role (used by Netlify functions) bypasses RLS automatically

CREATE POLICY "Admins can manage all orders"
    ON public.orders FOR ALL
    USING ((auth.jwt() -> 'user_metadata' ->> 'role') = 'admin');

DROP TRIGGER IF EXISTS orders_updated_at ON public.orders;
CREATE TRIGGER orders_updated_at BEFORE UPDATE ON public.orders
    FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE INDEX IF NOT EXISTS orders_user_id_idx        ON public.orders(user_id);
CREATE INDEX IF NOT EXISTS orders_payment_status_idx ON public.orders(payment_status);
CREATE INDEX IF NOT EXISTS orders_delivery_status_idx ON public.orders(delivery_status);
CREATE INDEX IF NOT EXISTS orders_created_at_idx     ON public.orders(created_at DESC);

-- Add refund fields to orders
ALTER TABLE public.orders ADD COLUMN IF NOT EXISTS refund_status TEXT CHECK (refund_status IN ('pending', 'approved', 'rejected', 'processed'));
ALTER TABLE public.orders ADD COLUMN IF NOT EXISTS refund_reason TEXT;

-- Auto-update loyalty tier when order paid
CREATE OR REPLACE FUNCTION public.update_user_total_spent()
RETURNS TRIGGER AS $$
BEGIN
    IF NEW.payment_status = 'paid' AND OLD.payment_status != 'paid' AND NEW.user_id IS NOT NULL THEN
        UPDATE public.users
        SET total_spent = total_spent + NEW.total_amount,
            loyalty_tier = CASE
                WHEN total_spent + NEW.total_amount >= 1000 THEN 'Platinum'
                WHEN total_spent + NEW.total_amount >= 500  THEN 'Gold'
                WHEN total_spent + NEW.total_amount >= 150  THEN 'Silver'
                ELSE 'Bronze'
            END
        WHERE id = NEW.user_id;
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_order_paid ON public.orders;
CREATE TRIGGER on_order_paid AFTER UPDATE ON public.orders
    FOR EACH ROW EXECUTE FUNCTION public.update_user_total_spent();


-- ==========================================
-- 5. ORDER ITEMS TABLE
-- ==========================================
CREATE TABLE IF NOT EXISTS public.order_items (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    order_id UUID REFERENCES public.orders(id) ON DELETE CASCADE NOT NULL,
    product_id UUID REFERENCES public.products(id) ON DELETE SET NULL,
    product_name TEXT NOT NULL,
    product_image TEXT,
    product_notes TEXT,
    quantity INTEGER NOT NULL DEFAULT 1 CHECK (quantity > 0),
    unit_price DECIMAL(10,2) NOT NULL,
    total_price DECIMAL(10,2) GENERATED ALWAYS AS (quantity * unit_price) STORED
);

ALTER TABLE public.order_items ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users can view own order items" ON public.order_items;
DROP POLICY IF EXISTS "Allow insert on checkout"        ON public.order_items;
DROP POLICY IF EXISTS "Authenticated insert on checkout" ON public.order_items;
DROP POLICY IF EXISTS "Admins can manage order items"   ON public.order_items;

CREATE POLICY "Users can view own order items"
    ON public.order_items FOR SELECT
    USING (EXISTS (
        SELECT 1 FROM public.orders
        WHERE orders.id = order_items.order_id
        AND orders.user_id = auth.uid()
    ));

-- Order items can only be inserted by the owner of the parent order
CREATE POLICY "Authenticated insert on checkout"
    ON public.order_items FOR INSERT
    WITH CHECK (
        auth.uid() IS NOT NULL
        AND EXISTS (
            SELECT 1 FROM public.orders
            WHERE orders.id = order_id
            AND (orders.user_id = auth.uid() OR orders.user_id IS NULL)
        )
    );

CREATE POLICY "Admins can manage order items"
    ON public.order_items FOR ALL
    USING ((auth.jwt() -> 'user_metadata' ->> 'role') = 'admin');


-- ==========================================
-- 6. SCENT PROFILES TABLE (AI Concierge)
-- ==========================================
CREATE TABLE IF NOT EXISTS public.scent_profiles (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    user_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
    session_id TEXT,
    mood TEXT,
    aura TEXT,
    flavor TEXT,
    flower TEXT,
    environment TEXT,
    memory TEXT,
    computed_aura TEXT,
    top_notes TEXT[],
    heart_notes TEXT[],
    base_notes TEXT[],
    ideal_family TEXT,
    matched_product_id UUID REFERENCES public.products(id) ON DELETE SET NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc', now()) NOT NULL
);

ALTER TABLE public.scent_profiles ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users can view own scent profiles"  ON public.scent_profiles;
DROP POLICY IF EXISTS "Allow scent profile insert"          ON public.scent_profiles;
DROP POLICY IF EXISTS "Authenticated scent profile insert"   ON public.scent_profiles;
DROP POLICY IF EXISTS "Admins can read all scent profiles"  ON public.scent_profiles;

CREATE POLICY "Users can view own scent profiles"
    ON public.scent_profiles FOR SELECT USING (auth.uid() = user_id);

-- Scent profiles require authentication (guest profiles use session_id)
CREATE POLICY "Authenticated scent profile insert"
    ON public.scent_profiles FOR INSERT
    WITH CHECK (auth.uid() IS NOT NULL OR user_id IS NULL);

CREATE POLICY "Admins can read all scent profiles"
    ON public.scent_profiles FOR SELECT
    USING ((auth.jwt() -> 'user_metadata' ->> 'role') = 'admin');


-- ==========================================
-- 7. SUGGESTIONS & FEEDBACK TABLE
-- ==========================================
CREATE TABLE IF NOT EXISTS public.suggestions (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    user_id UUID REFERENCES public.users(id) ON DELETE SET NULL,
    message TEXT NOT NULL,
    type TEXT DEFAULT 'feedback' CHECK (type IN ('feedback','complaint','suggestion','review')),
    rating INTEGER CHECK (rating BETWEEN 1 AND 5),
    status TEXT DEFAULT 'unread' CHECK (status IN ('unread','reviewed','resolved')),
    admin_reply TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc', now()) NOT NULL
);

ALTER TABLE public.suggestions ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Allow anonymous insert"       ON public.suggestions;
DROP POLICY IF EXISTS "Authenticated feedback insert" ON public.suggestions;
DROP POLICY IF EXISTS "Users can view own suggestions" ON public.suggestions;
DROP POLICY IF EXISTS "Admins can manage suggestions" ON public.suggestions;

-- Feedback requires authentication; message length limited at DB level
CREATE POLICY "Authenticated feedback insert"
    ON public.suggestions FOR INSERT
    WITH CHECK (auth.uid() IS NOT NULL AND length(message) <= 2000);

CREATE POLICY "Users can view own suggestions"
    ON public.suggestions FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Admins can manage suggestions"
    ON public.suggestions FOR ALL
    USING ((auth.jwt() -> 'user_metadata' ->> 'role') = 'admin');


-- ==========================================
-- ANALYTICS VIEW
-- ==========================================
CREATE OR REPLACE VIEW public.analytics_summary AS
SELECT
    COUNT(DISTINCT o.id)                                                        AS total_orders,
    COUNT(DISTINCT o.user_id)                                                   AS total_customers,
    COALESCE(SUM(o.total_amount)  FILTER (WHERE o.payment_status = 'paid'), 0)  AS total_revenue,
    COALESCE(AVG(o.total_amount)  FILTER (WHERE o.payment_status = 'paid'), 0)  AS avg_order_value,
    COUNT(o.id) FILTER (WHERE o.payment_type = 'cod')                           AS cod_orders,
    COUNT(o.id) FILTER (WHERE o.payment_type = 'online')                        AS online_orders,
    COUNT(o.id) FILTER (WHERE o.delivery_status = 'delivered')                  AS delivered_orders,
    COUNT(o.id) FILTER (WHERE o.delivery_status IN ('order-received','processing','packed')) AS pending_orders
FROM public.orders o;


-- ==========================================
-- SEED DATA (3 starter products)
-- ==========================================
INSERT INTO public.products (name, type, size, price, notes, category, family, is_new, is_bestseller, stock_count)
VALUES
    ('L''Air Rosé',  'Eau de Parfum',  '50ml', 129.00, 'Damask Rose · White Musk',       'her',   'floral', true,  true,  50),
    ('Velvet Oud',   'Eau de Parfum',  '75ml', 189.00, 'Sandalwood · Amber · Oud',       'him',   'oud',    false, true,  30),
    ('Azur Haze',   'Eau de Toilette', '50ml',  99.00, 'Bergamot · Sea Salt · Lily',     'unisex','fresh',  true,  false, 40)
ON CONFLICT DO NOTHING;


-- ==========================================
-- 8. PAYMENTS TABLE (Razorpay Integration)
-- ==========================================
CREATE TABLE IF NOT EXISTS public.payments (
    payment_id TEXT PRIMARY KEY,
    order_id UUID REFERENCES public.orders(id) ON DELETE CASCADE,
    customer_id UUID REFERENCES public.users(id) ON DELETE SET NULL,
    amount DECIMAL(10,2) NOT NULL,
    currency TEXT DEFAULT 'INR',
    payment_method TEXT,
    gateway TEXT DEFAULT 'razorpay',
    transaction_id TEXT,
    status TEXT DEFAULT 'pending' CHECK (status IN ('pending','paid','failed','refunded')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc', now()) NOT NULL
);

ALTER TABLE public.payments ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users can view own payments" ON public.payments;
DROP POLICY IF EXISTS "Admins can manage payments" ON public.payments;

CREATE POLICY "Users can view own payments"
    ON public.payments FOR SELECT USING (auth.uid() = customer_id);

CREATE POLICY "Admins can manage payments"
    ON public.payments FOR ALL
    USING ((auth.jwt() -> 'user_metadata' ->> 'role') = 'admin');

CREATE INDEX IF NOT EXISTS payments_order_id_idx ON public.payments(order_id);
CREATE INDEX IF NOT EXISTS payments_status_idx ON public.payments(status);


-- ==========================================
-- 9. AUDIT LOGS TABLE (Security Tracking)
-- ==========================================
CREATE TABLE IF NOT EXISTS public.audit_logs (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    user_id UUID REFERENCES public.users(id) ON DELETE SET NULL,
    user_email TEXT,
    action TEXT NOT NULL,
    details TEXT,
    ip_address TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc', now()) NOT NULL
);

ALTER TABLE public.audit_logs ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Admins can view audit logs" ON public.audit_logs;
DROP POLICY IF EXISTS "Authenticated can insert audit logs" ON public.audit_logs;
DROP POLICY IF EXISTS "Service role audit insert" ON public.audit_logs;

-- Only admins can view audit logs
CREATE POLICY "Admins can view audit logs"
    ON public.audit_logs FOR SELECT
    USING ((auth.jwt() -> 'user_metadata' ->> 'role') = 'admin');

-- Authenticated users can insert audit entries (for tracking their own actions)
CREATE POLICY "Authenticated can insert audit logs"
    ON public.audit_logs FOR INSERT
    WITH CHECK (auth.uid() IS NOT NULL);

-- Service role (Netlify functions) bypasses RLS for server-side logging

CREATE INDEX IF NOT EXISTS audit_logs_user_id_idx ON public.audit_logs(user_id);
CREATE INDEX IF NOT EXISTS audit_logs_action_idx ON public.audit_logs(action);
CREATE INDEX IF NOT EXISTS audit_logs_created_at_idx ON public.audit_logs(created_at DESC);


-- ==========================================
-- 10. VECTOR MATCHING FUNCTION (Hybrid Search)
-- ==========================================
CREATE OR REPLACE FUNCTION match_products(
  query_embedding vector(1536),
  match_threshold float,
  match_count int,
  filter_category text default null,
  filter_family text default null
)
RETURNS TABLE (
  id uuid,
  name text,
  description text,
  type text,
  size text,
  price decimal,
  notes text,
  image_url text,
  category text,
  gender text,
  family text,
  scent_notes jsonb,
  is_new boolean,
  is_bestseller boolean,
  stock_count integer,
  similarity float
)
LANGUAGE plpgsql
AS $$
BEGIN
  RETURN QUERY
  SELECT
    p.id,
    p.name,
    p.description,
    p.type,
    p.size,
    p.price,
    p.notes,
    p.image_url,
    p.category,
    p.gender,
    p.family,
    p.scent_notes,
    p.is_new,
    p.is_bestseller,
    p.stock_count,
    1 - (p.embedding <=> query_embedding) AS similarity
  FROM public.products p
  WHERE p.is_visible = true
    AND (filter_category IS NULL OR p.category = filter_category)
    AND (filter_family IS NULL OR p.family = filter_family)
    AND 1 - (p.embedding <=> query_embedding) > match_threshold
  ORDER BY p.embedding <=> query_embedding
  LIMIT match_count;
END;
$$;

