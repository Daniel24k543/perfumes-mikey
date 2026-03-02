-- =========================================================
-- PARCHE: Actualizar/Agregar 3 productos con imágenes
-- Ejecutar en: Supabase → SQL Editor → New query → Run
-- =========================================================

-- 1. Louis Vuitton — Ombre Nomade (actualizar si ya existe)
INSERT INTO public.products (brand, name, category, gender, stock_qty, main_accords, image_url, prices, featured)
VALUES (
  'Louis Vuitton', 'Ombre Nomade', 'Diseñador', 'Unisex', 10,
  ARRAY['Ámbar','Oud','Cálido especiado','Rosas','Ahumado','Amaderado','Cuero','Balsámico'],
  '/images/products/ombre-nomade.jpg',
  '{"3ml":{"price":35,"available":true},"5ml":{"price":55,"available":true},"10ml":{"price":95,"available":true}}'::jsonb,
  TRUE
)
ON CONFLICT DO NOTHING;

-- Si ya existía, actualizar imagen y acordes
UPDATE public.products
SET
  image_url    = '/images/products/ombre-nomade.jpg',
  main_accords = ARRAY['Ámbar','Oud','Cálido especiado','Rosas','Ahumado','Amaderado','Cuero','Balsámico']
WHERE brand = 'Louis Vuitton' AND name = 'Ombre Nomade';

-- --------------------------------------------------------

-- 2. Versace — Eros Flame (agregar nuevo)
INSERT INTO public.products (brand, name, category, gender, stock_qty, main_accords, image_url, prices, featured)
VALUES (
  'Versace', 'Eros Flame', 'Diseñador', 'Masculino', 12,
  ARRAY['Cítrico','Fresco especiado','Avainillado','Aromático','Amaderado','Cálido especiado','Dulce'],
  '/images/products/eros-flame.jpg',
  '{"3ml":{"price":25,"available":true},"5ml":{"price":40,"available":true},"10ml":{"price":68,"available":true}}'::jsonb,
  TRUE
)
ON CONFLICT DO NOTHING;

-- --------------------------------------------------------

-- 3. Dior — Sauvage (actualizar si ya existe como "Sauvage EDP")
INSERT INTO public.products (brand, name, category, gender, stock_qty, main_accords, image_url, prices, featured)
VALUES (
  'Dior', 'Sauvage', 'Diseñador', 'Masculino', 15,
  ARRAY['Fresco especiado','Ámbar','Cítrico','Aromático','Almizclado','Amaderado','Lavanda','Herbal'],
  '/images/products/sauvage.jpg',
  '{"3ml":{"price":25,"available":true},"5ml":{"price":40,"available":true},"10ml":{"price":70,"available":true}}'::jsonb,
  TRUE
)
ON CONFLICT DO NOTHING;

UPDATE public.products
SET
  name         = 'Sauvage',
  image_url    = '/images/products/sauvage.jpg',
  main_accords = ARRAY['Fresco especiado','Ámbar','Cítrico','Aromático','Almizclado','Amaderado','Lavanda','Herbal']
WHERE brand = 'Dior' AND name IN ('Sauvage EDP', 'Sauvage');

-- --------------------------------------------------------
-- Verificar resultados
SELECT brand, name, image_url, main_accords, featured
FROM public.products
WHERE brand IN ('Louis Vuitton', 'Versace', 'Dior')
  AND name IN ('Ombre Nomade', 'Eros Flame', 'Sauvage')
ORDER BY brand;
