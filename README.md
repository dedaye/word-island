# 词灵岛 · Word Island

一款给忙碌的同事做托业阅读练习的像素农场游戏。用几分钟完成一轮短练，用答题收获养伙伴，第二天回来复习昨天没把握的题。

**[打开词灵岛](https://dedaye.github.io/word-island/)**　·　[当前游戏源码](https://github.com/dedaye/word-island/tree/feature/toeic-foundation)　·　[构建与下载](https://github.com/dedaye/word-island/actions/workflows/word-island.yml)

> **禁止商用、二次修改和二次开发。** 允许个人非商业自学、组织内部免费使用原版备考。完整条款见 [LICENSE](./LICENSE)。

## 第一次玩

1. 在地图底部打开「今日任务」。先复习到期题，再学新题。也可以直接点「托业短练 · Part 5」。
2. 完成 6 道不同的新题或到期题，当天获得 1 张召唤券。独立答对还能收获草莓和木材。自由复练不发奖。
3. 点「召唤」收集精灵。进入「精灵图鉴」打开课程，或到「精灵农场」喂食、建造。传统对战中的 30 个词和 4 个关卡单独保留。
4. 在「考点报告」看首次独立正确率。在地图点「题库进度」看内容建设进展，两者分别统计。

## v2.4 · 四只山海神兽

![鹿蜀、旋龟、九尾狐和凤凰](https://raw.githubusercontent.com/dedaye/word-island/feature/toeic-foundation/assert/legends/nanshan.png)

累计掌握不同题目即可结缘，无需消耗召唤券。已结缘的神兽会出现在农场，每只保留全队答对伤害 +1 的加成，另有独立的学习功能。

| 神兽 | 掌握门槛 | 使用方法 | 对学习记录的影响 |
| --- | ---: | --- | --- |
| 鹿蜀 · 行旅随行 | 3 题 | 答题时点「标线索」，高亮题干中的判断依据并解释 | 正式练习计求助 |
| 旋龟 · 静水护航 | 12 题 | 从「今日任务」或「山海图鉴」进入复习清单，查看每题还要复习几轮 | 提前练习不推进排期，到期正式作答才更新 |
| 九尾狐 · 青丘灵识 | 30 题 | 答题时点「辨一项」，排除一个错误选项并查看理由 | 正式练习计求助，同题重复点击只排除同一项 |
| 凤凰 · 丹穴和鸣 | 60 题 | 在解析页点「迁移练习」。基础和专属题换句再练，场景词看中文回忆英文 | 不改首答、奖励和复习时间，不增加题库计数 |

首次独立答对直接计入掌握。答错或求助后按 **1、2、4、7、15 天** 的间隔复习。每次到期独立答对推进一轮，完成五轮才计入掌握。再次答错或求助从 1 天重新开始。正式求助后刷新页面仍会保留求助标记。

神兽形象取材于[《山海经·南山经》](https://zh.wikisource.org/wiki/山海經/南山經)。技能、数值与解锁规则属于游戏设计，美术由 AI 辅助生成。

## 阅读 300 分备考 · 题库建设目标

| 内容 | 当前收录 | 建设目标 | 尚需补充 |
| --- | ---: | ---: | ---: |
| 职场词汇 | 500 词 | 3,000 词 | 2,500 词 |
| Part 5 句子填空 | 300 题 | 1,000 题 | 700 题 |
| Part 6 篇章填空 | 0 篇 | 100 篇 | 100 篇 |
| Part 7 阅读理解 | 0 组 | 200 组 | 200 组 |
| 完整阅读模拟卷 | 0 套 | 10 套 | 10 套 |

目前可练 Part 5。300 题包含 12 道基础题、24 道随伙伴解锁的专属题、264 道场景词义填空。场景题干为原创，干扰项按规则选取，仍需教研审校。词汇按不同词条统计，题目按唯一编号统计。模拟卷计划每套 100 题、75 分钟，单独统计。复练与凤凰变式不重复计数。

可选择「阅读 ≥300」或「听读 ≥650 且口语 ≥130」作为学习目标。听力、口语、Part 6、Part 7 和整卷模考尚未上线。练习正确率不能换算成官方成绩。

## 八个职场场景

| 伙伴 | 场景 | 专属搭配 |
| --- | --- | --- |
| 芽铃狐 | 销售增长 | account for |
| 焰羽雀 | 招聘入职 | apply for |
| 星潮鲸 | 差旅预订 | check in |
| 月绒兔 | 会议安排 | participate in |
| 蜜糖蜂 | 客户服务 | respond to |
| 灯塔龟 | 物流交付 | on time |
| 蘑菇刺猬 | 库存管理 | out of stock |
| 雪绒鸮 | 财务报销 | eligible for |

每只精灵有词汇、语法和固定搭配三项专长，各加 1 点经验，集齐三颗星再得 1 张召唤券。「职场词库」每个场景有 33 道练习，掌握 3、12、24 题时各增加 2 点对应伙伴的答对伤害。

## 手机安装、离线与存档

- 面向 Android 11 及以上的较新 Chrome。打开在线版，点安装按钮并确认。未显示安装按钮时可查看浏览器菜单中的「添加到主屏幕」。部分浏览器只支持快捷方式。
- 首次联网等待「离线资源已就绪」后再断网。已安装的独立窗口会隐藏安装入口。手机单文件 HTML 也可独立使用，无需安装 APK。
- 进度存储在当前浏览器的 IndexedDB。更换设备、清理站点数据或从下载文件切换到在线版前，请在「存档管理」中导出 JSON，再在目标环境导入。首次启动尝试迁移同站点旧版 localStorage 数据。

## 开发与发布

默认分支 main 保存发布工作流。v2.4 游戏与以下命令使用 **feature/toeic-foundation** 分支。请先切换分支再下载源码。使用 Node.js 22 和 Python 3.12 在项目根目录运行。

```sh
git switch feature/toeic-foundation
python scripts/build.py
python -m http.server 8000 --bind 127.0.0.1
```

访问 <http://localhost:8000/>。打包脚本更新 sw.js 缓存清单与版本，并生成 dist/WordIsland-2.4.html。测试可使用环境变量 CHROMIUM_PATH 指定 Chromium。

```sh
node tests/review.cjs
python -m pip install playwright==1.55.0
python -m playwright install chromium
python tests/smoke.py
python tests/mobile.py
python tests/legends.py
python tests/guardians.py
python tests/install.py
```

| 目录 | 职责 |
| --- | --- |
| src/game、src/learning | 对战、农场、课程、神兽辅助、复习与统计 |
| src/data | 场景词库和凤凰变式。已有题号与选项顺序影响旧存档，须保持稳定 |
| src/platform、src/styles | 存档、安装、离线与移动样式 |
| assert | 伙伴、神兽、建筑、背景与应用图标 |
| scripts、tests | 打包、图标生成、规则测试与浏览器回归 |

维护者在 [Actions](https://github.com/dedaye/word-island/actions/workflows/word-island.yml) 选择 **Run workflow**，分支保持 main。工作流读取游戏分支，执行构建和测试。勾选 publish 会发布到 Pages，取消勾选仅构建。成功后可在 Artifacts 下载 WordIsland-mobile，保留 14 天。修改 main 的工作流文件也会触发发布，仅提交游戏分支不会自动上线。移动端自动化测试采用 Chromium 触屏模拟，实际设备仍需单独验收。
