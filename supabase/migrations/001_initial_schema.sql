-- STE SAM GOLD PostgreSQL / Supabase Reference Migration
-- Complete relational schema + Row Level Security (RLS) policies

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 1. Profiles (Admin & Staff RBAC)
CREATE TABLE IF NOT EXISTS profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL UNIQUE,
  full_name TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'editor' CHECK (role IN ('super_admin', 'admin', 'editor')),
  active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. Categories
CREATE TABLE IF NOT EXISTS categories (
  id TEXT PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE,
  name_fr TEXT NOT NULL,
  name_ar TEXT NOT NULL,
  description_fr TEXT NOT NULL DEFAULT '',
  description_ar TEXT NOT NULL DEFAULT '',
  image TEXT NOT NULL DEFAULT '',
  image_focus TEXT NOT NULL DEFAULT 'object-center',
  icon TEXT NOT NULL DEFAULT 'layers',
  schematic TEXT NOT NULL DEFAULT 'led',
  display_order INTEGER NOT NULL DEFAULT 0,
  published BOOLEAN NOT NULL DEFAULT TRUE,
  subcategories JSONB NOT NULL DEFAULT '[]'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_categories_published_order ON categories(published, display_order);

-- 3. Brands
CREATE TABLE IF NOT EXISTS brands (
  id TEXT PRIMARY KEY,
  code TEXT NOT NULL UNIQUE,
  name_fr TEXT NOT NULL,
  name_ar TEXT NOT NULL,
  description_fr TEXT NOT NULL DEFAULT '',
  description_ar TEXT NOT NULL DEFAULT '',
  logo_url TEXT NOT NULL DEFAULT '',
  sector TEXT NOT NULL CHECK (sector IN ('fasteners', 'electrical', 'lighting')),
  status_label_fr TEXT NOT NULL DEFAULT '',
  status_label_ar TEXT NOT NULL DEFAULT '',
  display_order INTEGER NOT NULL DEFAULT 0,
  published BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_brands_published_order ON brands(published, display_order);

-- 4. Products
CREATE TABLE IF NOT EXISTS products (
  id TEXT PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE,
  reference TEXT NOT NULL UNIQUE,
  category_id TEXT NOT NULL REFERENCES categories(id) ON DELETE RESTRICT,
  brand_id TEXT REFERENCES brands(id) ON DELETE SET NULL,
  name_fr TEXT NOT NULL,
  name_ar TEXT NOT NULL,
  short_desc_fr TEXT NOT NULL DEFAULT '',
  short_desc_ar TEXT NOT NULL DEFAULT '',
  detailed_desc_fr TEXT NOT NULL DEFAULT '',
  detailed_desc_ar TEXT NOT NULL DEFAULT '',
  price_mad NUMERIC(12, 2) NOT NULL CHECK (price_mad > 0),
  discount_price_mad NUMERIC(12, 2) CHECK (discount_price_mad IS NULL OR discount_price_mad >= 0),
  price_unit_fr TEXT NOT NULL DEFAULT 'pièce',
  price_unit_ar TEXT NOT NULL DEFAULT 'قطعة',
  stock_quantity INTEGER NOT NULL DEFAULT 0 CHECK (stock_quantity >= 0),
  availability_status TEXT NOT NULL DEFAULT 'in_stock' CHECK (availability_status IN ('in_stock', 'low_stock', 'out_of_stock', 'on_order')),
  main_image TEXT NOT NULL DEFAULT '',
  image_focus TEXT NOT NULL DEFAULT 'object-center',
  schematic TEXT NOT NULL DEFAULT 'led',
  application TEXT NOT NULL DEFAULT 'both' CHECK (application IN ('industrial', 'residential', 'both')),
  variants JSONB NOT NULL DEFAULT '[]'::jsonb,
  specs JSONB NOT NULL DEFAULT '[]'::jsonb,
  related_ids JSONB NOT NULL DEFAULT '[]'::jsonb,
  seo_title_fr TEXT NOT NULL DEFAULT '',
  seo_title_ar TEXT NOT NULL DEFAULT '',
  seo_desc_fr TEXT NOT NULL DEFAULT '',
  seo_desc_ar TEXT NOT NULL DEFAULT '',
  featured BOOLEAN NOT NULL DEFAULT FALSE,
  published BOOLEAN NOT NULL DEFAULT TRUE,
  is_demo BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_products_category ON products(category_id);
CREATE INDEX IF NOT EXISTS idx_products_brand ON products(brand_id);
CREATE INDEX IF NOT EXISTS idx_products_published_featured ON products(published, featured);

-- 5. Product Images
CREATE TABLE IF NOT EXISTS product_images (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id TEXT NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  url TEXT NOT NULL,
  alt_fr TEXT NOT NULL DEFAULT '',
  alt_ar TEXT NOT NULL DEFAULT '',
  is_main BOOLEAN NOT NULL DEFAULT FALSE,
  sort_order INTEGER NOT NULL DEFAULT 0,
  file_name TEXT NOT NULL DEFAULT '',
  mime_type TEXT NOT NULL DEFAULT '',
  size_bytes INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_product_images_product ON product_images(product_id, sort_order);

-- 6. Quote Requests
CREATE TABLE IF NOT EXISTS quote_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  ticket_id TEXT NOT NULL UNIQUE,
  full_name TEXT NOT NULL,
  company TEXT,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  city TEXT,
  notes TEXT,
  language TEXT NOT NULL DEFAULT 'fr' CHECK (language IN ('fr', 'ar')),
  status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'pending', 'contacted', 'completed', 'cancelled')),
  estimated_total_mad NUMERIC(12, 2) NOT NULL DEFAULT 0,
  items_count INTEGER NOT NULL DEFAULT 1,
  admin_notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_quote_requests_status ON quote_requests(status, created_at DESC);

-- 7. Quote Request Items
CREATE TABLE IF NOT EXISTS quote_request_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  quote_request_id UUID NOT NULL REFERENCES quote_requests(id) ON DELETE CASCADE,
  product_id TEXT NOT NULL,
  reference TEXT NOT NULL,
  product_name_fr TEXT NOT NULL DEFAULT '',
  product_name_ar TEXT NOT NULL DEFAULT '',
  variant TEXT NOT NULL DEFAULT 'Standard',
  quantity INTEGER NOT NULL CHECK (quantity > 0),
  unit_price_mad NUMERIC(12, 2) NOT NULL DEFAULT 0,
  line_total_mad NUMERIC(12, 2) NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_quote_items_request ON quote_request_items(quote_request_id);

-- 8. Homepage Sections
CREATE TABLE IF NOT EXISTS homepage_sections (
  id TEXT PRIMARY KEY,
  section_key TEXT NOT NULL UNIQUE,
  display_order INTEGER NOT NULL DEFAULT 0,
  visible BOOLEAN NOT NULL DEFAULT TRUE,
  bg_image TEXT NOT NULL DEFAULT '',
  eyebrow_fr TEXT NOT NULL DEFAULT '',
  eyebrow_ar TEXT NOT NULL DEFAULT '',
  title_fr TEXT NOT NULL DEFAULT '',
  title_ar TEXT NOT NULL DEFAULT '',
  subtitle_fr TEXT NOT NULL DEFAULT '',
  subtitle_ar TEXT NOT NULL DEFAULT '',
  body_fr TEXT NOT NULL DEFAULT '',
  body_ar TEXT NOT NULL DEFAULT '',
  primary_btn_label_fr TEXT NOT NULL DEFAULT '',
  primary_btn_label_ar TEXT NOT NULL DEFAULT '',
  primary_btn_link TEXT NOT NULL DEFAULT '',
  secondary_btn_label_fr TEXT NOT NULL DEFAULT '',
  secondary_btn_label_ar TEXT NOT NULL DEFAULT '',
  secondary_btn_link TEXT NOT NULL DEFAULT '',
  featured_product_ids JSONB NOT NULL DEFAULT '[]'::jsonb,
  featured_category_ids JSONB NOT NULL DEFAULT '[]'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 9. Website Content
CREATE TABLE IF NOT EXISTS website_content (
  id TEXT PRIMARY KEY,
  content_key TEXT NOT NULL UNIQUE,
  title_fr TEXT NOT NULL DEFAULT '',
  title_ar TEXT NOT NULL DEFAULT '',
  subtitle_fr TEXT NOT NULL DEFAULT '',
  subtitle_ar TEXT NOT NULL DEFAULT '',
  body_fr TEXT NOT NULL DEFAULT '',
  body_ar TEXT NOT NULL DEFAULT '',
  mission_title_fr TEXT NOT NULL DEFAULT '',
  mission_title_ar TEXT NOT NULL DEFAULT '',
  mission_body_fr TEXT NOT NULL DEFAULT '',
  mission_body_ar TEXT NOT NULL DEFAULT '',
  vision_title_fr TEXT NOT NULL DEFAULT '',
  vision_title_ar TEXT NOT NULL DEFAULT '',
  vision_body_fr TEXT NOT NULL DEFAULT '',
  vision_body_ar TEXT NOT NULL DEFAULT '',
  items JSONB NOT NULL DEFAULT '[]'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 10. Company Settings
CREATE TABLE IF NOT EXISTS company_settings (
  id TEXT PRIMARY KEY DEFAULT 'main',
  company_name_fr TEXT NOT NULL,
  company_name_ar TEXT NOT NULL,
  logo_url TEXT NOT NULL,
  short_descriptor_fr TEXT NOT NULL DEFAULT '',
  short_descriptor_ar TEXT NOT NULL DEFAULT '',
  phone TEXT NOT NULL,
  whatsapp TEXT NOT NULL,
  email TEXT NOT NULL,
  address_fr TEXT NOT NULL DEFAULT '',
  address_ar TEXT NOT NULL DEFAULT '',
  city_fr TEXT NOT NULL DEFAULT '',
  city_ar TEXT NOT NULL DEFAULT '',
  country_fr TEXT NOT NULL DEFAULT 'Maroc',
  country_ar TEXT NOT NULL DEFAULT 'المغرب',
  google_maps_url TEXT NOT NULL DEFAULT '',
  map_lat TEXT NOT NULL DEFAULT '',
  map_lng TEXT NOT NULL DEFAULT '',
  facebook_url TEXT NOT NULL DEFAULT '',
  instagram_url TEXT NOT NULL DEFAULT '',
  linkedin_url TEXT NOT NULL DEFAULT '',
  business_hours_fr TEXT NOT NULL DEFAULT '',
  business_hours_ar TEXT NOT NULL DEFAULT '',
  currency TEXT NOT NULL DEFAULT 'MAD',
  default_language TEXT NOT NULL DEFAULT 'fr',
  show_prices BOOLEAN NOT NULL DEFAULT TRUE,
  enable_quote_cart BOOLEAN NOT NULL DEFAULT TRUE,
  maintenance_mode BOOLEAN NOT NULL DEFAULT FALSE,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 11. SEO Settings
CREATE TABLE IF NOT EXISTS seo_settings (
  id TEXT PRIMARY KEY,
  page_key TEXT NOT NULL UNIQUE,
  title_fr TEXT NOT NULL DEFAULT '',
  title_ar TEXT NOT NULL DEFAULT '',
  description_fr TEXT NOT NULL DEFAULT '',
  description_ar TEXT NOT NULL DEFAULT '',
  og_title_fr TEXT NOT NULL DEFAULT '',
  og_title_ar TEXT NOT NULL DEFAULT '',
  og_description_fr TEXT NOT NULL DEFAULT '',
  og_description_ar TEXT NOT NULL DEFAULT '',
  og_image TEXT NOT NULL DEFAULT '',
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Row Level Security (RLS)
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE brands ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE product_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE quote_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE quote_request_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE homepage_sections ENABLE ROW LEVEL SECURITY;
ALTER TABLE website_content ENABLE ROW LEVEL SECURITY;
ALTER TABLE company_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE seo_settings ENABLE ROW LEVEL SECURITY;

CREATE OR REPLACE FUNCTION is_active_admin()
RETURNS BOOLEAN AS $$
  SELECT EXISTS (
    SELECT 1 FROM profiles
    WHERE id = auth.uid()
      AND active = TRUE
      AND role IN ('super_admin', 'admin', 'editor')
  );
$$ LANGUAGE sql SECURITY DEFINER STABLE;

-- Public read published catalog & site content
CREATE POLICY "Public read published categories" ON categories FOR SELECT USING (published = TRUE OR is_active_admin());
CREATE POLICY "Admin manage categories" ON categories FOR ALL USING (is_active_admin());

CREATE POLICY "Public read published brands" ON brands FOR SELECT USING (published = TRUE OR is_active_admin());
CREATE POLICY "Admin manage brands" ON brands FOR ALL USING (is_active_admin());

CREATE POLICY "Public read published products" ON products FOR SELECT USING (published = TRUE OR is_active_admin());
CREATE POLICY "Admin manage products" ON products FOR ALL USING (is_active_admin());

CREATE POLICY "Public read published product images" ON product_images FOR SELECT USING (
  is_active_admin() OR EXISTS (SELECT 1 FROM products p WHERE p.id = product_id AND p.published = TRUE)
);
CREATE POLICY "Admin manage product images" ON product_images FOR ALL USING (is_active_admin());

CREATE POLICY "Public submit quote requests" ON quote_requests FOR INSERT WITH CHECK (status = 'new');
CREATE POLICY "Admin manage quote requests" ON quote_requests FOR ALL USING (is_active_admin());

CREATE POLICY "Public submit quote items" ON quote_request_items FOR INSERT WITH CHECK (TRUE);
CREATE POLICY "Admin manage quote items" ON quote_request_items FOR ALL USING (is_active_admin());

CREATE POLICY "Public read homepage sections" ON homepage_sections FOR SELECT USING (TRUE);
CREATE POLICY "Admin manage homepage sections" ON homepage_sections FOR ALL USING (is_active_admin());

CREATE POLICY "Public read website content" ON website_content FOR SELECT USING (TRUE);
CREATE POLICY "Admin manage website content" ON website_content FOR ALL USING (is_active_admin());

CREATE POLICY "Public read company settings" ON company_settings FOR SELECT USING (TRUE);
CREATE POLICY "Admin manage company settings" ON company_settings FOR ALL USING (is_active_admin());

CREATE POLICY "Public read seo settings" ON seo_settings FOR SELECT USING (TRUE);
CREATE POLICY "Admin manage seo settings" ON seo_settings FOR ALL USING (is_active_admin());

CREATE POLICY "Admin read/manage profiles" ON profiles FOR ALL USING (is_active_admin());
