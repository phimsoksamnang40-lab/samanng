# REST API Documentation (v1)

Base URL: `/api/v1`

---

## 1. Authentication (`/api/v1/auth`)

| Method | Endpoint | Description | Auth Required |
|---|---|---|---|
| `POST` | `/register` | Register a new user | No |
| `POST` | `/login` | Authenticate user & issue JWT | No |
| `POST` | `/logout` | Invalidate user session | No |
| `POST` | `/refresh` | Refresh access token | Yes |
| `POST` | `/forgot-password` | Request password reset token | No |
| `POST` | `/reset-password` | Reset password with token | No |
| `GET` | `/me` | Get current authenticated user profile | Yes |

---

## 2. Users (`/api/v1/users`)

| Method | Endpoint | Description | Auth Required |
|---|---|---|---|
| `GET` | `/profile` | Get user profile details | Yes |
| `PUT` | `/profile` | Update user profile details | Yes |
| `GET` | `/addresses` | List all user addresses | Yes |
| `POST` | `/addresses` | Add a new address | Yes |
| `PUT` | `/addresses/:id` | Update address by ID | Yes |
| `DELETE` | `/addresses/:id` | Delete address by ID | Yes |

---

## 3. Categories (`/api/v1/categories`)

| Method | Endpoint | Description | Auth Required |
|---|---|---|---|
| `GET` | `/` | List all categories with hierarchy | No |
| `GET` | `/:slug` | Get single category by slug | No |
| `POST` | `/` | Create a new category | Admin |
| `PUT` | `/:id` | Update category by ID | Admin |
| `DELETE` | `/:id` | Delete category by ID | Admin |

---

## 4. Products (`/api/v1/products`)

| Method | Endpoint | Description | Auth Required |
|---|---|---|---|
| `GET` | `/` | List & filter products | No |
| `GET` | `/search` | Search products query (`?q=term`) | No |
| `GET` | `/:id` | Get single product details | No |
| `POST` | `/` | Create a new product | Admin |
| `PUT` | `/:id` | Update product by ID | Admin |
| `DELETE` | `/:id` | Delete product by ID | Admin |
| `POST` | `/:id/images` | Attach image to product | Admin |

---

## 5. Cart (`/api/v1/cart`)

| Method | Endpoint | Description | Auth Required |
|---|---|---|---|
| `GET` | `/` | Get current user's shopping cart | Yes |
| `POST` | `/items` | Add product variant to cart | Yes |
| `PUT` | `/items/:id` | Update cart item quantity | Yes |
| `DELETE` | `/items/:id` | Remove item from cart | Yes |
| `DELETE` | `/clear` | Clear all items from cart | Yes |

---

## 6. Orders (`/api/v1/orders`)

| Method | Endpoint | Description | Auth Required |
|---|---|---|---|
| `POST` | `/` | Create order from shopping cart | Yes |
| `GET` | `/` | List user orders | Yes |
| `GET` | `/:id` | Get single order details | Yes |
| `POST` | `/:id/cancel` | Cancel order & restore stock | Yes |

---

## 7. Payments (`/api/v1/payments`)

| Method | Endpoint | Description | Auth Required |
|---|---|---|---|
| `POST` | `/create` | Initialize payment intent | Yes |
| `POST` | `/verify` | Verify & capture payment token | Yes |
| `POST` | `/webhook` | Payment gateway webhook listener | No |

---

## 8. Shipments (`/api/v1/shipments`)

| Method | Endpoint | Description | Auth Required |
|---|---|---|---|
| `GET` | `/:orderId` | Get shipment details for order | Yes |
| `PUT` | `/:orderId/status` | Update shipping/tracking status | Admin |

---

## 9. Reviews (`/api/v1/reviews`)

| Method | Endpoint | Description | Auth Required |
|---|---|---|---|
| `GET` | `/product/:productId` | List reviews for a product | No |
| `POST` | `/` | Submit a product review | Yes |
| `PUT` | `/:id` | Update user's review | Yes |
| `DELETE` | `/:id` | Delete review | Yes / Admin |

---

## 10. Wishlist (`/api/v1/wishlist`)

| Method | Endpoint | Description | Auth Required |
|---|---|---|---|
| `GET` | `/` | List products in user wishlist | Yes |
| `POST` | `/:productId` | Add product to wishlist | Yes |
| `DELETE` | `/:productId` | Remove product from wishlist | Yes |

---

## 11. Coupons (`/api/v1/coupons`)

| Method | Endpoint | Description | Auth Required |
|---|---|---|---|
| `POST` | `/validate` | Validate coupon code & get discount | Yes |

---

## 12. Admin Management (`/api/v1/admin`)

*All routes require Admin authorization header.*

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/dashboard` | Aggregated dashboard stats & recent orders |
| `GET` | `/users` | Paginated users list |
| `PUT` | `/users/:id/status` | Toggle user active status or role |
| `GET` | `/products` | Catalog products with variants |
| `POST` | `/products` | Create product with variants |
| `PUT` | `/products/:id` | Update product details |
| `DELETE` | `/products/:id` | Delete product |
| `GET` | `/categories` | List categories hierarchy |
| `POST` | `/categories` | Create category |
| `PUT` | `/categories/:id` | Update category |
| `DELETE` | `/categories/:id` | Delete category |
| `GET` | `/inventory` | List variant inventory stocks |
| `PUT` | `/inventory/:id` | Update variant stock & reorder level |
| `GET` | `/orders` | Paginated orders list |
| `GET` | `/orders/:id` | Order details with customer & payments |
| `PUT` | `/orders/:id/status` | Update order fulfillment status |
| `GET` | `/payments` | Payment transaction records |
| `POST` | `/payments/:id/refund` | Refund payment transaction |
| `GET` | `/shipments` | Logistics and courier tracking |
| `PUT` | `/shipments/:orderId/status` | Update shipment details |
| `GET` | `/reviews` | Moderation reviews list |
| `DELETE` | `/reviews/:id` | Remove customer review |
| `GET` | `/coupons` | List promo coupons |
| `POST` | `/coupons` | Create coupon |
| `PUT` | `/coupons/:id` | Update coupon |
| `DELETE` | `/coupons/:id` | Delete coupon |
| `GET` | `/reports` | Sales revenue & analytics breakdown |
| `GET` | `/settings` | System and store configurations |
| `PUT` | `/settings` | Update store configuration |
| `GET` | `/audit-logs` | System security audit trail |
