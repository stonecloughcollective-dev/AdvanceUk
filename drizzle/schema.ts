import { int, mysqlEnum, mysqlTable, text, timestamp, varchar, boolean } from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 * Extend this file with additional tables as your product grows.
 * Columns use camelCase to match both database fields and generated types.
 */
export const users = mysqlTable("users", {
  /**
   * Surrogate primary key. Auto-incremented numeric value managed by the database.
   * Use this for relations between tables.
   */
  id: int("id").autoincrement().primaryKey(),
  /** Manus OAuth identifier (openId) returned from the OAuth callback. Unique per user. */
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

/**
 * Campaign supporters table
 * Stores information about people who sign up to support the campaign
 */
export const supporters = mysqlTable("supporters", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  email: varchar("email", { length: 320 }).notNull(),
  village: varchar("village", { length: 100 }).notNull(),
  priorityIssue: varchar("priorityIssue", { length: 255 }).notNull(),
  supportType: varchar("supportType", { length: 255 }).notNull(),
  source: varchar("source", { length: 100 }).default("campaign_website").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type Supporter = typeof supporters.$inferSelect;
export type InsertSupporter = typeof supporters.$inferInsert;

/**
 * Issues table for issue reporting
 * Stores community-reported issues about housing, greenspace, safety, youth, and roads
 */
export const issues = mysqlTable("issues", {
  id: int("id").autoincrement().primaryKey(),
  location: varchar("location", { length: 255 }).notNull(),
  category: mysqlEnum("category", ["Housing", "Greenspace", "Safety", "Youth", "Roads"]).notNull(),
  description: text("description").notNull(),
  impactLevel: mysqlEnum("impactLevel", ["Low", "Medium", "High", "Critical"]).default("Medium").notNull(),
  photoUrl: varchar("photoUrl", { length: 512 }),
  voterArea: varchar("voterArea", { length: 255 }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Issue = typeof issues.$inferSelect;
export type InsertIssue = typeof issues.$inferInsert;

/**
 * Signatures table for SKCC Constitution
 * Stores signatures and support for the Stoneclough Community Council
 */
export const signatures = mysqlTable("signatures", {
  id: int("id").autoincrement().primaryKey(),
  fullName: varchar("fullName", { length: 255 }).notNull(),
  email: varchar("email", { length: 320 }).notNull(),
  village: varchar("village", { length: 255 }).notNull(),
  topIssue: varchar("topIssue", { length: 255 }),
  signed: boolean("signed").default(true).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Signature = typeof signatures.$inferSelect;
export type InsertSignature = typeof signatures.$inferInsert;

/**
 * Surveys table for community feedback
 * Stores responses to campaign surveys on housing, greenspace, and youth
 */
export const surveys = mysqlTable("surveys", {
  id: int("id").autoincrement().primaryKey(),
  email: varchar("email", { length: 320 }).notNull(),
  village: varchar("village", { length: 255 }).notNull(),
  housingConcern: varchar("housingConcern", { length: 255 }),
  housingPriority: mysqlEnum("housingPriority", ["Very High", "High", "Medium", "Low"]),
  greenspaceConcern: varchar("greenspaceConcern", { length: 255 }),
  greenspacePriority: mysqlEnum("greenspacePriority", ["Very High", "High", "Medium", "Low"]),
  youthConcern: varchar("youthConcern", { length: 255 }),
  youthPriority: mysqlEnum("youthPriority", ["Very High", "High", "Medium", "Low"]),
  additionalComments: text("additionalComments"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Survey = typeof surveys.$inferSelect;
export type InsertSurvey = typeof surveys.$inferInsert;
