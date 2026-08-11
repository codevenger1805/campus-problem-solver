import { getAuthUserId } from "@convex-dev/auth/server";
import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

export const store = mutation({
  args: {
    problem: v.string(),
    summary: v.string(),
    category: v.string(),
    steps: v.array(
      v.object({
        title: v.string(),
        description: v.string(),
      }),
    ),
    documents: v.array(
      v.object({
        name: v.string(),
        purpose: v.string(),
      }),
    ),
    department: v.string(),
    deadline: v.optional(v.string()),
    sourceIds: v.array(v.string()),
    confident: v.boolean(),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (userId === null) {
      throw new Error("Not signed in");
    }
    return ctx.db.insert("solutions", {
      userId,
      ...args,
      createdAt: Date.now(),
    });
  },
});

export const listRecent = query({
  args: { limit: v.optional(v.number()) },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (userId === null) return [];
    return ctx.db
      .query("solutions")
      .withIndex("by_user_created", (q) => q.eq("userId", userId))
      .order("desc")
      .take(args.limit ?? 5);
  },
});

export const setFeedback = mutation({
  args: {
    solutionId: v.id("solutions"),
    feedback: v.union(v.literal("helpful"), v.literal("not_helpful")),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (userId === null) {
      throw new Error("Not signed in");
    }
    const solution = await ctx.db.get(args.solutionId);
    if (!solution || solution.userId !== userId) {
      throw new Error("Solution not found");
    }
    await ctx.db.patch(args.solutionId, { feedback: args.feedback });
    return args.solutionId;
  },
});
