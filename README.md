# 词灵岛 · Word Island

一款田园像素风英语单词游戏。和小精灵一起闯关、收集单词卡、经营农场。

![芽铃狐](buddy0.png) ![焰羽雀](buddy1.png) ![星潮鲸](buddy2.png) ![月绒兔](buddy3.png)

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

| 文件 | 用途 |
| --- | --- |
| index.html | 页面入口、导航、基础样式 |
| game.js | 词库、回合制对战、召唤、图鉴、存档 |
| farm.js 和 farm.css | 农场互动、建造、练习和样式 |
| map.webp 和 farm.webp | 冒险地图与农场背景 |
| p*.webp、buddy*.png、house*.png | 卡面、精灵和建筑素材 |

当前原型含 8 只精灵、30 个单词和 4 个关卡。进化形态使用变色效果。游戏美术由 AI 辅助生成。

## 新伙伴

![蜜糖蜂](buddy4.png) ![灯塔龟](buddy5.png) ![蘑菇刺猬](buddy6.png) ![雪绒鸮](buddy7.png)

| 精灵 | 进化形态 | 专属词族 |
| --- | --- | --- |
| 蜜糖蜂 | 金蕊蜂后 | sweet · sweetness · sweeten |
| 灯塔龟 | 远航巨龟 | sail · sailor · sailing |
| 蘑菇刺猬 | 秋林守卫 | collect · collector · collection |
| 雪绒鸮 | 霜羽夜鸮 | snow · snowy · snowfall |

## 托业短练开发版

从冒险地图选择「托业短练 · Part 5」。6 道原创样题待独立审校，仅供体验。求助后答对会单独记录，重复挑战不会重复发放奖励。首答统计不换算托业分数。

## 浏览器测试

在独立 Python 环境执行以下命令。Playwright 仅用于测试。

```sh
python -m pip install playwright
python -m playwright install chromium
python tests/smoke.py
```
