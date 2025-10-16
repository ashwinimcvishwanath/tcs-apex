import { v } from "convex/values";
import { mutation, query } from "./_generated/server";
import { getCurrentUser } from "./users";

export const saveCodeSnippet = mutation({
  args: {
    title: v.string(),
    description: v.optional(v.string()),
    code: v.string(),
    language: v.string(),
    tags: v.array(v.string()),
  },
  handler: async (ctx, args) => {
    const user = await getCurrentUser(ctx);
    if (!user) {
      throw new Error("User must be authenticated");
    }

    return await ctx.db.insert("codeSnippets", {
      userId: user._id,
      title: args.title,
      description: args.description,
      code: args.code,
      language: args.language,
      tags: args.tags,
      isFavorite: false,
    });
  },
});

export const getUserCodeSnippets = query({
  args: {},
  handler: async (ctx) => {
    const user = await getCurrentUser(ctx);
    if (!user) {
      return [];
    }

    return await ctx.db
      .query("codeSnippets")
      .withIndex("by_user", (q) => q.eq("userId", user._id))
      .order("desc")
      .collect();
  },
});

export const toggleFavorite = mutation({
  args: {
    snippetId: v.id("codeSnippets"),
  },
  handler: async (ctx, args) => {
    const user = await getCurrentUser(ctx);
    if (!user) {
      throw new Error("User must be authenticated");
    }

    const snippet = await ctx.db.get(args.snippetId);
    if (!snippet || snippet.userId !== user._id) {
      throw new Error("Snippet not found or unauthorized");
    }

    await ctx.db.patch(args.snippetId, {
      isFavorite: !snippet.isFavorite,
    });
  },
});

export const deleteCodeSnippet = mutation({
  args: {
    snippetId: v.id("codeSnippets"),
  },
  handler: async (ctx, args) => {
    const user = await getCurrentUser(ctx);
    if (!user) {
      throw new Error("User must be authenticated");
    }

    const snippet = await ctx.db.get(args.snippetId);
    if (!snippet || snippet.userId !== user._id) {
      throw new Error("Snippet not found or unauthorized");
    }

    await ctx.db.delete(args.snippetId);
  },
});
