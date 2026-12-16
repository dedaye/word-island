# 词灵岛 · Word Island

> **禁止商用，禁止二次修改与二次开发。** 允许个人非商业自学及组织内部免费使用原版备考。未经书面授权不得改编或对外再分发。详见 [LICENSE](./LICENSE)。

一款田园像素风英语单词游戏。和小精灵一起闯关、收集单词卡、经营农场。

![芽铃狐](assert/pets/buddy0.png) ![焰羽雀](assert/pets/buddy1.png) ![星潮鲸](assert/pets/buddy2.png) ![月绒兔](assert/pets/buddy3.png)

## 本地运行

下载并解压整个仓库，直接打开 `index.html`。无需安装任何依赖。也可以在项目根目录运行以下命令，再访问 <http://localhost:8000>。

```sh
python -m http.server 8000 --bind 127.0.0.1
```

进度保存在当前浏览器的 IndexedDB 中，首次启动会尝试迁移同站点旧版 localStorage 存档并保留原件。建议使用固定的本地服务器地址，通过地图下方「存档管理」导出备份。更换浏览器或站点地址不会自动同步存档。

## 第一次冒险

1. 在「萌芽草地」挑战对手。答对装备词可造成额外伤害。
2. 答对专属词族中的三个单词，到「精灵图鉴」进化伙伴。
3. 使用召唤券结识新伙伴，已获得的精灵会入住农场。
4. 练习单词收获草莓和木材。喂食提高亲密度，建造草莓田、木料棚和精灵小屋能提高收益。

## 项目结构

| 路径 | 用途 |
| --- | --- |
| index.html、src/main.js | 页面入口与启动，保留普通脚本以支持本地文件直接运行 |
| src/game/ | 原有 30 个对战词、4 个关卡、召唤和农场 |
| src/learning/ | 答题、复习、导师课程、场景技能与山海图鉴 |
| src/data/fieldbook.js | 8 组职场词汇和情景例句，前 33 行决定题目编号，禁止重排 |
| src/platform/ | 存档与离线注册 |
| src/styles/ | 基础、农场、移动端样式 |
| assert/ | pets 伙伴、farm 建筑、scenes 背景、legends 神兽图集 |
| scripts/build.py | 自动更新根目录 sw.js 缓存清单和指纹，输出 dist/WordIsland-2.3.html |
| tests/ | Node 规则测试和 Playwright 浏览器测试 |

运行 `python scripts/build.py` 后再发布。单文件版无需安装依赖。移动文件前先从旧版导出备份，在新版导入，确认进度后再清理旧文件。网页版请保留根目录的 sw.js 和 island.webmanifest 以及 src 和 assert 全部内容。

## 山海图鉴与场景技能

鹿蜀、旋龟、九尾狐、凤凰取材于[《山海经·南山经》](https://zh.wikisource.org/wiki/山海經/南山經)，像素美术由 AI 辅助生成。累计掌握 3、12、30、60 道不同题目后分别结缘，农场会显示神兽。它们提供全队被动加成，每只答对伤害 +1，不占原有 8 个伙伴槽位。奖励数值为游戏设定。

职场词库收录 500 个不同词条，按场景浏览。每个场景 33 道词义填空，其余词条用于查阅。掌握 3、12、24 题分别解锁对应伙伴的三个技能等级，每级答对伤害 +2。题干为原创练习，干扰项按规则从其他场景抽取，尚未逐题审校，不能用于估分。

## 新伙伴

![蜜糖蜂](assert/pets/buddy4.png) ![灯塔龟](assert/pets/buddy5.png) ![蘑菇刺猬](assert/pets/buddy6.png) ![雪绒鸮](assert/pets/buddy7.png)

| 精灵 | 进化形态 | 专属词族 |
| --- | --- | --- |
| 蜜糖蜂 | 金蕊蜂后 | sweet · sweetness · sweeten |
| 灯塔龟 | 远航巨龟 | sail · sailor · sailing |
| 蘑菇刺猬 | 秋林守卫 | collect · collector · collection |
| 雪绒鸮 | 霜羽夜鸮 | snow · snowy · snowfall |

## 托业短练开发版

从冒险地图选择「托业短练 · Part 5」。12 道基础样题、24 道精灵专属题和 264 道场景词义填空待独立审校，仅供体验。求助后答对会单独记录，重复挑战不会重复发放奖励。首答统计不换算托业分数。

## 浏览器测试

在独立 Python 环境执行以下命令。Playwright 仅用于测试。

```sh
python -m pip install playwright
python -m playwright install chromium
python tests/smoke.py
```

### 今日任务与复习

地图下方的「今日任务」可切换阅读或综合目标。两种目标目前都提供阅读 Part 5，共 300 道原创体验题（含 24 道随精灵解锁的课程题）。每天按本机自然日统计，优先复习到期题。首答错误或使用提示后，按 1、2、4、7、15 天间隔安排复习，独立答对推进一级，答错或求助重新开始。未保存复习日期的旧错题会直接进入到期队列。

每日完成 6 道不同的新题或到期题可得一张召唤券，题量不足时可自由复练，复练不发奖励。考点报告仅统计首答。用 Node.js 在项目根目录运行 `node tests/review.cjs` 验证排期和存档。

## 精灵专长

地图上的伙伴按钮、召唤结果、精灵图鉴和单词卡都可以打开专长页。未获得的伙伴可预览词卡，召唤后可进入三项练习。原有词族进化条件保留。

|伙伴|职场场景|词汇|语法|固定搭配|
|---|---|---|---|---|
|芽铃狐|销售增长|revenue|名词 growth|account for|
|焰羽雀|招聘入职|applicant|形容词 qualified|apply for|
|星潮鲸|差旅预订|itinerary|一般过去时|check in|
|月绒兔|会议安排|agenda|主谓一致|participate in|
|蜜糖蜂|客户服务|refund|副词 politely|respond to|
|灯塔龟|物流交付|shipment|过去时被动|on time|
|蘑菇刺猬|库存管理|inventory|比较级 fewer|out of stock|
|雪绒鸮|财务报销|receipt|动名词 submitting|eligible for|

每只伙伴的三项练习分别计星。首次独立答对或完成全部间隔复习时，伙伴加 1 点经验。满 3 星获得专长徽章和 1 张召唤券，独立于每日奖励。自由复练不发奖。新题为原创试用内容，需进一步教研审校。

## Android 11 及以上

目标环境为安装较新 Chrome 的 Android 11 及以上手机或平板。将静态文件部署在同一 HTTPS 目录，打开首页，首次联网等待资源缓存完成，之后可断网刷新。浏览器需允许 IndexedDB 和 Service Worker。可从浏览器菜单添加到主屏幕。此版本为网页，未提供原生 APK。清理站点数据会删除进度，换机前请导出存档。

每次更新资源后需重新运行打包脚本，发布后关闭旧标签页再打开。开发时可用 localhost。局域网普通 HTTP 不启用离线缓存。使用独立站点可避免同源多份游戏共享存档。

执行 `node tests/review.cjs`、`python tests/smoke.py` 和 `python tests/mobile.py`。可通过环境变量 CHROMIUM_PATH 指定 Chromium。移动测试在桌面 Chromium 模拟触屏、屏幕尺寸和 Android 浏览器标识，未覆盖真实设备系统返回键、后台回收和不同厂商浏览器。真机验收应另测冷启动、离线重开、备份文件选择、旋转屏幕和返回键。
