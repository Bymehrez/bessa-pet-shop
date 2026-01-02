import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

export const list = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query("products").collect();
  },
});

export const listFeatured = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db
      .query("products")
      .withIndex("by_featured", (q) => q.eq("featured", true))
      .collect();
  },
});

export const listByCategory = query({
  args: { category: v.string() },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("products")
      .withIndex("by_category", (q) => q.eq("category", args.category))
      .collect();
  },
});

export const create = mutation({
  args: {
    name: v.string(),
    category: v.string(),
    description: v.string(),
    price: v.number(),
    imageUrl: v.optional(v.string()),
    inStock: v.boolean(),
    featured: v.boolean(),
  },
  handler: async (ctx, args) => {
    return await ctx.db.insert("products", args);
  },
});

export const addWhiskas = mutation({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.insert("products", {
      name: "Whiskas Chicken Dry Cat Food for Adult Cats 1+ Years 480 g",
      category: "food",
      description: "Complete and balanced nutrition for adult cats",
      price: 16,
      imageUrl: "https://polished-pony-114.convex.cloud/api/storage/dbe51a9b-1878-41a7-a4d7-0908a23754ee",
      inStock: true,
      featured: true,
    });
  },
});

export const seed = mutation({
  args: {},
  handler: async (ctx) => {
    const products = [
      {
        name: "Premium Dog Food",
        category: "food",
        description: "High-quality nutrition for your beloved companion",
        price: 180,
        imageUrl: "https://polished-pony-114.convex.cloud/api/storage/cf4f514b-cb73-4006-8a46-aadbd6227f8d",
        inStock: true,
        featured: true,
      },
      {
        name: "Interactive Toy Set",
        category: "toys",
        description: "Engaging toys to keep your pet active and happy",
        price: 95,
        inStock: true,
        featured: true,
      },
      {
        name: "Luxury Pet Bed",
        category: "accessories",
        description: "Comfortable and stylish resting place",
        price: 320,
        inStock: true,
        featured: false,
      },
      {
        name: "Health Supplements",
        category: "health",
        description: "Essential vitamins for optimal pet health",
        price: 150,
        inStock: true,
        featured: true,
      },
      {
        name: "Whiskas Chicken Dry Cat Food for Adult Cats 1+ Years 480 g",
        category: "food",
        description: "Complete and balanced nutrition for adult cats",
        price: 16,
        imageUrl: "https://polished-pony-114.convex.cloud/api/storage/dbe51a9b-1878-41a7-a4d7-0908a23754ee",
        inStock: true,
        featured: true,
      },
    ];

    for (const product of products) {
      await ctx.db.insert("products", product);
    }
  },
});
