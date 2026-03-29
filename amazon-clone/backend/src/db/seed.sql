-- Default User
INSERT INTO users (id, name, email) VALUES 
('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11', 'Default User', 'user@amazon.com');

-- Categories
INSERT INTO categories (name) VALUES 
('Electronics'),
('Books'),
('Clothing'),
('Home & Kitchen'),
('Sports');

-- Products
INSERT INTO products (name, description, price, stock, category_id, images, rating, review_count) VALUES 
(
  'Apple iPhone 15',
  'Latest Apple iPhone with A16 Bionic chip, 48MP camera, and Dynamic Island feature.',
  79999.00, 50, 1,
  ARRAY['https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=500'],
  4.5, 2341
),
(
  'Samsung 4K Smart TV 55"',
  'Crystal clear 4K display with Smart TV features and built-in streaming apps.',
  54999.00, 30, 1,
  ARRAY['https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=500'],
  4.3, 1876
),
(
  'Sony WH-1000XM5 Headphones',
  'Industry leading noise canceling headphones with 30hr battery life.',
  29999.00, 100, 1,
  ARRAY['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500'],
  4.7, 3210
),
(
  'The Alchemist',
  'A novel by Paulo Coelho about following your dreams.',
  299.00, 200, 2,
  ARRAY['https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=500'],
  4.8, 5432
),
(
  'Atomic Habits',
  'An Easy & Proven Way to Build Good Habits & Break Bad Ones by James Clear.',
  399.00, 150, 2,
  ARRAY['https://images.unsplash.com/photo-1512820790803-83ca734da794?w=500'],
  4.9, 8765
),
(
  'Nike Running Shoes',
  'Lightweight and comfortable running shoes for all terrains.',
  4999.00, 75, 3,
  ARRAY['https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500'],
  4.4, 1234
),
(
  'Levi''s 501 Jeans',
  'Classic straight fit jeans in premium denim.',
  2999.00, 120, 3,
  ARRAY['https://images.unsplash.com/photo-1542272604-787c3835535d?w=500'],
  4.2, 987
),
(
  'Instant Pot Duo 7-in-1',
  'Electric pressure cooker, slow cooker, rice cooker, steamer and more.',
  8999.00, 60, 4,
  ARRAY['https://images.unsplash.com/photo-1585515320310-259814833e62?w=500'],
  4.6, 4321
),
(
  'Yoga Mat Premium',
  'Non-slip premium yoga mat with carrying strap.',
  1299.00, 200, 5,
  ARRAY['https://images.unsplash.com/photo-1601925228240-f9c5e8765f41?w=500'],
  4.3, 765
),
(
  'Cricket Bat SG',
  'Professional grade cricket bat made from English willow.',
  3499.00, 45, 5,
  ARRAY['https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=500'],
  4.5, 543
);