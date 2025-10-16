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

    // Conversations for tracking user interactions
    conversations: defineTable({
      userId: v.id("users"),
      title: v.string(),
      isActive: v.boolean(),
    }).index("by_user", ["userId"]),

    // Messages within conversations
    messages: defineTable({
      conversationId: v.id("conversations"),
      userId: v.optional(v.id("users")),
      role: v.union(v.literal("user"), v.literal("assistant")),
      content: v.string(),
      codeSnippet: v.optional(v.string()),
      language: v.optional(v.string()),
      explanation: v.optional(v.string()),
    }).index("by_conversation", ["conversationId"]),

    // Saved code snippets
    codeSnippets: defineTable({
      userId: v.id("users"),
      title: v.string(),
      description: v.optional(v.string()),
      code: v.string(),
      language: v.string(),
      tags: v.array(v.string()),
      isFavorite: v.boolean(),
    }).index("by_user", ["userId"]),
  },
  {
    schemaValidation: false,
  },
);

export default schema;