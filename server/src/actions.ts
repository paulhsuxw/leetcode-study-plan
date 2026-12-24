// Actions for this artifact: reading and writing the user's study progress.
//
// The problem catalog, the 70-day plan, and the AI-interview content are
// fixed reference data compiled into the client; only user-owned progress
// lives here: per-problem done/review flags, AI exercise + checklist
// completion, and the plan start date.

import { defineAction, z, type ActionsModule } from "@hatch/space-sdk";
import { eq } from "drizzle-orm";
import * as schema from "./schema";

const okResponse = z.object({ ok: z.literal(true) });

export const Actions = {
  getState: defineAction({
    description:
      "Returns all saved progress: per-problem done/review flags, completed AI-interview item ids, and the plan start date.",
    request: z.object({}),
    response: z.object({
      problems: z.array(
        z.object({
          slug: z.string(),
          done: z.boolean(),
          review: z.boolean(),
        }),
      ),
      aiDone: z.array(z.number()),
      startDate: z.string().nullable(),
    }),
    async handler(ctx) {
      const db = ctx.db<typeof schema>();
      const problemRows = await db.select().from(schema.problemProgress);
      const aiRows = await db.select().from(schema.aiProgress);
      const settingRows = await db
        .select()
        .from(schema.settings)
        .where(eq(schema.settings.key, "start_date"));
      const startRow = settingRows[0];
      return {
        problems: problemRows.map((row) => ({
          slug: row.slug,
          done: row.done === 1,
          review: row.review === 1,
        })),
        aiDone: aiRows.filter((row) => row.done === 1).map((row) => row.itemId),
        startDate: startRow ? startRow.value : null,
      };
    },
  }),

  setProblemProgress: defineAction({
    description:
      "Sets the done and/or review flags for one problem, identified by its LeetCode slug.",
    request: z.object({
      slug: z.string().min(1).max(120),
      done: z.boolean(),
      review: z.boolean(),
    }),
    response: okResponse,
    handler: async (ctx, args): Promise<z.infer<typeof okResponse>> => {
      const db = ctx.db<typeof schema>();
      if (!args.done && !args.review) {
        await db
          .delete(schema.problemProgress)
          .where(eq(schema.problemProgress.slug, args.slug));
      } else {
        await db
          .insert(schema.problemProgress)
          .values({
            slug: args.slug,
            done: args.done ? 1 : 0,
            review: args.review ? 1 : 0,
          })
          .onConflictDoUpdate({
            target: schema.problemProgress.slug,
            set: {
              done: args.done ? 1 : 0,
              review: args.review ? 1 : 0,
              updatedAt: new Date(),
            },
          });
      }
      ctx.invalidateQueries();
      return { ok: true as const };
    },
  }),

  setAiDone: defineAction({
    description:
      "Marks one AI-interview exercise or prep-checklist item as done or not done.",
    request: z.object({
      itemId: z.number().int().min(1).max(999),
      done: z.boolean(),
    }),
    response: okResponse,
    handler: async (ctx, args): Promise<z.infer<typeof okResponse>> => {
      const db = ctx.db<typeof schema>();
      await db
        .insert(schema.aiProgress)
        .values({ itemId: args.itemId, done: args.done ? 1 : 0 })
        .onConflictDoUpdate({
          target: schema.aiProgress.itemId,
          set: { done: args.done ? 1 : 0, updatedAt: new Date() },
        });
      ctx.invalidateQueries();
      return { ok: true as const };
    },
  }),

  setStartDate: defineAction({
    description:
      "Sets (or clears, with null) the date the 70-day plan starts, as YYYY-MM-DD.",
    request: z.object({
      startDate: z
        .string()
        .regex(/^\d{4}-\d{2}-\d{2}$/)
        .nullable(),
    }),
    response: okResponse,
    handler: async (ctx, args): Promise<z.infer<typeof okResponse>> => {
      const db = ctx.db<typeof schema>();
      if (args.startDate === null) {
        await db
          .delete(schema.settings)
          .where(eq(schema.settings.key, "start_date"));
      } else {
        await db
          .insert(schema.settings)
          .values({ key: "start_date", value: args.startDate })
          .onConflictDoUpdate({
            target: schema.settings.key,
            set: { value: args.startDate },
          });
      }
      ctx.invalidateQueries();
      return { ok: true as const };
    },
  }),
} satisfies ActionsModule;
