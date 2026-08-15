# Database Documentation

The platform uses a relational database schema optimized for transactions, variant tracking, and structural audit logs.

## Table Catalogs

### 1. `users`
Tracks customer profile accounts and staff access credentials.
* **Columns**:
  * `id` (`SERIAL`, PK)
  * `name` (`VARCHAR(255)`, Not Null)
  * `email` (`VARCHAR(255)`, Unique, Not Null)
  * `password` (`VARCHAR(255)`, Hashed, Not Null)
  * `role` (`VARCHAR(50)`, Default: `customer`)
  * `phone` (`VARCHAR(50)`, Nullable)
  * `is_active` (`BOOLEAN`, Default: `true`)
  * `created_at`/`updated_at` (`TIMESTAMP`)

### 2. `addresses`
Stores user billing and delivery shipping details.
* **Columns**:
  * `id` (`SERIAL`, PK)
  * `user_id` (`INTEGER`, FK referencing `users.id` ON DELETE CASCADE)
  * `address_line1`/`address_line2` (`VARCHAR`)
  * `city`/`state`/`postal_code`/`country` (`VARCHAR`)
  * `address_type` (`VARCHAR`, `shipping` or `billing`)
  * `is_default` (`BOOLEAN`)

### 3. `products`
Main catalog product listings items metadata.
* **Columns**:
  * `id` (`SERIAL`, PK)
  * `category_id` (`INTEGER`, FK referencing `categories.id` ON DELETE SET NULL)
  * `name` (`VARCHAR(255)`, Not Null)
  * `description` (`TEXT`)
  * `price` (`DECIMAL(10, 2)`, Not Null)
  * `sku` (`VARCHAR(100)`, Unique, Not Null)
  * `status` (`VARCHAR(50)`, `active`, `draft` or `archived`)

### 4. `product_variants`
Manages product specifications (sizes, colors, and specific prices).
* **Columns**:
  * `id` (`SERIAL`, PK)
  * `product_id` (`INTEGER`, FK referencing `products.id` ON DELETE CASCADE)
  * `name` (`VARCHAR(255)`) - e.g. "Space Gray / 256GB"
  * `sku` (`VARCHAR(100)`, Unique, Not Null)
  * `price` (`DECIMAL(10, 2)`, Not Null)

### 5. `inventories`
Connects directly to variants to manage real-time quantities.
* **Columns**:
  * `id` (`SERIAL`, PK)
  * `variant_id` (`INTEGER`, Unique, FK referencing `product_variants.id` ON DELETE CASCADE)
  * `quantity` (`INTEGER`, Not Null)
  * `reorder_level` (`INTEGER`, Default: `10`)

### 6. `orders`
Logs placed cart purchases checkout totals and statuses.
* **Columns**:
  * `id` (`SERIAL`, PK)
  * `user_id` (`INTEGER`, FK referencing `users.id`)
  * `status` (`VARCHAR`, `pending`, `processing`, `shipped`, `delivered`, `cancelled`)
  * `total_amount` (`DECIMAL(10, 2)`)
  * `shipping_address_id`/`billing_address_id` (`INTEGER`, FK referencing `addresses.id`)
  * `payment_status` (`VARCHAR`, `unpaid`, `paid`, `refunded`, `failed`)

---

## Schema Optimization & Indices

The following high-performance indices are configured to speed up analytical searches:
* `idx_products_category` on `products(category_id)`
* `idx_product_variants_product` on `product_variants(product_id)`
* `idx_orders_user` on `orders(user_id)`
* `idx_order_items_order` on `order_items(order_id)`
* `idx_cart_items_cart` on `cart_items(cart_id)`
* `idx_wishlist_user` on `wishlists(user_id)`
