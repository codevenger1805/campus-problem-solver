import { getCurrentUser } from "./users";
import { KNOWLEDGE_BASE } from "./knowledgeBase";
import { query } from "./_generated/server";

export type DeadlineItem = {
  id: string;
  title: string;
  category: string;
  date: string; // ISO date (yyyy-mm-dd)
  kind: "academic" | "action";
  source: string;
  actionId?: string;
};

export const list = query({
  args: {},
  handler: async (ctx): Promise<DeadlineItem[]> => {
    const academic: DeadlineItem[] = KNOWLEDGE_BASE.filter(
      (e) => e.deadline,
    ).map((e) => ({
      id: `kb-${e.id}`,
      title: e.title,
      category: e.category,
      date: e.deadline!,
      kind: "academic",
      source: e.source,
    }));

    const user = await getCurrentUser(ctx);
    let actions: DeadlineItem[] = [];
    if (user) {
      const userActions = await ctx.db
        .query("actions")
        .withIndex("by_user", (q) => q.eq("userId", user._id))
        .collect();
      actions = userActions
        .filter((a) => a.dueDate)
        .map((a) => ({
          id: `action-${a._id}`,
          title: a.title,
          category: a.category,
          date: a.dueDate!,
          kind: "action" as const,
          source: "Saved in My Actions",
          actionId: a._id,
        }));
    }

    return [...academic, ...actions].sort((a, b) =>
      a.date.localeCompare(b.date),
    );
  },
});
