# BEC MASTER 开发进度

更新时间：2026-12-20

## 当前阶段

第一阶段已完成，第二阶段基础架构和第一版词汇学习模块已完成。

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
- 已安装 `expo-speech`，用于调用 iPhone 系统英语语音，不依赖网络或付费 API。
- 已建立真实词汇表 `vocabulary`、词汇状态表 `vocabulary_progress` 和学习记录表 `learning_records`。
- 已加入 28 个基础英语和商务英语词汇，包含等级、音标、词性、中文释义、例句、搭配和主题。
- 已实现 SQLite 种子数据：首次打开数据库自动写入词库和每个单词的初始状态，重复启动不会重复插入。
- 已实现词汇列表、搜索、等级筛选、状态筛选和本地统计。
- 已实现单词详情、系统发音、例句发音、认识/不认识/模糊/收藏四种操作。
- 已实现基础间隔复习：认识延长间隔，模糊次日复习，不认识立即复习，并写入 `learning_records`。
- 首页已显示词汇掌握进度和今日待复习数量。

## 当前真实限制

- 目前仍不是完整课程产品。语法、阅读、听力、写作、口语和 BEC 题库尚未完成。
- 首页今日任务仍是课程计划种子数据，尚未接入任务点击后的 SQLite 持久化。
- npm audit 报告 3 个 moderate 依赖问题；没有执行 `npm audit fix --force`，避免破坏 Expo 版本组合。
- 本次未构建 IPA，也没有虚构 IPA 已生成。

## iOS 云构建事实核验

- Expo 当前 Free 计划页面显示每月包含 15 次 Android 和 15 次 iOS 构建，低优先级队列；实际额度和排队状态以 Expo 账号页面为准。
- EAS Build 可以使用 Expo 账号和 Free 计划；但为 iPhone 真机生成可安装的生产签名包，需要 Apple Developer Program 权限和签名凭据。
- Apple 官方当前显示 Apple Developer Program 为 99 美元/年。免费 Apple 账号可用于部分开发和测试能力，但不能替代发布/分发所需的会员签名资格。
- 因此，后续 IPA 构建前唯一需要用户决定的外部条件是：是否拥有 Apple Developer Program 账号。如果没有，不能承诺用完全免费的官方路径生成可长期安装的签名 IPA；不能擅自购买或开通。

## 下一步

1. 将首页今日任务和学习报告接入 SQLite，记录完成状态和学习时长。
2. 增加词汇学习卡片模式、批量复习队列和更完整的间隔复习规则。
3. 完成基础语法和句型最小可用模块。
4. 添加本地备份/恢复（JSON 文件导出和导入）。
5. 继续完成阅读、听力、写作、口语和 BEC 训练模块。
6. 完成测试后再安装 EAS CLI、登录 Expo，并在用户明确确认 Apple 账号条件后尝试 iOS 云构建。

## 本次测试

- `npx tsc --noEmit`：通过。
- `npx expo install --check`：通过，依赖版本符合 Expo SDK 58。
- `npx expo config --type public`：通过，确认 iOS 平台和 `expo-sqlite` 配置存在。
- `npx expo export --platform web`：通过，路由、词汇详情页和网页兼容 Provider 均能打包。
- 未执行 EAS Build，未消耗云构建额度，未生成 IPA。
