# Entity Relationship Diagram (ERD)

The relational schema is visualized in the Mermaid diagram below, detailing primary keys, foreign keys, and cardinalities.

```mermaid
erDiagram
    users ||--o{ addresses : "has"
    users ||--o| carts : "owns"
    users ||--o{ orders : "places"
    users ||--o{ reviews : "submits"
    users ||--o{ wishlists : "saves"
    users ||--o{ audit_logs : "creates"

    addresses ||--o{ orders : "shipping/billing"

    categories ||--|{ categories : "sub-class"
    categories ||--o{ products : "contains"

    products ||--|{ product_variants : "has"
    products ||--o{ product_images : "contains"
    products ||--o{ reviews : "receives"
    products ||--o{ wishlists : "saved_in"

    product_variants ||--o| inventories : "stocks"
    product_variants ||--o{ product_images : "assigned_to"
    product_variants ||--o{ cart_items : "added_in"
    product_variants ||--o{ order_items : "purchased_in"

    carts ||--o{ cart_items : "contains"
    products ||--o{ cart_items : "item_details"

    orders ||--|{ order_items : "composed_of"
    orders ||--o| payments : "settled_by"
    orders ||--o| shippings : "dispatched_via"
    products ||--o{ order_items : "item_details"
```

## Description of Relations

1. **User Associations**:
   * One user has many addresses (shipping & billing definitions).
   * One user owns one shopping cart, but can place many orders over time.
   * One user submits many product reviews and saves items in their personal wishlist.

2. **Catalog Nesting**:
   * A category can references a parent category to form hierarchies.
   * A product belongs to a category. It contains multiple variants (options) and images.
   * A variant maps to exactly one inventory record representing active stocks.

3. **Transaction Flow**:
   * Order records are generated from active carts. They are composed of order items (mapping to a product and a selected variant).
   * An order triggers a single shipment record and one or more payment attempts (capturing transaction hashes).
