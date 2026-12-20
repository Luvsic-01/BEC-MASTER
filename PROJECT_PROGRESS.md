# BEC MASTER 开发进度

更新时间：2026-12-20

## 当前阶段

第一阶段已完成，第二阶段基础架构已开始并通过静态类型检查。

## 已完成

- 已检查 Windows 工作区、终端和文件创建权限。
- 已安装用户级 Node.js 20，随后升级并确认 Node.js 24.22.1、npm 11.19.1 可用。
- 已确认 Git 可用；当前项目尚未绑定远程仓库。
- 已使用 `create-expo-app` 创建 Expo Router + TypeScript 项目。
- 已安装项目依赖和 `expo-sqlite`。
- 已建立四个底部导航页：首页、学习、报告、我的。
- 已建立首页学习计划、今日任务和学习模块数据结构。
- 已建立 SQLite 原生数据库初始化层，包含学习进度、词汇复习和学习时长表。
- 已做 `npx tsc --noEmit`，当前通过。
- 已做 `npx expo export --platform web`，当前通过；网页端采用数据库 Provider 兼容层，iPhone 原生端仍初始化 SQLite。

## 当前真实限制

- 目前是可运行的产品骨架，不是完整课程产品。词汇、语法、阅读、听力、写作、口语和 BEC 题库尚未完成，不能把现有页面称为完整功能。
- 当前首页的任务完成状态仍是课程种子数据，尚未接入点击后持久化；将在下一阶段接入 SQLite CRUD 和复习算法。
- npm audit 报告 3 个 moderate 依赖问题；没有执行 `npm audit fix --force`，避免破坏 Expo 版本组合。
- 本次未构建 IPA，也没有虚构 IPA 已生成。

## iOS 云构建事实核验

- Expo 当前 Free 计划页面显示每月包含 15 次 Android 和 15 次 iOS 构建，低优先级队列；实际额度和排队状态以 Expo 账号页面为准。
- EAS Build 可以使用 Expo 账号和 Free 计划；但为 iPhone 真机生成可安装的生产签名包，需要 Apple Developer Program 权限和签名凭据。
- Apple 官方当前显示 Apple Developer Program 为 99 美元/年。免费 Apple 账号可用于部分开发和测试能力，但不能替代发布/分发所需的会员签名资格。
- 因此，后续 IPA 构建前唯一需要用户决定的外部条件是：是否拥有 Apple Developer Program 账号。如果没有，不能承诺用完全免费的官方路径生成可长期安装的签名 IPA；不能擅自购买或开通。

## 下一步

1. 接入本地 SQLite 的任务完成、学习时长和报告统计。
2. 建立分级课程数据格式，先完成词汇、间隔复习、基础语法和句型最小可用模块。
3. 添加本地备份/恢复（JSON 文件导出和导入）。
4. 继续完成阅读、听力、写作、口语和 BEC 训练模块。
5. 完成测试后再安装 EAS CLI、登录 Expo，并在用户明确确认 Apple 账号条件后尝试 iOS 云构建。
