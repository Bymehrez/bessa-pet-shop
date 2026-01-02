import { defineSchema, defineTable } from "convex/server";
import { authTables } from "@convex-dev/auth/server";
import { v } from "convex/values";

const applicationTables = {
  pets: defineTable({
    userId: v.id("users"),
    name: v.string(),
    type: v.string(), // "dog", "cat", "bird", etc.
    breed: v.optional(v.string()),
    age: v.optional(v.number()),
    weight: v.optional(v.number()),
    imageUrl: v.optional(v.string()),
    medicalNotes: v.optional(v.string()),
  }).index("by_user", ["userId"]),

  products: defineTable({
    name: v.string(),
    category: v.string(), // "food", "toys", "accessories", "health"
    description: v.string(),
    price: v.number(),
    imageUrl: v.optional(v.string()),
    inStock: v.boolean(),
    featured: v.boolean(),
  })
    .index("by_category", ["category"])
    .index("by_featured", ["featured"]),

  cart: defineTable({
    userId: v.id("users"),
    productId: v.id("products"),
    quantity: v.number(),
  })
    .index("by_user", ["userId"])
    .index("by_user_and_product", ["userId", "productId"]),

  orders: defineTable({
    userId: v.id("users"),
    items: v.array(
      v.object({
        productId: v.id("products"),
        productName: v.string(),
        quantity: v.number(),
        price: v.number(),
      })
    ),
    total: v.number(),
    status: v.string(), // "pending", "processing", "shipped", "delivered"
    shippingAddress: v.string(),
    phoneNumber: v.string(),
    paymentMethod: v.string(), // "cod", "card", "online"
    paymentStatus: v.string(), // "pending", "paid", "failed"
  }).index("by_user", ["userId"]),
};

export default defineSchema({
  ...authTables,
  ...applicationTables,
});
