import { getAuthUserId } from "@convex-dev/auth/server";
import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

export const list = query({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (userId === null) return [];
    return ctx.db
      .query("chatMessages")
      .withIndex("by_user_created", (q) => q.eq("userId", userId))
      .order("asc")
      .take(100);
  },
});

export const addPair = mutation({
  args: {
    userContent: v.string(),
    assistantContent: v.string(),
    sourceIds: v.array(v.string()),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (userId === null) {
      throw new Error("Not signed in");
    }
    const now = Date.now();
    await ctx.db.insert("chatMessages", {
      userId,
      role: "user",
      content: args.userContent,
      sourceIds: [],
      createdAt: now,
    });
    await ctx.db.insert("chatMessages", {
      userId,
      role: "assistant",
      content: args.assistantContent,
      sourceIds: args.sourceIds,
      createdAt: now + 1,
    });
  },
});
