import { useMemo, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { SafeAreaTopScrim } from "@hatch/space-sdk/client";
import { api, type ApiResponse } from "./api";
import {
AI_CHECKLIST,
AI_EXERCISES,
AI_FORMS,
AI_SCORING,
AI_SOURCES,
AI_STAGES,
CATEGORIES,
DAILY_RHYTHM,
NEETCODE_LIST_SOURCE_URL,
NEETCODE_PRACTICE_URL,
PROBLEM_INDEX,
SCHEDULE,
SHARED_TOTAL,
TOP_CATEGORIES,
TOP_LIST_SOURCE_URL,
TOP_STUDYPLAN_URL,
TOTAL_DAYS,
TOTAL_UNIQUE,
WEEKS,
leetcodeUrl,
type Category,
type DayPlan,
type ProblemInfo,
} from "./data";

// ---------- date helpers (date-only, viewer-local) ----------

function toDateStr(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function parseDateStr(s: string): Date {
  return new Date(`${s}T00:00:00`);
}

function addDaysStr(s: string, n: number): string {
  const d = parseDateStr(s);
  d.setDate(d.getDate() + n);
  return toDateStr(d);
}

function diffDays(from: string, to: string): number {
  return Math.round(
    (parseDateStr(to).getTime() - parseDateStr(from).getTime()) / 86400000,
  );
}

function fmtDate(s: string): string {
  const d = parseDateStr(s);
  return `${d.getMonth() + 1}月${d.getDate()}日`;
}

// ---------- shared small components ----------

interface Flags {
  done: boolean;
  review: boolean;
}

const NO_FLAGS: Flags = { done: false, review: false };

function difficultyColor(d: ProblemInfo["difficulty"]): string {
  if (d === "Easy") return "var(--easy)";
  if (d === "Medium") return "var(--medium)";
  return "var(--hard)";
}

function ProblemRow({
  info,
  flags,
  context,
  onToggleDone,
  onToggleReview,
}: {
  info: ProblemInfo;
  flags: Flags;
  context?: string;
  onToggleDone: (slug: string) => void;
  onToggleReview: (slug: string) => void;
}) {
  return (
    <div className="flex items-center gap-2 py-2">
      <button
        type="button"
        aria-label={flags.done ? `取消完成：${info.title}` : `标记完成：${info.title}`}
        aria-pressed={flags.done}
        onClick={() => onToggleDone(info.slug)}
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border"
        style={{
          borderColor: flags.done ? "var(--accent)" : "var(--border)",
          backgroundColor: flags.done ? "var(--accent)" : "transparent",
          color: flags.done ? "#101216" : "transparent",
        }}
      >
        <svg viewBox="0 0 20 20" className="h-5 w-5" fill="none" aria-hidden="true">
          <path
            d="M4 10.5l4 4 8-9"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
      <div className="min-w-0 flex-1">
        <a
          href={leetcodeUrl(info.slug)}
          target="_blank"
          rel="noreferrer"
          className="block truncate text-[15px] font-medium"
          style={{
            color: flags.done ? "var(--dim)" : "var(--text)",
            textDecoration: flags.done ? "line-through" : "none",
          }}
        >
          {info.title}
        </a>
        <div className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs">
          <span className="font-mono" style={{ color: difficultyColor(info.difficulty) }}>
            {info.difficulty}
          </span>
          {info.premium ? (
            <span style={{ color: "var(--medium)" }}>Premium</span>
          ) : null}
          {info.shared ? (
            <span
              className="rounded px-1 py-px"
              style={{ backgroundColor: "var(--accent-soft)", color: "var(--accent-strong)" }}
            >
              两单共有
            </span>
          ) : null}
          {context ? <span style={{ color: "var(--dim)" }}>{context}</span> : null}
        </div>
      </div>
      <button
        type="button"
        aria-label={flags.review ? `取消需复习：${info.title}` : `标记需复习：${info.title}`}
        aria-pressed={flags.review}
        onClick={() => onToggleReview(info.slug)}
        className="shrink-0 rounded-full border px-2.5 text-xs"
        style={{
          borderColor: flags.review ? "var(--medium)" : "var(--border)",
          color: flags.review ? "var(--medium)" : "var(--dim)",
          backgroundColor: flags.review ? "var(--accent-soft)" : "transparent",
          fontWeight: flags.review ? 600 : 400,
        }}
      >
        需复习
      </button>
    </div>
  );
}

function ProgressBar({ done, total }: { done: number; total: number }) {
  const pct = total === 0 ? 0 : Math.round((done / total) * 100);
  return (
    <div
      className="h-2 w-full overflow-hidden rounded-full"
      style={{ backgroundColor: "var(--surface-alt)" }}
      role="progressbar"
      aria-valuenow={done}
      aria-valuemin={0}
      aria-valuemax={total}
    >
      <div
        className="h-full rounded-full"
        style={{ width: `${pct}%`, backgroundColor: "var(--accent)" }}
      />
    </div>
  );
}

function CategorySection({
  category,
  track,
  flags,
  defaultOpen,
  onToggleDone,
  onToggleReview,
}: {
  category: Category;
  track: "neet" | "top";
  flags: Map<string, Flags>;
  defaultOpen: boolean;
  onToggleDone: (slug: string) => void;
  onToggleReview: (slug: string) => void;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const doneCount = category.problems.filter(
    (p) => flags.get(p.slug)?.done,
  ).length;
  return (
    <section
      className="rounded-[var(--radius)] border"
      style={{ borderColor: "var(--border)", backgroundColor: "var(--surface)" }}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-label={`${category.nameZh} ${category.nameEn}，已完成 ${doneCount}/${category.problems.length}`}
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center gap-2 px-4 py-3 text-left"
      >
        <span className="flex-1">
          <span className="text-[15px] font-semibold" style={{ color: "var(--text)" }}>
            {category.nameZh}
          </span>{" "}
          <span className="text-xs" style={{ color: "var(--dim)" }}>
            {category.nameEn}
          </span>
        </span>
        <span className="font-mono text-sm" style={{ color: "var(--dim)" }}>
          {doneCount}/{category.problems.length}
        </span>
        <span aria-hidden="true" style={{ color: "var(--dim)" }}>
          {open ? "▾" : "▸"}
        </span>
      </button>
      {open ? (
        <div className="px-4 pb-3">
          <p
            className="mb-1 border-t pt-3 text-sm leading-relaxed"
            style={{ borderColor: "var(--border)", color: "var(--dim)" }}
          >
            <span style={{ color: "var(--accent-strong)", fontWeight: 600 }}>模式要点：</span>
            {category.tip}
          </p>
          <div className="divide-y" style={{ borderColor: "var(--border)" }}>
            {category.problems.map((p) => {
              const info = PROBLEM_INDEX.get(p.slug);
              if (!info) return null;
              return (
                <div key={p.slug} style={{ borderColor: "var(--border)" }}>
                  <ProblemRow
                    info={info}
                    flags={flags.get(p.slug) ?? NO_FLAGS}
                    context={
                      track === "neet"
                        ? info.topCategory
                          ? `Top 150 · ${info.topCategory.nameZh}`
                          : undefined
                        : info.neetCategory
                          ? `NeetCode · ${info.neetCategory.nameZh}`
                          : undefined
                    }
                    onToggleDone={onToggleDone}
                    onToggleReview={onToggleReview}
                  />
                  {track === "neet" && p.premium ? (
                    <p className="pb-2 pl-[52px] text-xs" style={{ color: "var(--dim)" }}>
                      LeetCode Premium 题，neetcode.io 上有免费版可练。
                    </p>
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>
      ) : null}
    </section>
  );
}

// ---------- views ----------

type TabId = "today" | "neet" | "top" | "plan" | "ai";

interface ViewProps {
  flags: Map<string, Flags>;
  onToggleDone: (slug: string) => void;
  onToggleReview: (slug: string) => void;
}

function TodayView({
  plan,
  dateStr,
  isToday,
  onPrev,
  onNext,
  onJump,
  onGoAi,
  reviewList,
  flags,
  onToggleDone,
  onToggleReview,
}: ViewProps & {
  plan: DayPlan;
  dateStr: string | null;
  isToday: boolean;
  onPrev: () => void;
  onNext: () => void;
  onJump: (day: number) => void;
  onGoAi: () => void;
  reviewList: ProblemInfo[];
}) {
  const weekDays = SCHEDULE.filter((d) => d.week === plan.week);
  const doneToday = plan.slugs.filter((s) => flags.get(s)?.done).length;
  return (
    <div className="flex flex-col gap-4">
      <section
        className="rounded-[var(--radius)] border p-4"
        style={{ borderColor: "var(--border)", backgroundColor: "var(--surface)" }}
      >
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            aria-label="前一天"
            onClick={onPrev}
            disabled={plan.day <= 1}
            className="px-2 text-lg disabled:opacity-30"
            style={{ color: "var(--dim)" }}
          >
            ←
          </button>
          <div className="text-center">
            <p className="font-mono text-xs" style={{ color: "var(--dim)" }}>
              DAY {plan.day} / {TOTAL_DAYS} · 第 {plan.week} 周 ·{" "}
              {plan.phase === 1 ? "第一阶段" : "第二阶段"}
              {dateStr ? ` · ${fmtDate(dateStr)}` : ""}
              {isToday ? " · 今天" : ""}
            </p>
            <h2 className="mt-1 text-lg font-semibold" style={{ color: "var(--text)" }}>
              {plan.label}
            </h2>
          </div>
          <button
            type="button"
            aria-label="后一天"
            onClick={onNext}
            disabled={plan.day >= TOTAL_DAYS}
            className="px-2 text-lg disabled:opacity-30"
            style={{ color: "var(--dim)" }}
          >
            →
          </button>
        </div>

        <div className="mt-3 flex justify-center gap-1.5" role="group" aria-label={`第 ${plan.week} 周的每一天`}>
          {weekDays.map((d) => {
            const allDone =
              d.slugs.length > 0 && d.slugs.every((s) => flags.get(s)?.done);
            const someDone =
              !allDone && d.slugs.some((s) => flags.get(s)?.done);
            return (
              <button
                key={d.day}
                type="button"
                aria-label={`第 ${d.day} 天：${d.label}`}
                aria-current={d.day === plan.day ? "true" : undefined}
                onClick={() => onJump(d.day)}
                className="flex h-9 w-9 items-center justify-center rounded-full border font-mono text-xs"
                style={{
                  borderColor:
                    d.day === plan.day
                      ? "var(--accent)"
                      : allDone || someDone
                        ? "var(--accent)"
                        : "var(--border)",
                  backgroundColor: allDone
                    ? "var(--accent)"
                    : d.day === plan.day
                      ? "var(--accent-soft)"
                      : "transparent",
                  color: allDone
                    ? "#101216"
                    : someDone
                      ? "var(--accent-strong)"
                      : "var(--dim)",
                  fontWeight: d.day === plan.day ? 700 : 400,
                }}
              >
                {d.kind === "review" ? "复" : d.kind === "mock" ? "模" : d.day}
              </button>
            );
          })}
        </div>

        {plan.kind === "study" ? (
          <>
            {plan.tip ? (
              <p
                className="mt-3 rounded-lg p-3 text-sm leading-relaxed"
                style={{ backgroundColor: "var(--accent-soft)", color: "var(--text)" }}
              >
                <span style={{ color: "var(--accent-strong)", fontWeight: 600 }}>模式要点：</span>
                {plan.tip}
              </p>
            ) : null}
            <p className="mt-3 font-mono text-xs" style={{ color: "var(--dim)" }}>
              今日进度 {doneToday}/{plan.slugs.length} · 每题限时 25 分钟，超时先看思路不看代码
            </p>
            <div className="mt-1 divide-y" style={{ borderColor: "var(--border)" }}>
              {plan.slugs.map((slug) => {
                const info = PROBLEM_INDEX.get(slug);
                if (!info) return null;
                return (
                  <div key={slug} style={{ borderColor: "var(--border)" }}>
                    <ProblemRow
                      info={info}
                      flags={flags.get(slug) ?? NO_FLAGS}
                      context={
                        plan.phase === 2
                          ? (info.topCategory?.nameZh ?? undefined)
                          : info.shared
                            ? "Top 150 也有此题"
                            : undefined
                      }
                      onToggleDone={onToggleDone}
                      onToggleReview={onToggleReview}
                    />
                  </div>
                );
              })}
            </div>
          </>
        ) : plan.kind === "review" ? (
          <p className="mt-3 text-sm leading-relaxed" style={{ color: "var(--dim)" }}>
            今天没有新题：复习你标记为「需复习」的题目，再回看本周做错的题，把关键点和复杂度重新写一遍。
          </p>
        ) : (
          <div className="mt-3">
            <p className="text-sm leading-relaxed" style={{ color: "var(--dim)" }}>
              按真实面试节奏做一场模拟：第一阶段用 AI 面试专区里的「60 分钟完整模拟」，全程出声讲思路，最后 10 分钟逐行讲代码。
            </p>
            <button
              type="button"
              onClick={onGoAi}
              className="mt-3 rounded-full px-4 text-sm font-semibold"
              style={{ backgroundColor: "var(--accent)", color: "#101216" }}
            >
              去 AI 面试专区
            </button>
          </div>
        )}
      </section>

      <section
        className="rounded-[var(--radius)] border p-4"
        style={{ borderColor: "var(--border)", backgroundColor: "var(--surface)" }}
      >
        <h3 className="text-[15px] font-semibold" style={{ color: "var(--text)" }}>
          待复习 <span className="font-mono text-sm" style={{ color: "var(--dim)" }}>{reviewList.length}</span>
        </h3>
        {reviewList.length === 0 ? (
          <p className="mt-2 text-sm" style={{ color: "var(--dim)" }}>
            还没有标记「需复习」的题目。做题时觉得没吃透的，点题目右侧的「需复习」，复习日会集中出现在这里。
          </p>
        ) : (
          <div className="divide-y" style={{ borderColor: "var(--border)" }}>
            {reviewList.map((info) => (
              <div key={info.slug} style={{ borderColor: "var(--border)" }}>
                <ProblemRow
                  info={info}
                  flags={flags.get(info.slug) ?? NO_FLAGS}
                  context={info.neetCategory?.nameZh ?? info.topCategory?.nameZh}
                  onToggleDone={onToggleDone}
                  onToggleReview={onToggleReview}
                />
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

function TrackView({
  track,
  flags,
  onToggleDone,
  onToggleReview,
}: ViewProps & { track: "neet" | "top" }) {
  const categories = track === "neet" ? CATEGORIES : TOP_CATEGORIES;
  return (
    <div className="flex flex-col gap-3">
      <p className="text-sm leading-relaxed" style={{ color: "var(--dim)" }}>
        {track === "neet" ? (
          <>
            NeetCode 150 · 18 类 · 按路线图顺序推进。其中 7 道是 LeetCode Premium
            题，在 neetcode.io 上有免费版。题单来源：
            <a href={NEETCODE_LIST_SOURCE_URL} target="_blank" rel="noreferrer" className="underline">
              NeetCode 150（GitHub）
            </a>
            ，练习页：
            <a href={NEETCODE_PRACTICE_URL} target="_blank" rel="noreferrer" className="underline">
              neetcode.io/practice
            </a>
            。
          </>
        ) : (
          <>
            LeetCode 官方 Top Interview 150 · 23 类。其中 {SHARED_TOTAL} 道与 NeetCode
            150 共有（标「两单共有」），第二阶段只刷剩余 73 道新题。官方入口：
            <a href={TOP_STUDYPLAN_URL} target="_blank" rel="noreferrer" className="underline">
              Top Interview 150 学习计划
            </a>
            ，题单核对来源：
            <a href={TOP_LIST_SOURCE_URL} target="_blank" rel="noreferrer" className="underline">
              GitHub 镜像
            </a>
            。
          </>
        )}
      </p>
      {categories.map((c, i) => (
        <CategorySection
          key={c.id}
          category={c}
          track={track}
          flags={flags}
          defaultOpen={i === 0}
          onToggleDone={onToggleDone}
          onToggleReview={onToggleReview}
        />
      ))}
    </div>
  );
}

function PlanView() {
  return (
    <div className="flex flex-col gap-4">
      <section
        className="rounded-[var(--radius)] border p-4"
        style={{ borderColor: "var(--border)", backgroundColor: "var(--surface)" }}
      >
        <h3 className="text-[15px] font-semibold" style={{ color: "var(--text)" }}>每日节奏</h3>
        <p className="mt-2 text-sm leading-relaxed" style={{ color: "var(--dim)" }}>
          {DAILY_RHYTHM}
        </p>
        <p className="mt-2 text-sm leading-relaxed" style={{ color: "var(--dim)" }}>
          第一阶段（第 1–10 周）刷 NeetCode 150；第二阶段（第 11–14
          周）刷 Top Interview 150 里剩余的 73 道新题 — 两单共有的 77
          道题在第一阶段已经做过，不必重做。
        </p>
      </section>
      {[1, 2].map((phase) => (
        <section key={phase}>
          <h3 className="mb-2 text-[15px] font-semibold" style={{ color: "var(--text)" }}>
            {phase === 1 ? "第一阶段 · NeetCode 150" : "第二阶段 · Top 150 新题"}
          </h3>
          <div className="flex flex-col gap-2">
            {WEEKS.filter((w) => w.phase === phase).map((w) => {
              const days = SCHEDULE.filter((d) => d.week === w.week);
              return (
                <details
                  key={w.week}
                  className="rounded-[var(--radius)] border"
                  style={{ borderColor: "var(--border)", backgroundColor: "var(--surface)" }}
                >
                  <summary
                    className="cursor-pointer px-4 py-3 text-sm"
                    aria-label={`第 ${w.week} 周安排`}
                  >
                    <span className="font-mono font-semibold" style={{ color: "var(--accent-strong)" }}>
                      第 {w.week} 周
                    </span>{" "}
                    <span style={{ color: "var(--text)" }}>{w.text}</span>
                  </summary>
                  <div
                    className="border-t px-4 py-2"
                    style={{ borderColor: "var(--border)" }}
                  >
                    {days.map((d) => (
                      <p key={d.day} className="py-1.5 text-sm leading-relaxed">
                        <span className="font-mono text-xs" style={{ color: "var(--dim)" }}>
                          D{d.day}
                        </span>{" "}
                        <span style={{ color: "var(--text)" }}>{d.label}</span>
                        {d.slugs.length > 0 ? (
                          <span style={{ color: "var(--dim)" }}>
                            {" — "}
                            {d.slugs
                              .map((s) => PROBLEM_INDEX.get(s)?.title ?? s)
                              .join(" · ")}
                          </span>
                        ) : null}
                      </p>
                    ))}
                  </div>
                </details>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}

function AiView({
  aiDone,
  onToggleAi,
}: {
  aiDone: Set<number>;
  onToggleAi: (id: number, done: boolean) => void;
}) {
  return (
    <div className="flex flex-col gap-4">
      <section
        className="rounded-[var(--radius)] border p-4"
        style={{ borderColor: "var(--border)", backgroundColor: "var(--surface)" }}
      >
        <h3 className="text-[15px] font-semibold" style={{ color: "var(--text)" }}>
          2026 年的三种形态
        </h3>
        <div className="mt-2 flex flex-col gap-4">
          {AI_FORMS.map((form) => (
            <div key={form.title}>
              <p className="text-sm font-semibold" style={{ color: "var(--text)" }}>
                {form.title}
              </p>
              <p className="mt-1 text-sm leading-relaxed" style={{ color: "var(--dim)" }}>
                {form.body}
              </p>
              <ul className="mt-1 list-disc pl-5 text-sm leading-relaxed" style={{ color: "var(--dim)" }}>
                {form.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section
        className="rounded-[var(--radius)] border p-4"
        style={{ borderColor: "var(--border)", backgroundColor: "var(--surface)" }}
      >
        <h3 className="text-[15px] font-semibold" style={{ color: "var(--text)" }}>
          面试流程：三阶段
        </h3>
        <div className="mt-2 flex flex-col gap-3">
          {AI_STAGES.map((s) => (
            <div key={s.title}>
              <p className="text-sm font-semibold" style={{ color: "var(--accent-strong)" }}>
                {s.title}
              </p>
              <p className="mt-0.5 text-sm leading-relaxed" style={{ color: "var(--dim)" }}>
                {s.body}
              </p>
            </div>
          ))}
        </div>
        <p className="mt-3 text-sm" style={{ color: "var(--text)" }}>
          评分点：
          {AI_SCORING.map((s) => (
            <span
              key={s}
              className="mx-1 inline-block rounded-full px-2 py-0.5 text-xs"
              style={{ backgroundColor: "var(--accent-soft)", color: "var(--accent-strong)" }}
            >
              {s}
            </span>
          ))}
        </p>
        <p className="mt-1 text-xs" style={{ color: "var(--dim)" }}>
          评的不是「AI 会不会做题」，而是你指挥、验证和讲解的能力。
        </p>
      </section>

      <section>
        <h3 className="mb-2 text-[15px] font-semibold" style={{ color: "var(--text)" }}>
          例题练习（按真实形式设计，非泄露真题）
        </h3>
        <div className="flex flex-col gap-3">
          {AI_EXERCISES.map((ex) => {
            const done = aiDone.has(ex.id);
            return (
              <article
                key={ex.id}
                className="rounded-[var(--radius)] border p-4"
                style={{ borderColor: "var(--border)", backgroundColor: "var(--surface)" }}
              >
                <div className="flex items-start gap-2">
                  <div className="flex-1">
                    <p className="text-[15px] font-semibold" style={{ color: "var(--text)" }}>
                      {ex.id}. {ex.title}
                      <span
                        className="ml-2 rounded-full px-2 py-0.5 align-middle font-mono text-xs"
                        style={{ backgroundColor: "var(--surface-alt)", color: "var(--dim)" }}
                      >
                        {ex.duration}
                      </span>
                    </p>
                  </div>
                  <button
                    type="button"
                    aria-label={done ? `取消完成例题：${ex.title}` : `标记完成例题：${ex.title}`}
                    aria-pressed={done}
                    onClick={() => onToggleAi(ex.id, !done)}
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border"
                    style={{
                      borderColor: done ? "var(--accent)" : "var(--border)",
                      backgroundColor: done ? "var(--accent)" : "transparent",
                      color: done ? "#101216" : "transparent",
                    }}
                  >
                    <svg viewBox="0 0 20 20" className="h-5 w-5" fill="none" aria-hidden="true">
                      <path d="M4 10.5l4 4 8-9" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                </div>
                <p className="mt-2 text-sm leading-relaxed" style={{ color: "var(--text)" }}>
                  {ex.description}
                </p>
                <p className="mt-1 text-sm leading-relaxed" style={{ color: "var(--dim)" }}>
                  <span style={{ color: "var(--accent-strong)", fontWeight: 600 }}>练习目标：</span>
                  {ex.goal}
                </p>
                <p className="mt-1 text-sm leading-relaxed" style={{ color: "var(--dim)" }}>
                  <span style={{ fontWeight: 600 }}>评分要点：</span>
                  {ex.scoring.join("；")}
                </p>
              </article>
            );
          })}
        </div>
      </section>

      <section
        className="rounded-[var(--radius)] border p-4"
        style={{ borderColor: "var(--border)", backgroundColor: "var(--surface)" }}
      >
        <h3 className="text-[15px] font-semibold" style={{ color: "var(--text)" }}>准备清单</h3>
        <div className="mt-1 divide-y" style={{ borderColor: "var(--border)" }}>
          {AI_CHECKLIST.map((item) => {
            const done = aiDone.has(item.id);
            return (
              <label
                key={item.id}
                className="flex cursor-pointer items-center gap-3 py-2.5"
                style={{ borderColor: "var(--border)" }}
              >
                <input
                  type="checkbox"
                  checked={done}
                  onChange={(e) => onToggleAi(item.id, e.target.checked)}
                  aria-label={item.text}
                  className="h-5 w-5 shrink-0"
                  style={{ accentColor: "var(--accent)" }}
                />
                <span
                  className="text-sm"
                  style={{
                    color: done ? "var(--dim)" : "var(--text)",
                    textDecoration: done ? "line-through" : "none",
                  }}
                >
                  {item.text}
                </span>
              </label>
            );
          })}
        </div>
        <p className="mt-3 text-xs leading-relaxed" style={{ color: "var(--dim)" }}>
          资料来源（2026 年公开报道，核实于 2026-11-21）：
          {AI_SOURCES.map((s, i) => (
            <span key={s.url}>
              {i > 0 ? "、" : ""}
              <a href={s.url} target="_blank" rel="noreferrer" className="underline">
                {s.label}
              </a>
            </span>
          ))}
        </p>
      </section>
    </div>
  );
}

// ---------- app shell ----------

const TABS: { id: TabId; label: string }[] = [
  { id: "today", label: "今日" },
  { id: "neet", label: "NeetCode 150" },
  { id: "top", label: "Top 150" },
  { id: "plan", label: "计划总览" },
  { id: "ai", label: "AI 面试" },
];

type StateData = ApiResponse<typeof api, "getState">;

export function App() {
  const queryClient = useQueryClient();
  const [tab, setTab] = useState<TabId>("today");
  const [viewDay, setViewDay] = useState<number | null>(null);
  const [editingStart, setEditingStart] = useState(false);
  const [startInput, setStartInput] = useState("");
  const [saveError, setSaveError] = useState<string | null>(null);

  const state = useQuery({
    queryKey: ["state"],
    queryFn: () => api.getState({}),
  });

  const onSaveError = (e: unknown) => {
    setSaveError(e instanceof Error ? e.message : "保存失败，请重试");
  };

  // Toggles update the cached state optimistically: the check flips the
  // moment the user taps instead of waiting for the server round-trip and
  // refetch, and rolls back only if the save actually fails.
  const progressMut = useMutation({
    mutationFn: async (args: { slug: string; done: boolean; review: boolean }) =>
      api.setProblemProgress(args),
    onMutate: async (args) => {
      await queryClient.cancelQueries({ queryKey: ["state"] });
      const prev = queryClient.getQueryData<StateData>(["state"]);
      if (prev) {
        const rest = prev.problems.filter((p) => p.slug !== args.slug);
        const problems =
          !args.done && !args.review
            ? rest
            : [
                ...rest,
                { slug: args.slug, done: args.done, review: args.review },
              ];
        queryClient.setQueryData<StateData>(["state"], { ...prev, problems });
      }
      return { prev };
    },
    onSuccess: () => {
      setSaveError(null);
    },
    onError: (e, _args, context) => {
      if (context?.prev) {
        queryClient.setQueryData(["state"], context.prev);
      }
      onSaveError(e);
    },
    onSettled: () => {
      void queryClient.invalidateQueries({ queryKey: ["state"] });
    },
  });

  const aiMut = useMutation({
    mutationFn: async (args: { itemId: number; done: boolean }) =>
      api.setAiDone(args),
    onMutate: async (args) => {
      await queryClient.cancelQueries({ queryKey: ["state"] });
      const prev = queryClient.getQueryData<StateData>(["state"]);
      if (prev) {
        const aiDone = args.done
          ? [...new Set([...prev.aiDone, args.itemId])]
          : prev.aiDone.filter((id) => id !== args.itemId);
        queryClient.setQueryData<StateData>(["state"], { ...prev, aiDone });
      }
      return { prev };
    },
    onSuccess: () => {
      setSaveError(null);
    },
    onError: (e, _args, context) => {
      if (context?.prev) {
        queryClient.setQueryData(["state"], context.prev);
      }
      onSaveError(e);
    },
    onSettled: () => {
      void queryClient.invalidateQueries({ queryKey: ["state"] });
    },
  });

  const startMut = useMutation({
    mutationFn: async (args: { startDate: string | null }) =>
      api.setStartDate(args),
    onSuccess: () => {
      setSaveError(null);
      setEditingStart(false);
      void queryClient.invalidateQueries({ queryKey: ["state"] });
    },
    onError: onSaveError,
  });

  const data = state.data;
  const flags = useMemo(() => {
    const m = new Map<string, Flags>();
    for (const p of data?.problems ?? []) {
      m.set(p.slug, { done: p.done, review: p.review });
    }
    return m;
  }, [data]);
  const aiDone = useMemo(() => new Set(data?.aiDone ?? []), [data]);
  const startDate = data?.startDate ?? null;

  const toggleDone = (slug: string) => {
    const f = flags.get(slug) ?? NO_FLAGS;
    progressMut.mutate({ slug, done: !f.done, review: f.review });
  };
  const toggleReview = (slug: string) => {
    const f = flags.get(slug) ?? NO_FLAGS;
    progressMut.mutate({ slug, done: f.done, review: !f.review });
  };
  const toggleAi = (id: number, done: boolean) => {
    aiMut.mutate({ itemId: id, done });
  };

  const countDone = (cats: Category[]) =>
    cats.reduce(
      (n, c) => n + c.problems.filter((p) => flags.get(p.slug)?.done).length,
      0,
    );
  const neetDone = countDone(CATEGORIES);
  const topDone = countDone(TOP_CATEGORIES);
  const totalDone = useMemo(
    () =>
      [...PROBLEM_INDEX.keys()].filter((s) => flags.get(s)?.done).length,
    [flags],
  );
  const reviewList = useMemo(
    () =>
      [...flags.entries()]
        .filter(([, f]) => f.review)
        .map(([slug]) => PROBLEM_INDEX.get(slug))
        .filter((x): x is ProblemInfo => x !== undefined),
    [flags],
  );

  const todayStr = toDateStr(new Date());
  const currentDay =
    startDate !== null ? diffDays(startDate, todayStr) + 1 : null;
  const effectiveDay =
    viewDay ??
    (currentDay !== null
      ? Math.min(Math.max(currentDay, 1), TOTAL_DAYS)
      : 1);
  const plan = SCHEDULE[effectiveDay - 1] ?? SCHEDULE[0];
  const planDate =
    startDate !== null && plan ? addDaysStr(startDate, plan.day - 1) : null;
  const isToday = currentDay !== null && plan !== undefined && plan.day === currentDay;

  if (state.isPending) {
    return (
      <div className="min-h-screen" style={{ backgroundColor: "var(--bg)" }}>
        <SafeAreaTopScrim backgroundColor="var(--bg)" />
        <main className="mx-auto max-w-3xl px-4 py-16 text-center">
          <p className="text-sm" style={{ color: "var(--dim)" }}>
            正在加载你的刷题进度…
          </p>
        </main>
      </div>
    );
  }

  if (state.error || !plan) {
    return (
      <div className="min-h-screen" style={{ backgroundColor: "var(--bg)" }}>
        <SafeAreaTopScrim backgroundColor="var(--bg)" />
        <main className="mx-auto max-w-3xl px-4 py-16 text-center">
          <p className="text-sm" style={{ color: "var(--text)" }}>
            进度加载失败。
          </p>
          <button
            type="button"
            onClick={() => void state.refetch()}
            className="mt-3 rounded-full px-4 text-sm font-semibold"
            style={{ backgroundColor: "var(--accent)", color: "#101216" }}
          >
            重试
          </button>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen" style={{ backgroundColor: "var(--bg)" }}>
      <SafeAreaTopScrim backgroundColor="var(--bg)" />
      <main className="mx-auto max-w-3xl px-4 pb-10">
        {/* overall + per-track progress */}
        <section className="pt-4">
          <div className="flex items-baseline justify-between gap-2">
            <p className="text-sm" style={{ color: "var(--dim)" }}>
              总进度（两单去重）
            </p>
            <p className="font-mono text-xl font-bold" style={{ color: "var(--text)" }}>
              {totalDone}
              <span style={{ color: "var(--dim)" }}> / {TOTAL_UNIQUE}</span>
            </p>
          </div>
          <div className="mt-2">
            <ProgressBar done={totalDone} total={TOTAL_UNIQUE} />
          </div>
          <div className="mt-3 grid grid-cols-2 gap-3">
            <div>
              <div className="flex items-baseline justify-between">
                <p className="text-xs" style={{ color: "var(--dim)" }}>
                  NeetCode 150
                </p>
                <p className="font-mono text-sm" style={{ color: "var(--text)" }}>
                  {neetDone}/150
                </p>
              </div>
              <div className="mt-1">
                <ProgressBar done={neetDone} total={150} />
              </div>
            </div>
            <div>
              <div className="flex items-baseline justify-between">
                <p className="text-xs" style={{ color: "var(--dim)" }}>
                  Top Interview 150
                </p>
                <p className="font-mono text-sm" style={{ color: "var(--text)" }}>
                  {topDone}/150
                </p>
              </div>
              <div className="mt-1">
                <ProgressBar done={topDone} total={150} />
              </div>
            </div>
          </div>
          <p className="mt-2 text-xs" style={{ color: "var(--dim)" }}>
            两单共有 {SHARED_TOTAL} 题：在任一轨道打勾，另一轨道自动同步完成。待复习{" "}
            {reviewList.length} 题。
          </p>
        </section>

        {/* start date */}
        <section
          className="mt-3 rounded-[var(--radius)] border px-4 py-3"
          style={{ borderColor: "var(--border)", backgroundColor: "var(--surface)" }}
        >
          {editingStart ? (
            <div className="flex flex-wrap items-center gap-2">
              <label className="text-sm" htmlFor="start-date-input" style={{ color: "var(--text)" }}>
                开始日期
              </label>
              <input
                id="start-date-input"
                aria-label="开始日期"
                type="date"
                value={startInput}
                onChange={(e) => setStartInput(e.target.value)}
                className="rounded-lg border px-2 py-1 text-sm"
                style={{
                  borderColor: "var(--border)",
                  backgroundColor: "var(--surface-alt)",
                  color: "var(--text)",
                }}
              />
              <button
                type="button"
                disabled={!/^\d{4}-\d{2}-\d{2}$/.test(startInput) || startMut.isPending}
                onClick={() => startMut.mutate({ startDate: startInput })}
                className="rounded-full px-4 text-sm font-semibold disabled:opacity-40"
                style={{ backgroundColor: "var(--accent)", color: "#101216" }}
              >
                保存
              </button>
              <button
                type="button"
                onClick={() => setEditingStart(false)}
                className="px-2 text-sm"
                style={{ color: "var(--dim)" }}
              >
                取消
              </button>
              {startDate !== null ? (
                <button
                  type="button"
                  onClick={() => startMut.mutate({ startDate: null })}
                  className="px-2 text-sm"
                  style={{ color: "var(--hard)" }}
                >
                  清除
                </button>
              ) : null}
            </div>
          ) : startDate === null ? (
            <div className="flex flex-wrap items-center gap-2">
              <p className="flex-1 text-sm" style={{ color: "var(--text)" }}>
                还没设定开始日期。设定后，「今日」会自动定位到计划的第几天（共{" "}
                {TOTAL_DAYS} 天，约 14 周）。
              </p>
              <button
                type="button"
                onClick={() => {
                  setStartInput(todayStr);
                  setEditingStart(true);
                }}
                className="rounded-full px-4 text-sm font-semibold"
                style={{ backgroundColor: "var(--accent)", color: "#101216" }}
              >
                设定开始日期
              </button>
            </div>
          ) : (
            <div className="flex flex-wrap items-center gap-2">
              <p className="flex-1 font-mono text-sm" style={{ color: "var(--text)" }}>
                {currentDay !== null && currentDay < 1
                  ? `计划将于 ${fmtDate(startDate)} 开始`
                  : currentDay !== null && currentDay > TOTAL_DAYS
                    ? `计划周期已结束（${TOTAL_DAYS} 天）· 开始于 ${fmtDate(startDate)}`
                    : `第 ${currentDay} / ${TOTAL_DAYS} 天 · 开始于 ${fmtDate(startDate)}`}
              </p>
              <button
                type="button"
                onClick={() => {
                  setStartInput(startDate);
                  setEditingStart(true);
                }}
                className="px-2 text-sm"
                style={{ color: "var(--accent-strong)" }}
              >
                修改
              </button>
            </div>
          )}
        </section>

        {saveError ? (
          <p
            role="alert"
            className="mt-3 rounded-lg px-3 py-2 text-sm"
            style={{ backgroundColor: "var(--accent-soft)", color: "var(--hard)" }}
          >
            {saveError}
          </p>
        ) : null}

        {/* tabs */}
        <nav className="mt-4 flex flex-wrap gap-1" aria-label="分区">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              aria-pressed={tab === t.id}
              onClick={() => setTab(t.id)}
              className="shrink-0 rounded-full px-3.5 text-sm"
              style={{
                backgroundColor: tab === t.id ? "var(--accent)" : "var(--surface-alt)",
                color: tab === t.id ? "#101216" : "var(--text)",
                fontWeight: tab === t.id ? 700 : 400,
              }}
            >
              {t.label}
            </button>
          ))}
        </nav>

        <div className="mt-4">
          {tab === "today" ? (
            <TodayView
              plan={plan}
              dateStr={planDate}
              isToday={isToday}
              onPrev={() => setViewDay(Math.max(1, plan.day - 1))}
              onNext={() => setViewDay(Math.min(TOTAL_DAYS, plan.day + 1))}
              onJump={(d) => setViewDay(d)}
              onGoAi={() => setTab("ai")}
              reviewList={reviewList}
              flags={flags}
              onToggleDone={toggleDone}
              onToggleReview={toggleReview}
            />
          ) : tab === "neet" || tab === "top" ? (
            <TrackView
              track={tab}
              flags={flags}
              onToggleDone={toggleDone}
              onToggleReview={toggleReview}
            />
          ) : tab === "plan" ? (
            <PlanView />
          ) : (
            <AiView aiDone={aiDone} onToggleAi={toggleAi} />
          )}
        </div>

        {currentDay !== null && viewDay !== null && !isToday ? (
          <button
            type="button"
            onClick={() => setViewDay(null)}
            className="mt-4 w-full rounded-full py-2 text-sm font-semibold"
            style={{ backgroundColor: "var(--surface-alt)", color: "var(--text)" }}
          >
            回到今天（第 {Math.min(Math.max(currentDay, 1), TOTAL_DAYS)} 天）
          </button>
        ) : null}
      </main>
    </div>
  );
}
