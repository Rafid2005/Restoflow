-- Rubie Corp ERP Database Schema
-- Database: PostgreSQL

CREATE TABLE "business_profile" (
  "id" SERIAL PRIMARY KEY,
  "name" VARCHAR(255) NOT NULL,
  "address" TEXT,
  "phone" VARCHAR(50),
  "vat_percentage" DECIMAL(5,2) DEFAULT 5.00,
  "opening_balance" DECIMAL(15,2) DEFAULT 0
);

CREATE TABLE "users" (
  "id" SERIAL PRIMARY KEY,
  "username" VARCHAR(50) UNIQUE NOT NULL,
  "password_hash" VARCHAR(255) NOT NULL,
  "role" VARCHAR(20) DEFAULT 'admin',
  "created_at" TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE "inventory" (
  "id" SERIAL PRIMARY KEY,
  "name" VARCHAR(100) NOT NULL,
  "unit" VARCHAR(20) NOT NULL, -- kg, pcs, liter
  "stock" DECIMAL(10,3) DEFAULT 0,
  "min_stock" DECIMAL(10,3) DEFAULT 5,
  "avg_cost" DECIMAL(10,2) DEFAULT 0
);

CREATE TABLE "menu_categories" (
  "id" SERIAL PRIMARY KEY,
  "name" VARCHAR(50) NOT NULL
);

CREATE TABLE "menu_items" (
  "id" SERIAL PRIMARY KEY,
  "category_id" INTEGER REFERENCES "menu_categories"("id"),
  "name" VARCHAR(100) NOT NULL,
  "price" DECIMAL(10,2) NOT NULL,
  "is_available" BOOLEAN DEFAULT TRUE
);

CREATE TABLE "recipes" (
  "id" SERIAL PRIMARY KEY,
  "menu_item_id" INTEGER REFERENCES "menu_items"("id"),
  "inventory_id" INTEGER REFERENCES "inventory"("id"),
  "quantity_required" DECIMAL(10,3) NOT NULL
);

CREATE TABLE "employees" (
  "id" SERIAL PRIMARY KEY,
  "name" VARCHAR(100) NOT NULL,
  "phone" VARCHAR(20),
  "position" VARCHAR(50),
  "salary" DECIMAL(10,2),
  "join_date" DATE
);

CREATE TABLE "orders" (
  "id" VARCHAR(20) PRIMARY KEY, -- Custom ID like ORD-2023-001
  "created_at" TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  "waiter_name" VARCHAR(50),
  "table_number" VARCHAR(20),
  "subtotal" DECIMAL(10,2),
  "vat" DECIMAL(10,2),
  "discount" DECIMAL(10,2) DEFAULT 0,
  "grand_total" DECIMAL(10,2),
  "payment_method" VARCHAR(20), -- Cash, Card, bKash, etc.
  "status" VARCHAR(20) DEFAULT 'completed'
);

CREATE TABLE "order_items" (
  "id" SERIAL PRIMARY KEY,
  "order_id" VARCHAR(20) REFERENCES "orders"("id"),
  "menu_item_id" INTEGER REFERENCES "menu_items"("id"),
  "quantity" INTEGER NOT NULL,
  "price_at_time" DECIMAL(10,2) NOT NULL
);

CREATE TABLE "expenses" (
  "id" SERIAL PRIMARY KEY,
  "date" TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  "category" VARCHAR(50),
  "amount" DECIMAL(10,2) NOT NULL,
  "notes" TEXT,
  "payment_method" VARCHAR(20)
);

CREATE TABLE "cash_ledger" (
  "id" SERIAL PRIMARY KEY,
  "date" TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  "description" TEXT,
  "amount" DECIMAL(15,2), -- Positive = Income, Negative = Expense
  "type" VARCHAR(10) CHECK ("type" IN ('CASH', 'MFS', 'BANK')),
  "reference_id" VARCHAR(50) -- Links to Order ID or Expense ID
);

-- Indexing for performance
CREATE INDEX idx_orders_date ON orders(created_at);
CREATE INDEX idx_ledger_date ON cash_ledger(date);
