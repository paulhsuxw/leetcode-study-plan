# Data Plan

## Context provenance
- `依据leetcode coding考察的不同方方面面，制定一个详细且可以实现的计划，每天或者每几天解决一个类型的问题，在可以控制的时间内，把leetcode上考察的各个类型全部过一遍` (verbatim user request; drives the category-by-category plan structure)
- `根据现有的ai面试的流程和考查方式，准备一部分ai面试的例题` (verbatim user request; drives the AI interview section)
- 范围变更（父代理转达的用户决定）：NeetCode 150 与 LeetCode 官方 Top Interview 150 两单都做，两个轨道；重叠 77 题去重后 223 题，共有题跨轨道同步完成并标注“两单共有”；第一阶段 NeetCode 150 按 10 周计划，第二阶段 Top 150 剩余 73 道新题约 4 周，总计约 14 周；顶部显示总进度 x/223 与两轨各自进度
- `题单以 NeetCode 150 为准（公开题单，2026 年 10 月核对全部 150 题均在 LeetCode 上线、难度标签与 LeetCode 当前一致）` (handed-off research report §一；全题单、18 类、难度、7 道 Premium 标记照录)
- Top Interview 150 全题单（23 类、150 题、难度）照录自更新后 research report §四；来源为 LeetCode 官方学习计划 leetcode.com/studyplan/top-interview-150/，经 GitHub 镜像核对：https://github.com/harshitgindra/LeetCode.TopInterview
- 双轨计划照录自 research report §五：第一阶段第 1–10 周 NeetCode 150（§二 10 周表）；第二阶段第 11–14 周按主题分组做 73 道新题（28 天，含最后 3 天全量复习 + 模拟面试）
- AI 面试专区（三种形态、各公司政策、三阶段流程、评分点、6 道例题、准备清单）全部来自 research report §三，来源 bool.dev、thita.ai、dev.to、techinterview.org（页面上标注来源）
- NeetCode 题单来源 URL（报告给出，页面作为出处链接）：https://github.com/ombharatiya/faang-coding-interview-questions/blob/HEAD/NeetCode-150.md
- 每题外链按报告规则生成：leetcode.com/problems/<标准 slug>；NeetCode 轨道另链 neetcode.io/practice，Top 150 轨道链官方学习计划入口

## Tested sources
### Handed-off research report (local file, updated version)
**Used by**: build-time content constants (both catalogs, both phase schedules, AI interview section) compiled into the client; no runtime fetch
**Test command**: `muse.read /home/hatch/workspace/research_notes/leetcode-plan-20261121/report.md`（含更新后的 §四、§五）
**Sample output**: NeetCode 150（18 类）+ Top Interview 150（23 类）完整题名与难度；10 周表；双轨阶段划分与第二阶段分组天数；AI 面试 landscape、三阶段、6 例题、清单
**Processing**: 两单按 LeetCode slug 逐题比对验证重叠：77 题共有、73 题为 Top 150 独有、去重共 223 题，与报告一致。进度以 slug 为全局主键存储，共有题在任一轨道打勾即两轨同步（同一行数据），并自动标注“两单共有”。第二阶段按报告分组排日：Array/String 新题 18 道/6 天、双指针+滑窗+矩阵+哈希 8/3、区间+栈+链表 8/3、二叉树三类 12/4、图+图BFS+回溯+分治+Kadane 9/3（报告括号写 8 新，按实际题单为 9，总数仍 73，每天 3 道）、二分+堆+位运算+数学 12/4、多维 DP 6/2、复习+模拟 3 天，合计 28 天；全程 98 天。第一阶段 70 天按原 10 周表逐日展开（每类题目均分到该类总天数，2–3 题/天）

## Long-term data behavior
- **Refresh policy**: none — catalogs and plan are fixed reference content from the research report; user progress is user-owned state in ctx.db, never overwritten by code
- **Growth**: progress rows only (one per unique problem touched, max 223; one per AI item, max ~11; one settings row)
- **Ordering**: NeetCode track in roadmap order; Top 150 track in official study-plan category order; progress keyed by problem slug (shared across tracks)
- **Time semantics**: plan day derived from a user-set start date (date-only, viewer-local); unset = plan browsable without calendar mapping until the user picks a start date

## Rejected approaches
- **Tried**: per-track progress rows
  **Why rejected**: the brief requires shared problems to sync across tracks; a single slug-keyed progress row makes sync automatic and impossible to diverge
- **Tried**: runtime fetching of LeetCode/NeetCode data
  **Why rejected**: no official public API for either list; the verified research report already carries both catalogs

Imagery not needed: this is a study-plan tracker whose content is problem titles, schedules, and checklists; there are no visual subjects to depict.
