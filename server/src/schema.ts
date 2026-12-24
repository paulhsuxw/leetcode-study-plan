// Drizzle schema for this space.
//
// Progress is user-owned state: which of the 150 catalog problems are done
// and/or flagged for review, which AI-interview exercises/checklist items are
// done, and the plan's start date. The catalog itself is fixed reference
// content compiled into the client (client/src/data.ts).

import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const problemProgress = sqliteTable("problem_progress", {
  slug: text("slug").primaryKey(),
  done: integer("done").notNull().default(0),
  review: integer("review").notNull().default(0),
  updatedAt: integer("updated_at", { mode: "timestamp_ms" })
    .notNull()
    .$defaultFn(() => new Date()),
});

export const aiProgress = sqliteTable("ai_progress", {
  itemId: integer("item_id").primaryKey(),
  done: integer("done").notNull().default(0),
  updatedAt: integer("updated_at", { mode: "timestamp_ms" })
    .notNull()
    .$defaultFn(() => new Date()),
});

export const settings = sqliteTable("settings", {
  key: text("key").primaryKey(),
  value: text("value").notNull(),
});
