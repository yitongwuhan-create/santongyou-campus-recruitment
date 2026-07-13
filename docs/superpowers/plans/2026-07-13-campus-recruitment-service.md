# 三桶油校园招聘服务网站 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 彻底替换旧站，交付一个可搜索岗位、收藏、管理投递、练习题目并持久保存状态的响应式校园招聘服务网站。

**Architecture:** 使用 Next.js App Router 与 TypeScript 构建五个业务页面，共享一个客户端 `AppProvider` 管理收藏、投递、任务和练习状态，并同步至 localStorage。静态演示数据与纯计算函数保持独立，页面组件只消费类型化接口。

**Tech Stack:** Next.js、React、TypeScript、CSS、localStorage、Node test runner

## Global Constraints

- 彻底移除旧页面、API、登录、会员、支付、后台、爬虫、旧数据库代码和旧视觉资源。
- 不删除 `node_modules` 和构建工具链。
- 首版不接入真实账号、服务端数据库、真实岗位抓取、官方投递接口、支付、评论或推送。
- 所有公司和岗位内容标记为演示数据，不暗示官方隶属关系。
- 完整支持桌面与手机布局、键盘焦点、控件标签及非颜色状态表达。

---

### Task 1: 清理旧站并建立新应用骨架

**Files:**
- Delete: `src/app` 旧内容、`src/components` 旧内容、`src/lib` 旧业务内容、`prisma`
- Create: `src/app/layout.tsx`
- Create: `src/app/page.tsx`
- Create: `src/app/globals.css`
- Create: `src/components/site-shell.tsx`
- Modify: `package.json`

**Interfaces:**
- Produces: `SiteShell({ children }: { children: React.ReactNode })`
- Produces: CSS tokens `--paper`, `--ink`, `--accent`, `--line`, `--muted`

- [ ] **Step 1: 清点并删除旧业务文件**

用 PowerShell 列出目标的绝对路径，确认均位于 `site` 后，使用 `Remove-Item -LiteralPath` 清理旧业务目录；保留配置、依赖目录、文档和 `.superpowers`。

- [ ] **Step 2: 写应用壳测试**

创建 `src/components/site-shell.test.tsx`，断言导航文本包含“首页、岗位库、投递看板、备考中心、我的”。运行 `npm test -- site-shell`，预期因组件不存在失败。

- [ ] **Step 3: 实现根布局与导航**

实现暖米色主题、桌面顶部导航、移动底部导航和页脚免责声明；导航链接分别为 `/`、`/jobs`、`/pipeline`、`/practice`、`/profile`。

- [ ] **Step 4: 验证骨架**

运行 `npm test -- site-shell` 和 `npm run build`，预期测试及生产构建通过。

### Task 2: 建立类型、演示数据与纯筛选逻辑

**Files:**
- Create: `src/features/jobs/types.ts`
- Create: `src/features/jobs/data.ts`
- Create: `src/features/jobs/filter-jobs.ts`
- Test: `src/features/jobs/filter-jobs.test.ts`

**Interfaces:**
- Produces: `Job`, `Company`, `Education`, `PipelineStage`, `JobFilters`
- Produces: `filterJobs(jobs: Job[], filters: JobFilters): Job[]`
- Produces: `jobs: Job[]`，至少覆盖三家公司、六个地区和四类专业

- [ ] **Step 1: 写组合筛选失败测试**

测试关键词匹配岗位名或单位名，公司、地区、学历和专业类别使用交集语义；空条件返回全部数据。

- [ ] **Step 2: 运行测试确认失败**

运行 `npm test -- filter-jobs`，预期模块不存在或断言失败。

- [ ] **Step 3: 实现类型、数据和筛选函数**

`Job` 必须含 `id, title, company, unit, location, education, majorCategory, deadline, description, tags`；字符串比较使用 `trim().toLocaleLowerCase('zh-CN')`。

- [ ] **Step 4: 运行测试确认通过**

运行 `npm test -- filter-jobs`，预期全部通过。

### Task 3: 构建共享状态与本地持久化

**Files:**
- Create: `src/features/state/app-state.tsx`
- Create: `src/features/state/storage.ts`
- Test: `src/features/state/storage.test.ts`
- Modify: `src/app/layout.tsx`

**Interfaces:**
- Produces: `AppState { favorites: string[]; pipeline: Record<string, PipelineStage>; answers: AnswerRecord[]; completedTasks: string[] }`
- Produces: `loadState(): LoadResult`、`saveState(state: AppState): boolean`、`resetState(): void`
- Produces: `useAppState()`，暴露 `toggleFavorite`, `setPipelineStage`, `removeFromPipeline`, `recordAnswer`, `toggleTask`, `reset`

- [ ] **Step 1: 写存储失败测试**

覆盖有效 JSON 加载、损坏 JSON 回退默认值、版本不匹配恢复默认值、写入异常返回 `false`。

- [ ] **Step 2: 运行测试确认失败**

运行 `npm test -- storage`，预期模块不存在。

- [ ] **Step 3: 实现版本化存储与 Provider**

存储键固定为 `oil-campus-career:v1`；`LoadResult` 包含 `state` 与 `recovered`；Provider 在客户端挂载后加载并在状态变化时保存。

- [ ] **Step 4: 验证持久化逻辑**

运行 `npm test -- storage` 与 `npm run build`，预期通过且无 hydration 错误。

### Task 4: 实现首页与共享展示组件

**Files:**
- Create: `src/components/job-card.tsx`
- Create: `src/components/empty-state.tsx`
- Create: `src/components/progress-ring.tsx`
- Create: `src/features/home/home-page.tsx`
- Modify: `src/app/page.tsx`

**Interfaces:**
- Consumes: `jobs`, `useAppState()`
- Produces: `JobCard({ job, compact? })`
- Produces: 首页锚点与公司快捷查询链接 `/jobs?company=...`

- [ ] **Step 1: 写首页渲染测试**

断言主标题、三家公司、今日任务、临近截止岗位、备考进度与演示数据声明存在。

- [ ] **Step 2: 运行测试确认失败**

运行 `npm test -- home-page`，预期失败。

- [ ] **Step 3: 实现青年陪伴感首页**

使用纸张卡片、橙红操作按钮、手绘装饰、轻量进入动效；任务复选框可持久保存，岗位卡可收藏。

- [ ] **Step 4: 运行测试与构建**

运行 `npm test -- home-page` 和 `npm run build`，预期通过。

### Task 5: 实现岗位库与岗位详情

**Files:**
- Create: `src/app/jobs/page.tsx`
- Create: `src/app/jobs/[id]/page.tsx`
- Create: `src/features/jobs/jobs-page.tsx`
- Create: `src/features/jobs/job-detail.tsx`
- Test: `src/features/jobs/jobs-page.test.tsx`

**Interfaces:**
- Consumes: `filterJobs`, `jobs`, `toggleFavorite`, `setPipelineStage`
- Produces: URL 查询参数 `q, company, location, education, major`

- [ ] **Step 1: 写筛选交互与空状态测试**

覆盖关键词、组合筛选、清除条件、收藏按钮和加入“关注”阶段。

- [ ] **Step 2: 运行测试确认失败**

运行 `npm test -- jobs-page`，预期失败。

- [ ] **Step 3: 实现岗位库和详情**

筛选条件同步 URL；详情页展示职责、要求、标签、截止时间，并提供收藏与加入看板按钮。

- [ ] **Step 4: 运行测试与构建**

运行 `npm test -- jobs-page` 和 `npm run build`，预期通过。

### Task 6: 实现投递看板

**Files:**
- Create: `src/app/pipeline/page.tsx`
- Create: `src/features/pipeline/pipeline-page.tsx`
- Test: `src/features/pipeline/pipeline-page.test.tsx`

**Interfaces:**
- Consumes: `pipeline`, `setPipelineStage`, `removeFromPipeline`, `jobs`
- Produces: 五阶段可访问选择器与截止提醒

- [ ] **Step 1: 写阶段变更测试**

断言岗位按阶段分组、选择新阶段后移动、删除后消失、空看板显示岗位库入口。

- [ ] **Step 2: 运行测试确认失败**

运行 `npm test -- pipeline-page`，预期失败。

- [ ] **Step 3: 实现响应式看板**

桌面为五列，移动端为阶段分组列表；每张卡同时显示文字阶段标签，避免仅用颜色表达。

- [ ] **Step 4: 运行测试与构建**

运行 `npm test -- pipeline-page` 和 `npm run build`，预期通过。

### Task 7: 实现备考中心与答题反馈

**Files:**
- Create: `src/features/practice/types.ts`
- Create: `src/features/practice/data.ts`
- Create: `src/features/practice/scoring.ts`
- Create: `src/features/practice/practice-page.tsx`
- Create: `src/app/practice/page.tsx`
- Test: `src/features/practice/scoring.test.ts`

**Interfaces:**
- Produces: `Question`, `AnswerRecord`, `calculateStats(records): PracticeStats`
- Consumes: `recordAnswer`, `answers`

- [ ] **Step 1: 写统计失败测试**

覆盖总题数、正确率、分类正确率和空记录为零的结果。

- [ ] **Step 2: 运行测试确认失败**

运行 `npm test -- scoring`，预期失败。

- [ ] **Step 3: 实现题库与答题流程**

提供三类题目、四个选项、提交后正确性与解析、下一题按钮；提交前不显示答案，重复点击不重复记分。

- [ ] **Step 4: 运行测试与构建**

运行 `npm test -- scoring` 和 `npm run build`，预期通过。

### Task 8: 实现个人中心和数据恢复

**Files:**
- Create: `src/app/profile/page.tsx`
- Create: `src/features/profile/profile-page.tsx`
- Test: `src/features/profile/profile-page.test.tsx`

**Interfaces:**
- Consumes: 所有 `AppState` 字段、`jobs`、`calculateStats`、`reset`
- Produces: 简历完整度、收藏/投递/练习汇总、重置确认流程

- [ ] **Step 1: 写汇总与重置测试**

断言统计值来自共享状态；点击重置先显示确认，确认后恢复默认状态。

- [ ] **Step 2: 运行测试确认失败**

运行 `npm test -- profile-page`，预期失败。

- [ ] **Step 3: 实现个人中心**

展示简历 80% 演示进度、待完善项、收藏岗位、各投递阶段数量、练习统计和近期截止提醒。

- [ ] **Step 4: 运行测试与构建**

运行 `npm test -- profile-page` 和 `npm run build`，预期通过。

### Task 9: 全站视觉、响应式与最终验证

**Files:**
- Modify: `src/app/globals.css`
- Modify: 所有页面与共享组件
- Create: `design-qa.md`

**Interfaces:**
- Consumes: 前八项全部界面与状态接口
- Produces: 桌面和移动端验收记录

- [ ] **Step 1: 完成响应式与无障碍检查**

检查 1440×900、1024×768、390×844；验证键盘焦点、按钮标签、触控尺寸、文本对比度和无横向滚动。

- [ ] **Step 2: 完成关键用户流程**

依次执行：筛选岗位 → 收藏 → 加入关注 → 移至已投递 → 完成一道练习 → 刷新 → 在个人中心确认数据仍存在。

- [ ] **Step 3: 执行自动化验证**

运行 `npm test`、`npm run lint`、`npm run build`；预期全部退出码为 0。

- [ ] **Step 4: 记录验收结果**

在 `design-qa.md` 写明各视口、关键流程、异常状态和已知限制；不得保留阻断级问题。

## Self-Review Result

- 设计文档中的首页、岗位库、投递看板、备考中心、个人中心、持久化、异常状态、响应式、无障碍与旧站清理均有对应任务。
- 类型名称在任务间一致：`Job`、`JobFilters`、`PipelineStage`、`AnswerRecord`、`AppState`。
- 未保留 TBD、TODO 或未定义的后续实现占位。
