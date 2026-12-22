# BEC MASTER 开发进度

更新时间：2026-12-20

## 当前阶段

第一阶段、第二阶段、第三阶段已完成，第四阶段阅读、听力、写作和口语第一版已完成。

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
- 已将词库升级为 L1–L6 六级体系：每级 6 个真实、不重复的基础/通用/商务词汇，共 36 个初始词条。
- 每个词条已补充美式音标、英式音标、词性、中文释义、英文例句、中文例句翻译、常见搭配和相关派生词。
- 已增加数据库迁移逻辑：在已有数据库上新增字段并更新词库，不删除已有学习状态和学习记录。
- 词汇页面已支持 L1–L6 查看、单词搜索、按等级筛选、按未学习/今日复习/学习中/已掌握/收藏筛选。
- 已增加六级进度卡片，显示每级词条数、已掌握数量和学习进度基础数据。
- 单词详情已显示英美音标、例句翻译、派生词，并继续支持系统发音和学习反馈。
- 今日待复习筛选使用 SQLite 中的 `next_review_at`，不是页面临时状态。
- 已新增 `reading_materials`、`reading_attempts`、`listening_materials`、`listening_attempts` 四张 SQLite 表。
- 已导入 6 篇原创阅读材料和 6 段原创听力材料，每个 L1–L6 各 1 篇/段；当前明确是第一批验证材料，不是完整课程。
- 阅读材料包含英文正文、中文翻译、重点词汇和两道理解题，支持先阅读、答题、提交、查看答案和解析。
- 听力材料包含英文脚本、中文翻译、重点词汇和两道理解题，使用 iOS 系统合成语音并明确标注“非真人录音”。
- 听力页面支持播放、暂停、继续、重复播放和 0.7x/0.85x/1x/1.15x 语速选择。
- 阅读和听力重点词汇可以直接加入现有词汇收藏系统。
- 阅读/听力提交后保存答案、得分、总题数和完成时间到 SQLite；报告页显示两类练习次数和累计正确率。
- 已增加实际 SQLite 迁移测试，旧词汇学习状态不会因新增练习表而重置。
- 已新增 `writing_materials`、`writing_drafts`、`writing_attempts`、`speaking_materials`、`speaking_attempts` 五张 SQLite 表。
- 已导入 6 道原创写作练习和 6 道原创口语练习，每个 L1–L6 各 1 道；当前是第一批验证材料，不是完整课程。
- 写作已支持基础造句、日常邮件、商务邮件、报告和 BEC 强化提案；每题包含任务说明、写作提示、参考范文和自查要点。
- 写作答案支持保存草稿、继续编辑、提交后查看参考范文；提交记录和完成时间写入 SQLite，不使用 AI 自动评分。
- 口语已支持日常表达、商务情景和 BEC 强化题；包含英文题目、系统示范发音、准备倒计时和自评清单。
- 口语已接入 `expo-audio` SDK 58：请求麦克风权限、本地录音、回放和删除录音；录音使用 document 目录保存，拒绝权限时其他功能仍可使用。
- 报告页已增加写作练习次数和口语练习次数统计。

## 当前真实限制

- 目前仍不是完整课程产品。语法和 BEC 完整题库尚未完成；阅读、听力、写作和口语目前各只有 6 个用于验证流程的原创材料。
- 首页今日任务仍是课程计划种子数据，尚未接入任务点击后的 SQLite 持久化。
- npm audit 报告 3 个 moderate 依赖问题；没有执行 `npm audit fix --force`，避免破坏 Expo 版本组合。
- `expo lint` 首次运行补充了 ESLint 配置；当前 lint 通过。npm audit 在新增 lint 工具后报告 14 个依赖问题（2 moderate、12 high），未执行强制修复，避免破坏 Expo 版本组合。
- 本次未构建 IPA，也没有虚构 IPA 已生成。
- Windows 未实际验证 iPhone 的麦克风系统弹窗、录音硬件、回放听感、删除文件和拒绝权限后的真机行为；这些需要 iPhone 真机或 iOS 模拟器环境。

## iOS 云构建事实核验

- Expo 当前 Free 计划页面显示每月包含 15 次 Android 和 15 次 iOS 构建，低优先级队列；实际额度和排队状态以 Expo 账号页面为准。
- EAS Build 可以使用 Expo 账号和 Free 计划；但为 iPhone 真机生成可安装的生产签名包，需要 Apple Developer Program 权限和签名凭据。
- Apple 官方当前显示 Apple Developer Program 为 99 美元/年。免费 Apple 账号可用于部分开发和测试能力，但不能替代发布/分发所需的会员签名资格。
- 因此，后续 IPA 构建前唯一需要用户决定的外部条件是：是否拥有 Apple Developer Program 账号。如果没有，不能承诺用完全免费的官方路径生成可长期安装的签名 IPA；不能擅自购买或开通。

## 下一步

1. 将首页今日任务和学习时长接入 SQLite，并扩展报告统计。
2. 增加词汇学习卡片模式、批量复习队列和更完整的间隔复习规则。
3. 扩充阅读和听力材料，在人工检查后再导入更多内容。
4. 完成基础语法和句型最小可用模块。
5. 添加本地备份/恢复（JSON 文件导出和导入）。
6. 继续扩充写作和口语材料，在人工检查后再导入更多内容。
7. 完成语法和 BEC 训练模块。
8. 完成测试后再安装 EAS CLI、登录 Expo，并在用户明确确认 Apple 账号条件后尝试 iOS 云构建。

## 第五阶段：BEC Vantage 专项训练和模拟考试（已完成本阶段）

- 已新增考试中心入口，提供阅读、听力、写作、口语四科专项入口，复用现有离线模块。
- 已新增 `exam_papers`、`exam_drafts`、`exam_attempts` 三张 SQLite 表；样卷、草稿、答题和提交记录均保存到本地数据库。
- 已导入 1 套原创缩减版 BEC Vantage 商务场景练习样卷：阅读 2 篇、听力 2 段、写作 1 题、口语 1 题；材料复用现有首批材料，不复制官方真题。
- 模拟流程支持考试说明、题量/建议用时、计时、逐题答题、离开后草稿恢复、提交、阅读/听力客观题自动判分、错题解析、写作/口语参考答案与自评标准。
- 支持在结果页重做本次客观错题；写作和口语明确不使用 AI 自动评分。
- 报告页已增加模拟考试次数、客观题累计正确率和平均用时。
- Cambridge 官方考试结构已核对：四科各占 25%；阅读 1 小时/45 题，听力约 40 分钟/30 题，写作 45 分钟/2 部分，口语约 14 分钟/一对考生/3 部分。本应用样卷是缩减版内部练习，不代表官方完整题量、评分换算或考试成绩。

## 第五阶段测试

- `npx tsc --noEmit`：通过。
- `npx expo lint`：通过（使用已安装的 Node 24 运行环境；Node 20 会产生 Expo 版本警告）。
- `npx expo install --check`：通过，依赖版本符合 Expo SDK 58。
- `npx expo export --platform web`：通过，考试中心和模拟考试路由可打包。
- `npx tsx scripts/validate-vocabulary.ts`：使用 Node 24 显式运行通过；验证旧数据库迁移、考试表创建、1 套样卷种子、考试草稿/提交记录写入及关闭后重新打开的持久化。
- 未执行 EAS Build，未生成 IPA，未消耗云构建额度。

## 当前未验证项

- Windows 无法进行 iPhone 真机验证；麦克风、真实耳机听感、系统语音、录音回放/删除、权限弹窗以及 iOS 后台行为仍需 iPhone 真机或 iOS 模拟器验证。
- 当前样卷是流程验证用的缩减版，不是完整考试题量；写作和口语没有自动评分。

## 第六阶段：学习报告和本地备份恢复（已完成本阶段）

- 报告页已支持最近 7 天、最近 30 天和全部记录切换。
- 报告汇总 SQLite 中实际存在的词汇学习操作、当前词汇掌握进度、学习时长、阅读/听力次数与客观题正确率、写作次数、口语次数、模拟考试次数与客观题正确率。
- 写作和口语明确显示“无自动正确率评分”，不生成虚假分数；无记录时显示空状态。
- 新增 `app_settings` 表并写入默认学习设置，备份会包含设置、学习记录、收藏、复习计划、草稿和考试记录。
- 新增本地 JSON 备份导出：使用系统分享面板保存/发送备份文件；录音文件不包含在备份中，并在界面明确提示。
- 新增本地 JSON 备份恢复：检查应用标识、备份版本和表结构，展示记录范围，要求用户确认后恢复。
- 恢复使用 SQLite 事务；遇到损坏数据或写入失败会回滚，不留下部分恢复状态。

## 第六阶段测试

- `npx tsc --noEmit`：通过。
- `npx expo lint`：通过。
- `npx expo install --check`：通过；新增 `expo-document-picker` 和 `expo-sharing` 均为 Expo SDK 58 兼容版本。
- `npx expo export --platform web`：通过，报告和备份路由可打包。
- `npx expo config --type public`：通过，已确认 `expo-sharing` 配置；未创建或手动编辑 `ios/`、`android/`。
- `npx tsx scripts/validate-vocabulary.ts`：使用 Node 24 显式运行通过；验证备份数据构造、损坏文件拒绝、不兼容版本拒绝、恢复后记录一致、关闭并重开数据库后数据保留、失败恢复事务回滚。
- 未执行 EAS Build，未生成 IPA，未消耗云构建额度。

## 第六阶段待真机验证

- Windows 无法实际验证 iPhone 的系统文件选择器、分享面板、文件 App 保存/重新选择、应用杀后台后的 SQLite 恢复表现。
- Windows 无法验证 iPhone 真机录音文件是否按当前设计明确不随 JSON 备份复制；代码和界面已明确提示“不含录音”。

## 第七阶段：零付费 IPA 构建方案核实（已完成核实，未构建）

- 已核对当前项目使用 Expo SDK 58，未升级 SDK，未重写现有功能。
- 已核对 Expo 官方 Free 计划：包含每月 15 次 Android 和 15 次 iOS 构建，低优先级队列；这只是 Expo 云构建额度，不包含 Apple 的设备签名资格。
- 已核对 Expo 官方要求：iOS 真机 device build 需要可创建证书、Bundle ID/App ID 和 provisioning profile 的 Apple Developer 权限；EAS 可代管凭据，但不能替代 Apple Developer 资格。
- 已区分三个环节：云端编译可以由 Expo Free 计划发起；真实 iPhone 安装需要 Apple 签名；全能签只能对已有合法签名/可重新签名的应用包进行重新签名，不能把未签名 Simulator `.app` 变成可安装 iPhone 的 IPA。
- 已核对合法零付费路径：EAS 可生成无需 Apple 账号的 iOS Simulator 构建，但它是针对 `iphonesimulator` 的 `.app`/归档，不是物理 iPhone 的 IPA，不能满足本项目最终安装目标。
- 已补充 `ios.bundleIdentifier = com.becmaster.app`，并将应用显示名称改为 `BEC MASTER`、slug 改为 `bec-master`。Bundle Identifier 只是暂定值，真正构建前如果在 Apple 团队中冲突必须更换。
- 已新增 `eas.json`：`development-simulator` 仅用于未签名 Simulator 构建，`production` 作为未来设备/商店构建配置；本阶段没有执行构建命令。
- 当前结论：在“Windows + 不购买 Apple Developer Program + 不购买其他服务”的条件下，不能合法、可靠地生成可安装到真实 iPhone、再交给全能签使用的 IPA。可零付费生成的只有 Simulator 构建，不能替代 iPhone IPA。

## 第七阶段测试

- `npx tsc --noEmit`：通过。
- `npx expo lint`：通过。
- `npx expo install --check`：通过。
- `npx expo config --type public`：通过；已确认 Expo SDK 58、iOS Bundle Identifier、`expo-audio` 麦克风权限、`expo-sqlite`、`expo-sharing` 和 iOS 平台配置。
- 未执行 EAS/Expo Build、未登录 Expo、未登录 Apple、未创建付费资源、未生成 IPA。

## 第七阶段需要用户决定的下一步

- 若坚持真实 iPhone IPA，唯一必要的外部条件是拥有 Apple Developer Program 账号或获得合法授权的 Apple Developer 团队凭据；届时才可从 Windows 发起 EAS iOS device build。
- 在没有该条件前，不建议消耗 Expo 构建额度；当前项目配置已保存，可在条件满足后继续。

## 第七阶段补充核实：未签名 iphoneos 构建路线

- 三个概念已分开：`iphonesimulator` 构建面向模拟器且官方明确不签名；`iphoneos` 未签名构建面向真实设备架构但不能直接安装；签名分发还需要 Apple 证书、App ID/Bundle ID、provisioning profile 和设备/分发授权。
- Apple/Xcode 的技术资料和 Apple Developer 论坛技术支持显示，Xcode 可在构建设置中关闭代码签名（`CODE_SIGNING_ALLOWED=NO`、`CODE_SIGNING_REQUIRED=NO`）来完成未签名编译；这证明“编译 iphoneos 目标”和“签名安装”不是同一步，但这不是 Apple 面向最终分发的受支持安装流程。
- EAS/Expo 官方文档只明确提供不需要 Apple 凭据的 iOS Simulator profile（`ios.simulator: true`）；没有 documented 的 `eas.json` 选项把 iOS device build 切换成未签名 `iphoneos` artifact。EAS 的 iOS device build 文档要求 Apple Developer account。
- 已新增 `scripts/build-unsigned-ios.sh`：在 macOS/Xcode 环境中运行 Expo prebuild、CocoaPods、`xcodebuild -sdk iphoneos`，关闭代码签名，并把生成的 `.app` 放入 `Payload/` 打包成 `BEC-MASTER-unsigned-iphoneos.ipa`。脚本明确标注产物未签名，不宣称可安装。
- 已新增手动触发的 `.github/workflows/build-unsigned-ios.yml`，使用 GitHub-hosted `macos-15` runner 执行上述脚本并上传未签名 artifact；本阶段没有触发 workflow。
- GitHub 官方说明：标准 macOS runner 对公开仓库免费；私有仓库使用包含额度，超出额度可能计费或在没有付款方式时停止。因此要把 GitHub 路线作为“保证零付费”方案，必须接受将源代码放在公开仓库，并受 GitHub 使用政策和容量限制约束。
- 未签名 IPA 不能冒充可安装 IPA；全能签是否接受该具体产物、如何处理嵌套 Framework 签名和权限，必须由实际签名工具/设备验证，本项目没有做出兼容性承诺。

## 第七阶段补充测试

- `npx tsc --noEmit`：通过。
- `npx expo lint`：通过。
- `npx expo install --check`：通过。
- `npx expo config --type public`：通过。
- `npx tsx scripts/validate-vocabulary.ts`：通过；现有数据库/备份自动化测试未受构建配置影响。
- 未在 Windows 执行 `xcodebuild`、CocoaPods 或 GitHub workflow；没有 macOS/Xcode，因此未声称已真实生成未签名 `iphoneos` IPA。

## 私有 GitHub 仓库同步状态

- 已确认仓库地址为 `https://github.com/Luvsic-01/BEC-MASTER`，用户已确认可见性为 Private。
- 已完成本地敏感信息检查：当前文件和全部 Git 历史未发现常见密码、Token、私钥模式；未跟踪数据库、SQLite、录音或个人备份文件。
- 已安装 GitHub CLI 2.108.0；设备码登录接口超时，但 Windows Git Credential Manager 已通过浏览器完成 HTTPS 授权并成功推送。
- 已推送提交 `004bccd docs: verify private GitHub Actions cost limits`，远程 `master` 与本地提交一致。
- 未上传公开仓库，未添加付款方式，未触发 GitHub Actions 或其他云构建。

## 私有 GitHub Actions 零费用核实补充

- GitHub Free 个人账号的私有仓库包含每月 2,000 个标准 Actions 分钟，但官方同时以 `$12 USD` 月度 compute allowance 管理私有仓库使用。
- 标准 macOS runner 当前价格为 `$0.062/分钟`，因此 `$12` 大约只覆盖 193 个 macOS runner 分钟；2,000 分钟不能按 macOS 分钟直接理解。
- 超出包含额度后，如果账号没有有效付款方式，GitHub 官方说明会阻止继续使用；如果账号添加了付款方式，超出部分会按实际 runner 分钟计费。当前账号是否已有用量、剩余额度和付款方式，必须登录 GitHub 后才能核实。
- 现有 workflow 仍是 `workflow_dispatch` 手动触发，未自动运行；已增加 `timeout-minutes: 30`，单次最长 macOS runner 时间约为 `$1.86` 的计费价值，降低误触发风险，但无法替代“不要添加付款方式”和“先确认账户余量”。
- 私有仓库路线在“GitHub Free 个人账号、无付款方式、月度剩余额度足够、只手动触发一次”的条件下可以保持零实际支付；不能在未登录前保证当前账户一定有足够余额，也不能承诺 30 分钟内一定完成 Xcode 构建。
- 本次没有创建 GitHub 仓库、上传代码、登录账号或触发 workflow。

## 本次测试

- `npx tsc --noEmit`：通过。
- `npx expo install --check`：通过，依赖版本符合 Expo SDK 58。
- `npx expo config --type public`：通过，确认 iOS 平台和 `expo-sqlite` 配置存在。
- `npx expo export --platform web`：通过，路由、词汇详情页和网页兼容 Provider 均能打包。
- `npx tsx scripts/validate-vocabulary.ts`：通过，验证旧数据库迁移、36 个词条、六级分布、SQLite 读写、复习时间、旧学习状态保留和关闭后重新打开的数据持久化。
- 同一测试脚本已扩展验证阅读/听力表、每类 6 个材料、阅读/听力练习记录插入和关闭后重新打开的持久化。
- `npx expo lint`：通过。
- `npx expo install --check`：通过。
- `npx expo config --type public`：通过，确认 iOS 平台、Expo Router 和 SQLite 配置。
- Expo SDK 58 官方文档已核对；`expo-speech` 文档确认支持 iOS、播放、暂停、继续、停止和语速参数。Windows 未实际运行 iOS 真机或模拟器。
- Expo SDK 58 官方 `expo-audio` 和 `expo-file-system` 文档已核对；项目配置为仅申请麦克风权限，关闭后台录音和后台播放。
- `npx expo export --platform web`：通过，写作/口语路由和网页录音兼容提示均能打包。
- Windows 限制：没有 iPhone 真机/模拟器，未声称通过真实录音权限、录音回放和本地文件删除测试。
- 迁移测试使用 Node 24 内置 SQLite 在临时数据库文件中执行，测试结束后已清理临时文件。
- 未执行 EAS Build，未消耗云构建额度，未生成 IPA。

## 第八阶段：首次 iPhone 设备 IPA 构建核验（本次停止，未构建）

- 通过 Windows Git Credential Manager 进行了只读 GitHub API 检查；未输出或保存凭据。
- 已确认仓库 `Luvsic-01/BEC-MASTER` 仍为 Private，默认分支为 `master`。
- 已确认仓库 Actions 权限接口返回 `enabled: true`、允许的 Actions 为 `all`。
- 已确认远程仓库存在 `.github/workflows/build-unsigned-ios.yml` 文件；本地工作流仍配置为 `workflow_dispatch`、`macos-15`、`timeout-minutes: 30`，并上传 `build/unsigned-ios/BEC-MASTER-unsigned-iphoneos.ipa`。
- 已确认本地脚本包含 `xcodebuild -sdk iphoneos`、关闭代码签名、`Payload/*.app` 打包和 IPA 输出逻辑。
- 关键阻塞：GitHub Actions API 返回工作流总数为 0、运行记录为 0，且按工作流文件路径查询返回 404。也就是说，GitHub 当前尚未把远程文件登记为可手动触发的工作流；本次没有触发构建。
- 计费阻塞：当前凭据可以读取仓库和 Actions 权限，但 GitHub 公开 REST API 的个人 Actions 账单接口返回 404，无法从本地只读检查确认当前剩余额度、付款方式和超额计费开关。按照用户的零付费要求，本次未触发任何云构建。
- 未添加付款方式、未购买服务、未公开仓库、未修改业务代码、未消耗 Actions 构建额度、未生成 IPA。

## 第八阶段本次测试与待办

- 已通过本地静态检查：工作流存在、手动触发声明存在、runner 为 macOS、构建目标为 `iphoneos`、未签名参数存在、IPA 中 `Payload` 打包逻辑存在、30 分钟超时存在。
- Windows 无法运行 `xcodebuild`、CocoaPods、macOS runner 或检查最终 Mach-O 设备架构，因此没有声称已生成或验证真机 IPA。
- 下一步需要先在 GitHub 网页确认 Actions 页面已识别该 workflow，并在账户 Billing/Plans and usage 页面确认本月 Actions 余额和无付款方式；确认后再决定是否进行一次手动构建。

## 第八阶段：首次构建失败修复（本地已修复，未重跑）

- 第一次 GitHub Actions 运行 `50988144197` 失败于 Job `build` 的 `Build unsigned iphoneos archive` 步骤。
- 失败命令是 `pod install --deployment`；CocoaPods 报告 `There were changes to the podfile in deployment mode`。
- 原因是工作流先由 Expo Prebuild 临时生成 `ios` 目录，而项目不提交 `ios/` 和稳定的 `Podfile.lock`；deployment 模式拒绝生成的新增依赖。
- 已将 `scripts/build-unsigned-ios.sh` 改为普通 `pod install`，允许依赖安装完成后再进入 `xcodebuild`。
- 未修改业务代码、iOS 构建目标、签名参数、仓库可见性或工作流触发方式；未推送、未重跑 Actions、未消耗新的云构建额度。
