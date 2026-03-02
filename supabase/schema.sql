-- =========================================================
-- PERFUMES MIKY — Supabase Schema
-- Ejecutar en el SQL Editor de tu proyecto Supabase
-- =========================================================

-- 1. EXTENSIONES
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- -------------------------------------------------------
-- 2. TABLA: profiles (vinculada a auth.users)
-- -------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.profiles (
  id          UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name   TEXT,
  role        TEXT NOT NULL DEFAULT 'user'
                CHECK (role IN ('admin', 'supervisor', 'user')),
  phone       TEXT,
  created_at  TIMESTAMPTZ DEFAULT NOW()
);

-- Auto-crear profile al registrar usuario
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER LANGUAGE plpgsql SECURITY DEFINER AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name, role)
  VALUES (NEW.id, NEW.raw_user_meta_data->>'full_name', 'user');
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- -------------------------------------------------------
-- 3. TABLA: products
-- -------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.products (
  id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  brand         TEXT NOT NULL,
  name          TEXT NOT NULL,
  description   TEXT,
  category      TEXT NOT NULL
                  CHECK (category IN ('Diseñador', 'Autor', 'Árabe', 'Oriental')),
  gender        TEXT DEFAULT 'Unisex'
                  CHECK (gender IN ('Masculino', 'Femenino', 'Unisex')),
  stock         BOOLEAN NOT NULL DEFAULT TRUE,
  stock_qty     INT NOT NULL DEFAULT 0,
  main_accords  TEXT[] DEFAULT '{}',
  image_url     TEXT,
  -- Precios en Soles (S/) para cada presentación
  prices        JSONB NOT NULL DEFAULT '{
    "3ml":  {"price": 0, "available": false},
    "5ml":  {"price": 0, "available": false},
    "10ml": {"price": 0, "available": false}
  }'::jsonb,
  featured      BOOLEAN DEFAULT FALSE,
  created_at    TIMESTAMPTZ DEFAULT NOW(),
  updated_at    TIMESTAMPTZ DEFAULT NOW()
);

-- Trigger para actualizar updated_at automáticamente
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER LANGUAGE plpgsql AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$;

CREATE TRIGGER products_updated_at
  BEFORE UPDATE ON public.products
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- Sincronizar stock (bool) con stock_qty
CREATE OR REPLACE FUNCTION public.sync_stock_flag()
RETURNS TRIGGER LANGUAGE plpgsql AS $$
BEGIN
  NEW.stock = (NEW.stock_qty > 0);
  RETURN NEW;
END;
$$;

CREATE TRIGGER products_sync_stock
  BEFORE INSERT OR UPDATE ON public.products
  FOR EACH ROW EXECUTE FUNCTION public.sync_stock_flag();

-- -------------------------------------------------------
-- 4. TABLA: orders
-- -------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.orders (
  id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id       UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  customer_name TEXT,
  customer_phone TEXT,
  items         JSONB NOT NULL DEFAULT '[]'::jsonb,
  subtotal      NUMERIC(10,2) NOT NULL DEFAULT 0,
  total         NUMERIC(10,2) NOT NULL DEFAULT 0,
  status        TEXT NOT NULL DEFAULT 'pending'
                  CHECK (status IN ('pending', 'confirmed', 'delivered', 'cancelled')),
  channel       TEXT DEFAULT 'whatsapp'
                  CHECK (channel IN ('whatsapp', 'telegram', 'web')),
  notes         TEXT,
  created_at    TIMESTAMPTZ DEFAULT NOW(),
  updated_at    TIMESTAMPTZ DEFAULT NOW()
);

CREATE TRIGGER orders_updated_at
  BEFORE UPDATE ON public.orders
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- -------------------------------------------------------
-- 5. FUNCIÓN helper — obtiene el rol del usuario actual
--    SECURITY DEFINER bypass RLS para evitar recursión infinita
-- -------------------------------------------------------
CREATE OR REPLACE FUNCTION public.get_my_role()
RETURNS TEXT
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT role FROM public.profiles WHERE id = auth.uid();
$$;

-- -------------------------------------------------------
-- 6. ROW LEVEL SECURITY (RLS)
-- -------------------------------------------------------
ALTER TABLE public.profiles  ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products  ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.orders    ENABLE ROW LEVEL SECURITY;

-- PROFILES
CREATE POLICY "Usuarios ven su propio profile"
  ON public.profiles FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "Admins ven todos los profiles"
  ON public.profiles FOR SELECT
  USING (public.get_my_role() = 'admin');

CREATE POLICY "Usuarios actualizan su propio profile"
  ON public.profiles FOR UPDATE
  USING (auth.uid() = id);

-- PRODUCTS — lectura pública (anon) solo productos en stock
CREATE POLICY "Clientes ven productos en stock"
  ON public.products FOR SELECT
  USING (stock = TRUE);

CREATE POLICY "Admins/Supervisores ven todos los productos"
  ON public.products FOR SELECT
  USING (public.get_my_role() IN ('admin', 'supervisor'));

CREATE POLICY "Solo admins insertan productos"
  ON public.products FOR INSERT
  WITH CHECK (public.get_my_role() = 'admin');

CREATE POLICY "Admins actualizan productos"
  ON public.products FOR UPDATE
  USING (public.get_my_role() = 'admin');

CREATE POLICY "Supervisores actualizan stock"
  ON public.products FOR UPDATE
  USING (public.get_my_role() IN ('admin', 'supervisor'));

CREATE POLICY "Solo admins eliminan productos"
  ON public.products FOR DELETE
  USING (public.get_my_role() = 'admin');

-- ORDERS
CREATE POLICY "Usuarios ven sus pedidos"
  ON public.orders FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Admins/Supervisores ven todos los pedidos"
  ON public.orders FOR SELECT
  USING (public.get_my_role() IN ('admin', 'supervisor'));

CREATE POLICY "Insertar pedidos autenticados o públicos"
  ON public.orders FOR INSERT
  WITH CHECK (TRUE);

CREATE POLICY "Admins/Supervisores actualizan pedidos"
  ON public.orders FOR UPDATE
  USING (public.get_my_role() IN ('admin', 'supervisor'));

-- -------------------------------------------------------
-- 7. REALTIME — habilitar para productos y pedidos
-- -------------------------------------------------------
ALTER PUBLICATION supabase_realtime ADD TABLE public.products;
ALTER PUBLICATION supabase_realtime ADD TABLE public.orders;

-- -------------------------------------------------------
-- 8. DATOS SEED — Catálogo inicial de Perfumes Miky
-- -------------------------------------------------------
INSERT INTO public.products (brand, name, category, gender, stock_qty, main_accords, image_url, prices, featured)
VALUES
  ('Louis Vuitton', 'Ombre Nomade', 'Diseñador', 'Unisex', 10,
   ARRAY['Ámbar','Oud','Cálido especiado','Rosas','Ahumado','Amaderado','Cuero','Balsámico'],
   '/images/products/ombre-nomade.jpg',
   '{"3ml":{"price":35,"available":true},"5ml":{"price":55,"available":true},"10ml":{"price":95,"available":true}}'::jsonb,
   TRUE),

  ('Louis Vuitton', 'Nouveau Monde', 'Diseñador', 'Masculino', 10,
   ARRAY['Cedro','Pimienta','Amaderado','Ambar'],
   NULL,
   '{"3ml":{"price":35,"available":true},"5ml":{"price":55,"available":true},"10ml":{"price":95,"available":true}}'::jsonb,
   FALSE),

  ('Louis Vuitton', 'Contre Moi', 'Diseñador', 'Femenino', 10,
   ARRAY['Vainilla','Floral','Suave','Cremoso'],
   NULL,
   '{"3ml":{"price":35,"available":true},"5ml":{"price":55,"available":true},"10ml":{"price":95,"available":true}}'::jsonb,
   FALSE),

  ('Dior', 'Sauvage', 'Diseñador', 'Masculino', 15,
   ARRAY['Fresco especiado','Ámbar','Cítrico','Aromático','Almizclado','Amaderado','Lavanda','Herbal'],
   '/images/products/sauvage.jpg',
   '{"3ml":{"price":25,"available":true},"5ml":{"price":40,"available":true},"10ml":{"price":70,"available":true}}'::jsonb,
   TRUE),

  ('Versace', 'Eros Flame', 'Diseñador', 'Masculino', 12,
   ARRAY['Cítrico','Fresco especiado','Avainillado','Aromático','Amaderado','Cálido especiado','Dulce'],
   '/images/products/eros-flame.jpg',
   '{"3ml":{"price":25,"available":true},"5ml":{"price":40,"available":true},"10ml":{"price":68,"available":true}}'::jsonb,
   TRUE),

  ('Dior', 'Ambre Nuit', 'Diseñador', 'Unisex', 10,
   ARRAY['Ambar','Rosa','Oud','Amaderado'],
   NULL,
   '{"3ml":{"price":30,"available":true},"5ml":{"price":45,"available":true},"10ml":{"price":80,"available":true}}'::jsonb,
   FALSE),

  ('Chanel', 'Bleu de Chanel EDP', 'Diseñador', 'Masculino', 15,
   ARRAY['Fresco','Amaderado','Cítrico','Incienso'],
   NULL,
   '{"3ml":{"price":25,"available":true},"5ml":{"price":38,"available":true},"10ml":{"price":65,"available":true}}'::jsonb,
   TRUE),

  ('Xerjoff', 'Naxos', 'Autor', 'Unisex', 8,
   ARRAY['Miel','Tabaco','Lavanda','Amaderado','Vainilla'],
   NULL,
   '{"3ml":{"price":40,"available":true},"5ml":{"price":65,"available":true},"10ml":{"price":110,"available":true}}'::jsonb,
   TRUE),

  ('Xerjoff', 'Erba Pura', 'Autor', 'Unisex', 8,
   ARRAY['Frutal','Almizcle','Ambar','Dulce'],
   NULL,
   '{"3ml":{"price":38,"available":true},"5ml":{"price":60,"available":true},"10ml":{"price":105,"available":true}}'::jsonb,
   FALSE),

  ('Maison Margiela', 'Replica — By the Fireplace', 'Autor', 'Unisex', 10,
   ARRAY['Madera','Vainilla','Castaña','Ahumado'],
   NULL,
   '{"3ml":{"price":30,"available":true},"5ml":{"price":48,"available":true},"10ml":{"price":82,"available":true}}'::jsonb,
   FALSE),

  ('Tom Ford', 'Black Orchid', 'Diseñador', 'Unisex', 10,
   ARRAY['Floral','Oscuro','Trufa','Amaderado'],
   NULL,
   '{"3ml":{"price":28,"available":true},"5ml":{"price":45,"available":true},"10ml":{"price":78,"available":true}}'::jsonb,
   FALSE),

  ('Tom Ford', 'Oud Wood', 'Diseñador', 'Unisex', 10,
   ARRAY['Oud','Sándalo','Especiado','Amaderado'],
   NULL,
   '{"3ml":{"price":30,"available":true},"5ml":{"price":48,"available":true},"10ml":{"price":85,"available":true}}'::jsonb,
   TRUE),

  ('Memo Paris', 'Irish Leather', 'Autor', 'Unisex', 6,
   ARRAY['Cuero','Floral','Ahumado','Amaderado'],
   NULL,
   '{"3ml":{"price":38,"available":true},"5ml":{"price":62,"available":true},"10ml":{"price":108,"available":true}}'::jsonb,
   FALSE),

  ('Arabic Perfumes', 'Oud Al Layl', 'Árabe', 'Unisex', 12,
   ARRAY['Oud','Rosa','Ambar','Especiado','Oriental'],
   NULL,
   '{"3ml":{"price":20,"available":true},"5ml":{"price":32,"available":true},"10ml":{"price":55,"available":true}}'::jsonb,
   FALSE),

  ('Lattafa', 'Khamrah', 'Árabe', 'Unisex', 12,
   ARRAY['Dulce','Oud','Vainilla','Ambar'],
   NULL,
   '{"3ml":{"price":18,"available":true},"5ml":{"price":28,"available":true},"10ml":{"price":48,"available":true}}'::jsonb,
   FALSE),

  ('Initio', 'Oud for Greatness', 'Autor', 'Unisex', 6,
   ARRAY['Oud','Amaderado','Especiado','Intenso'],
   NULL,
   '{"3ml":{"price":42,"available":true},"5ml":{"price":68,"available":true},"10ml":{"price":115,"available":true}}'::jsonb,
   TRUE);
