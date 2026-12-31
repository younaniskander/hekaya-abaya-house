CREATE TABLE public.storefront_cart_sessions (
  session_hash text PRIMARY KEY,
  csrf_token text NOT NULL,
  shopify_cart_id text,
  expires_at timestamptz NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
REVOKE ALL ON TABLE public.storefront_cart_sessions FROM anon, authenticated;
GRANT ALL ON TABLE public.storefront_cart_sessions TO service_role;
ALTER TABLE public.storefront_cart_sessions ENABLE ROW LEVEL SECURITY;

CREATE TABLE public.storefront_orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_number text NOT NULL UNIQUE,
  request_id uuid NOT NULL UNIQUE,
  cart_session_hash text NOT NULL,
  customer_name text NOT NULL,
  phone text NOT NULL,
  governorate_code text NOT NULL,
  governorate_name text NOT NULL,
  address text NOT NULL,
  payment_method text NOT NULL CHECK (payment_method IN ('cod', 'deposit')),
  subtotal_cents integer NOT NULL CHECK (subtotal_cents >= 0),
  shipping_fee_cents integer CHECK (shipping_fee_cents IS NULL OR shipping_fee_cents >= 0),
  total_cents integer CHECK (total_cents IS NULL OR total_cents >= 0),
  status text NOT NULL DEFAULT 'awaiting_shipping_quote',
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX storefront_orders_session_created_idx ON public.storefront_orders (cart_session_hash, created_at DESC);
CREATE INDEX storefront_orders_status_created_idx ON public.storefront_orders (status, created_at DESC);
REVOKE ALL ON TABLE public.storefront_orders FROM anon, authenticated;
GRANT ALL ON TABLE public.storefront_orders TO service_role;
ALTER TABLE public.storefront_orders ENABLE ROW LEVEL SECURITY;

CREATE TABLE public.storefront_order_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id uuid NOT NULL REFERENCES public.storefront_orders(id) ON DELETE CASCADE,
  shopify_variant_id text NOT NULL,
  product_handle text NOT NULL,
  product_title text NOT NULL,
  variant_title text NOT NULL,
  size text NOT NULL,
  height_cm smallint NOT NULL CHECK (height_cm BETWEEN 120 AND 220),
  weight_kg numeric(5,2) NOT NULL CHECK (weight_kg BETWEEN 30 AND 250),
  quantity integer NOT NULL CHECK (quantity BETWEEN 1 AND 20),
  unit_price_cents integer NOT NULL CHECK (unit_price_cents >= 0),
  line_total_cents integer NOT NULL CHECK (line_total_cents >= 0),
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX storefront_order_items_order_id_idx ON public.storefront_order_items (order_id);
REVOKE ALL ON TABLE public.storefront_order_items FROM anon, authenticated;
GRANT ALL ON TABLE public.storefront_order_items TO service_role;
ALTER TABLE public.storefront_order_items ENABLE ROW LEVEL SECURITY;

CREATE TABLE public.storefront_shipping_rates (
  governorate_code text PRIMARY KEY,
  governorate_name text NOT NULL,
  fee_cents integer CHECK (fee_cents IS NULL OR fee_cents >= 0),
  delivery_min_days smallint CHECK (delivery_min_days IS NULL OR delivery_min_days >= 0),
  delivery_max_days smallint CHECK (delivery_max_days IS NULL OR delivery_max_days >= 0),
  active boolean NOT NULL DEFAULT true,
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON TABLE public.storefront_shipping_rates TO anon, authenticated;
GRANT ALL ON TABLE public.storefront_shipping_rates TO service_role;
ALTER TABLE public.storefront_shipping_rates ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can read active governorate shipping rates"
  ON public.storefront_shipping_rates
  FOR SELECT
  TO anon, authenticated
  USING (active);

INSERT INTO public.storefront_shipping_rates (governorate_code, governorate_name) VALUES
  ('cairo', 'القاهرة'),
  ('giza', 'الجيزة'),
  ('alexandria', 'الإسكندرية'),
  ('qalyubia', 'القليوبية'),
  ('sharqia', 'الشرقية'),
  ('dakahlia', 'الدقهلية'),
  ('gharbia', 'الغربية'),
  ('monufia', 'المنوفية'),
  ('beheira', 'البحيرة'),
  ('kafr-el-sheikh', 'كفر الشيخ'),
  ('damietta', 'دمياط'),
  ('port-said', 'بورسعيد'),
  ('ismailia', 'الإسماعيلية'),
  ('suez', 'السويس'),
  ('north-sinai', 'شمال سيناء'),
  ('south-sinai', 'جنوب سيناء'),
  ('beni-suef', 'بني سويف'),
  ('fayoum', 'الفيوم'),
  ('minya', 'المنيا'),
  ('assiut', 'أسيوط'),
  ('sohag', 'سوهاج'),
  ('qena', 'قنا'),
  ('luxor', 'الأقصر'),
  ('aswan', 'أسوان'),
  ('red-sea', 'البحر الأحمر'),
  ('new-valley', 'الوادي الجديد'),
  ('matrouh', 'مطروح');