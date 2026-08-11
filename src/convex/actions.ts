import { getAuthUserId } from "@convex-dev/auth/server";
import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

export const list = query({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (userId === null) return [];
    return ctx.db
      .query("actions")
      .withIndex("by_user_created", (q) => q.eq("userId", userId))
      .order("desc")
      .collect();
  },
});

export const create = mutation({
  args: {
    title: v.string(),
    description: v.optional(v.string()),
    category: v.string(),
    dueDate: v.optional(v.string()),
    sourceIds: v.optional(v.array(v.string())),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (userId === null) {
      throw new Error("Not signed in");
    }
    const now = Date.now();
    return ctx.db.insert("actions", {
      userId,
      title: args.title,
      description: args.description,
      category: args.category,
      status: "todo",
      dueDate: args.dueDate,
      sourceIds: args.sourceIds ?? [],
      createdAt: now,
      updatedAt: now,
    });
  },
});

export const setStatus = mutation({
  args: {
    actionId: v.id("actions"),
    status: v.union(
      v.literal("todo"),
      v.literal("in_progress"),
      v.literal("done"),
    ),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (userId === null) {
      throw new Error("Not signed in");
    }
    const action = await ctx.db.get(args.actionId);
    if (!action || action.userId !== userId) {
      throw new Error("Action not found");
    }
    await ctx.db.patch(args.actionId, {
      status: args.status,
      updatedAt: Date.now(),
    });
    return args.actionId;
  },
});

export const remove = mutation({
  args: { actionId: v.id("actions") },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (userId === null) {
      throw new Error("Not signed in");
    }
    const action = await ctx.db.get(args.actionId);
    if (!action || action.userId !== userId) {
      throw new Error("Action not found");
    }
    await ctx.db.delete(args.actionId);
    return args.actionId;
  },
});
