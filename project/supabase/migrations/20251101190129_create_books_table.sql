/*
  # Create Bookshop Database Schema

  1. New Tables
    - `books`
      - `id` (uuid, primary key) - Unique identifier for each book
      - `title` (text) - Book title
      - `author` (text) - Book author name
      - `description` (text) - Book description/synopsis
      - `price` (numeric) - Book price in USD
      - `cover_image` (text) - URL to book cover image
      - `category` (text) - Book category/genre
      - `rating` (numeric) - Average rating (1-5)
      - `stock` (integer) - Number of copies in stock
      - `isbn` (text) - ISBN number
      - `featured` (boolean) - Whether book is featured on homepage
      - `created_at` (timestamptz) - Timestamp of creation
    
    - `orders`
      - `id` (uuid, primary key) - Unique identifier for each order
      - `customer_name` (text) - Customer name
      - `customer_email` (text) - Customer email
      - `total_amount` (numeric) - Total order amount
      - `status` (text) - Order status (pending, completed, cancelled)
      - `created_at` (timestamptz) - Timestamp of order creation
    
    - `order_items`
      - `id` (uuid, primary key) - Unique identifier for each order item
      - `order_id` (uuid) - Foreign key to orders table
      - `book_id` (uuid) - Foreign key to books table
      - `quantity` (integer) - Number of books ordered
      - `price` (numeric) - Price at time of purchase
      - `created_at` (timestamptz) - Timestamp of creation

  2. Security
    - Enable RLS on all tables
    - Add policies for public read access to books
    - Add policies for creating orders (public)
    - Add policies for reading orders and order items
*/

CREATE TABLE IF NOT EXISTS books (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  author text NOT NULL,
  description text NOT NULL,
  price numeric(10, 2) NOT NULL,
  cover_image text NOT NULL,
  category text NOT NULL,
  rating numeric(2, 1) DEFAULT 0,
  stock integer DEFAULT 0,
  isbn text,
  featured boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_name text NOT NULL,
  customer_email text NOT NULL,
  total_amount numeric(10, 2) NOT NULL,
  status text DEFAULT 'pending',
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS order_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id uuid REFERENCES orders(id) ON DELETE CASCADE,
  book_id uuid REFERENCES books(id) ON DELETE CASCADE,
  quantity integer NOT NULL,
  price numeric(10, 2) NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE books ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view books"
  ON books FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Anyone can create orders"
  ON orders FOR INSERT
  TO public
  WITH CHECK (true);

CREATE POLICY "Anyone can view their orders"
  ON orders FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Anyone can create order items"
  ON order_items FOR INSERT
  TO public
  WITH CHECK (true);

CREATE POLICY "Anyone can view order items"
  ON order_items FOR SELECT
  TO public
  USING (true);