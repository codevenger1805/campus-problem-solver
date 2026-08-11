import { getAuthUserId } from "@convex-dev/auth/server";
import { mutation } from "./_generated/server";
import { v } from "convex/values";

export const createRequest = mutation({
  args: {
    topic: v.string(),
    message: v.string(),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (userId === null) {
      throw new Error("Not signed in");
    }
    return ctx.db.insert("supportRequests", {
      userId,
      topic: args.topic,
      message: args.message,
      status: "open",
      createdAt: Date.now(),
    });
  },
});
