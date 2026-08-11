import { authTables } from "@convex-dev/auth/server";
import { defineSchema, defineTable } from "convex/server";
import { Infer, v } from "convex/values";

// default user roles. can add / remove based on the project as needed
export const ROLES = {
  ADMIN: "admin",
  USER: "user",
  MEMBER: "member",
} as const;

export const roleValidator = v.union(
  v.literal(ROLES.ADMIN),
  v.literal(ROLES.USER),
  v.literal(ROLES.MEMBER),
);
export type Role = Infer<typeof roleValidator>;

export const actionStatusValidator = v.union(
  v.literal("todo"),
  v.literal("in_progress"),
  v.literal("done"),
);
export type ActionStatus = Infer<typeof actionStatusValidator>;

export const feedbackValidator = v.union(
  v.literal("helpful"),
  v.literal("not_helpful"),
);
export type Feedback = Infer<typeof feedbackValidator>;

export const supportStatusValidator = v.union(
  v.literal("open"),
  v.literal("in_progress"),
  v.literal("resolved"),
);

const schema = defineSchema(
  {
    // default auth tables using convex auth.
    ...authTables, // do not remove or modify

    // the users table is the default users table that is brought in by the authTables
    users: defineTable({
      name: v.optional(v.string()), // name of the user. do not remove
      image: v.optional(v.string()), // image of the user. do not remove
      email: v.optional(v.string()), // email of the user. do not remove
      emailVerificationTime: v.optional(v.number()), // email verification time. do not remove
      isAnonymous: v.optional(v.boolean()), // is the user anonymous. do not remove

      role: v.optional(roleValidator), // role of the user. do not remove
    }).index("email", ["email"]), // index for the email. do not remove or modify

    // A problem the student submitted to the solver, together with the
    // grounded action plan that was generated for it.
    solutions: defineTable({
      userId: v.id("users"),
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
      feedback: v.optional(feedbackValidator),
      createdAt: v.number(),
    })
      .index("by_user", ["userId"])
      .index("by_user_created", ["userId", "createdAt"]),

    // Recommended actions saved by the student as tracked tasks.
    actions: defineTable({
      userId: v.id("users"),
      title: v.string(),
      description: v.optional(v.string()),
      category: v.string(),
      status: actionStatusValidator,
      dueDate: v.optional(v.string()),
      sourceIds: v.array(v.string()),
      createdAt: v.number(),
      updatedAt: v.number(),
    })
      .index("by_user", ["userId"])
      .index("by_user_created", ["userId", "createdAt"])
      .index("by_user_status", ["userId", "status"]),

    // Persistent chat history for the AI Support assistant.
    chatMessages: defineTable({
      userId: v.id("users"),
      role: v.union(v.literal("user"), v.literal("assistant")),
      content: v.string(),
      sourceIds: v.array(v.string()),
      createdAt: v.number(),
    })
      .index("by_user_created", ["userId", "createdAt"]),

    // Human escalation requests raised by students.
    supportRequests: defineTable({
      userId: v.id("users"),
      topic: v.string(),
      message: v.string(),
      status: supportStatusValidator,
      createdAt: v.number(),
    }).index("by_user", ["userId"]),
  },
  {
    schemaValidation: false,
  },
);

export default schema;
