# LeetCode 刷题计划（LeetCode Study Plan）

一个个人刷题计划 Web 应用：把 LeetCode coding 面试考察的各个类型系统地过一遍，按天推进、打勾记录进度，并附带 AI 面试准备专区。

## 这是什么

双轨题单计划：

- **第一阶段（第 1–10 周）**：NeetCode 150，18 个类别，按 roadmap 顺序逐类攻克，每天 2–3 题。
- **第二阶段（第 11–14 周）**：LeetCode 官方 Top Interview 150 中与 NeetCode 不重叠的 73 道新题，按主题分组，每天约 3 题，最后 3 天全量复习 + 模拟面试。
- 两单重叠 77 题，去重后共 **223 题**，全程约 **98 天（14 周）**。共有题在任一轨道打勾，两轨进度自动同步，并标注"两单共有"。
- 顶部显示总进度 x/223 与两轨各自进度。

另外包含 **AI 面试专区**：AI-assisted 面试（考生用 AI）、AI 面试官、各公司政策分档、三阶段流程（分解问题 → AI 辅助实现 → 答辩与复查）、6 道例题和准备清单。

每道题都链到 LeetCode 原题；NeetCode 轨道另链 neetcode.io 练习页，Top 150 轨道链官方学习计划入口。

## 怎么使用

1. 打开应用，设定计划开始日期（不设也可以先浏览全部计划）。
2. 按当天排期做题：点题名跳到 LeetCode 做题，做完回来打勾。
3. 进度按题目 slug 全局存储，共有题两轨同步，不会重复计数。
4. 跟不上或超前都可以——排期是参考，进度条只认打勾数。
5. AI 面试专区按清单逐项准备，例题可反复练。

### 本地运行（开发者）

技术栈：TypeScript + React 前端、Bun 运行时、SQLite（Drizzle ORM）。

```bash
bun install
bun run typecheck
```

> 本仓库是 Muse Space 应用的源码快照，完整运行依赖 Muse Space 运行时（`space.json` 为其配置）；单独 clone 后可阅读全部计划数据（`client/src/data.ts`）与前后端逻辑。

## 参考资料

- **NeetCode 150** 题单（18 类、150 题、难度与 Premium 标记）：https://github.com/ombharatiya/faang-coding-interview-questions/blob/HEAD/NeetCode-150.md ，练习入口 https://neetcode.io/practice
- **LeetCode Top Interview 150** 官方学习计划（23 类、150 题）：https://leetcode.com/studyplan/top-interview-150/ ，经 GitHub 镜像核对：https://github.com/harshitgindra/LeetCode.TopInterview
- **AI 面试**部分资料来源：bool.dev、thita.ai、dev.to、techinterview.org（应用内页面标注了出处）
- 题单于 2026 年 10 月核对：全部题目均在 LeetCode 上线，难度标签与 LeetCode 当前一致。

## 预期目标

- 14 周内系统过完 LeetCode 面试考察的全部主要类型（数组/哈希、双指针、滑窗、栈、二分、链表、树、堆、回溯、图、DP、贪心、区间、数学、位运算等），不留盲区。
- 223 题全部做过至少一遍，共有题（两单都收录的高频题）自然获得双倍权重。
- 最后 3 天全量复习 + 模拟面试，把"做过"变成"限时能做出来"。
- 同步准备 AI 面试新形态：会分解问题、会用 AI 辅助实现、能答辩和复查 AI 生成的代码。
