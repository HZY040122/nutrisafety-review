# 食品营养与安全学复习站

网址：https://hzy040122.github.io/nutrisafety-review/

和食品化学复习站同一套引擎：知识点（按现行考纲 21 个模块）、2026 真题、名解清单、题库、图解、专项练习、每日自测、错题本、模拟卷、检索和进度统计。

## 装到 iPad / iPhone 上
1. 用 Safari 打开上面的网址。
2. 点「分享」→「添加到主屏幕」→「添加」。
3. 联网时从主屏幕图标打开一次，侧栏底部显示「已可离线使用」就装好了。

## 安卓 App
下载：https://hzy040122.github.io/nutrisafety-review/android/NutriSafetyReview.apk （始终是最新版）
整个复习站打包在 App 里，断网可用；支持每日学习提醒，联网时自动检查新版本（读取 `android/latest.json`）。
App 由 FoodChem 仓库的 `nutrisafety-android` 文件夹打包，新版本直接覆盖安装，进度保留。

## 账号同步
和食品化学复习站共用同一个账号（Firebase 项目 foodchem），进度存在 `users/{uid}/courses/nutrisafety`，两门课分开保存。
第一次使用前需要在 Firebase 控制台的 Firestore 安全规则里允许读写这个子文档（规则见仓库里的 `firestore.rules`）。

## 内容来源
自己整理的营养学、安全学考纲笔记；2026 真题回忆版；名解清单（五份资料合并去重）；食品安全学题库；营养学选择题库（原题库无答案，答案由 Claude 补充，存疑的已标出）；《食品卫生学》笔记问答；《食品营养学》复习指导问答。
