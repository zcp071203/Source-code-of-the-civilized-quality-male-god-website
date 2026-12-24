# V2 改进说明

**版本**：V2 · 2026-12-24
**对比基线**：V1（2026-12-22，项目名 `shenzhi-home-2026`，已删除）
**线上地址**：<https://hc9156hc.pages.dev>

一句话概括：把 V1 从"能打开"整理成"可缓存、可维护、能被搜索引擎与 PWA 正确对待"的版本——资源内容哈希化、首页内联代码抽成模块、补上响应头与真实 404、装齐图标与清单。**没有删除 V1 的任何文件**，全部是新增与改写。

---

## 一、规模变化

| 指标 | V1 | V2 | 变化 |
| --- | --- | --- | --- |
| 源码文件数 | 422 | 487 | **+65** |
| 源码总字节 | 33,817,359 | 36,664,061 | +2,846,702（+8.4%） |
| 部署文件数 | 391 | 448 | +57 |
| 部署总字节 | 33,566,650 | 36,385,383 | +2,818,733（+8.4%） |
| 页面数 | 7 | 8 | +1（`404.html`） |
| 删除的文件 | — | **0** | 纯增量 |

体积上涨几乎全部来自新增的 53 个 webp 与 PWA 图标；V1 的 png / jpg 原图一张未删，所以 V2 里同一张图存在 webp 与原始两种格式（见"已知问题"第 2 条）。

## 二、按文件类型（源码口径）

| 类型 | V1（数量 / 字节） | V2（数量 / 字节） | 说明 |
| --- | --- | --- | --- |
| `.webp` | 214 / 1,886,318 | 267 / 4,863,806 | +53 个内容哈希化新图 |
| `.png` | 54 / 14,640,313 | 57 / 14,658,800 | +3（`icon-192`、`icon-512`、`apple-touch-icon`） |
| `.jpg` | 39 / 5,052,554 | 39 / 5,052,554 | 未动 |
| `.html` | 7 / 235,195 | 8 / 211,227 | **总字节 −10.2%**，且多了一个页面 |
| `.js` | 40 / 3,600,750 | 44 / 3,440,560 | **总字节 −4.5%**，且多了 4 个文件 |
| `.css` | 22 / 103,764 | 23 / 135,165 | +31,401，主要是新增 `js/home.css` |
| `.tsx` | 11 / 157,415 | 11 / 152,847 | 源码目录，构建产物才上线 |
| `.woff2` | 10 / 541,852 | 10 / 541,852 | 未动 |
| `.txt` | 8 / 31,903 | 8 / 33,296 | `使用说明.txt` 扩写 |
| `.py` | 1 / 4,619 | 1 / 5,588 | `serve.py` 增强 |
| `.json` | 5 / 37,504 | 5 / 37,660 | 微调 |
| `.glb` / `.mp3` | 1 / 1,460,252 · 1 / 6,056,878 | 同 | 未动 |
| `.ico` / `.webmanifest` / 无扩展名 | 0 / 0 / 1 | 1 / 1 / 2 | 新增 `favicon.ico`、`site.webmanifest`、`_headers` |

## 三、新增的 65 个文件

**部署与元数据（7）**

- `_headers`（1,580 B）—— Cloudflare Pages 响应头规则
- `404.html`（840 B）—— 自定义未找到页
- `site.webmanifest`（307 B）
- `favicon.ico`（3,647 B）、`apple-touch-icon.png`（3,182 B）、`icon-192.png`（3,454 B）、`icon-512.png`（11,851 B）

**首页模块（5）**

- `js/home.css`（31,709 B）
- `js/home.js`（2,661 B）
- `js/home-effects.js`（2,478 B）
- `js/friends.js`（1,217 B）
- `js/badge-lite.js`（4,569 B）

**内容哈希化图片（53）**

`images/` 根 13 个、`images/contact/` 7 个、`images/feedback/` 21 个、`images/game/` 12 个、`images/lanyard/` 2 个，命名形如：

```
images/logo.70caf0798b.webp
images/avatar.cc9d024396.webp
images/contact/wechat.de17230fa1.webp
images/feedback/client-14.6ab957da0a.webp
images/game/steam-2026.2d6a6f59bf.webp
images/lanyard/bili-avatar.aaf1aa4317.webp
```

## 四、改动最大的已有文件

| 文件 | V1 | V2 | 变化 |
| --- | --- | --- | --- |
| `js/badge.bundle.js` | 831,345 | 656,987 | **−174,358（−21.0%）** |
| `index.html` | 44,459 | 12,435 | **−32,024（−72.0%）** |
| `game.html` | 83,681 | 89,043 | +5,362 |
| `js/music.js` | 8,046 | 9,753 | +1,707 |
| `使用说明.txt` | 926 | 2,319 | +1,393 |
| `js/page-flip.js` | 8,617 | 9,889 | +1,272 |
| `serve.py` | 4,619 | 5,588 | +969 |
| `campus.html` | 62,525 | 63,249 | +724 |
| `js/music.css` | 6,254 | 6,947 | +693 |
| `join.html` / `online.html` / `music.html` / `feedback.html` | — | — | +425 / +271 / +254 / +180 |

其余 30 余个文件（`gallery-src/*.tsx`、`sling-src/*.tsx`、`sling-src/*.css`、`js/intro.js`、`js/feedback.js` 等）都是小幅增删，属于源码注释与结构整理。

## 五、逐项改进

### 1. 图片：webp 化 + 内容哈希命名

53 个被页面实际引用的图片改成 webp，文件名带 10 位内容哈希。意义在于缓存：配合下面的 `_headers`，图片可以设成 30 天强缓存而不会出现"换了图但访客还看旧图"——因为换图必然换文件名。

### 2. 响应头 `_headers`：安全头 + 分级缓存

```
/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
/images/*    Cache-Control: public, max-age=2592000, stale-while-revalidate=86400
/fonts/*     Cache-Control: public, max-age=31536000, immutable
/models/*    Cache-Control: public, max-age=604800
/audio/*     Cache-Control: public, max-age=604800
/js/*        Cache-Control: public, max-age=0, must-revalidate
/*.html 与 / /campus /feedback /game /index /join /music /online
             Cache-Control: public, max-age=0, must-revalidate
```

要点：HTML 与 `js/` 一律每次回源校验（改版立刻生效），图片与字体长缓存（重复访问几乎零流量），`nosniff` 与 `strict-origin-when-cross-origin` 是基础安全底线。文件头的注释还写明了维护约定：换图换字体时要改文件名。

### 3. 路由与 404：从"兜底回首页"改成"真 404"

- 全站站内链接去掉 `.html`：`campus`、`game`、`music`、`feedback`、`join`、`online`，回到首页用 `./?back=1`。
- 新增 `404.html`，任何未命中路径返回 **HTTP 404** 并渲染该页。

**这是对外可见的行为变化**：V1 用 `_redirects` 把 `/*` 200 重写到首页，错链接看起来"正常打开"；V2 不再带 `_redirects`，错链接明确报 404。已验证：

```
GET /                    → 200
GET /campus /online /feedback → 200
GET /no-such-page-zzz    → 404（渲染自定义 404 页）
```

若希望恢复"任何错链接回首页"，在部署目录加一行 `/*  /index.html  200` 即可，代价是 `404.html` 永远不会被用到。

### 4. PWA 与图标套装

`site.webmanifest` + 192/512 图标 + `apple-touch-icon` + `favicon.ico` + `hc-favicon.webp` + `hc-tab.svg`。把站点加到手机桌面会得到正确图标与应用名，而不是一张网页截图。

### 5. 首页重构：内联 → 模块，体积 −72%

V1 的 `index.html` 是 44 KB 的单文件，样式与脚本内联在页面里；V2 抽成外置：

```html
<link rel="stylesheet" href="js/home.css?v=7c3b1f5177">
<script defer src="js/home.js?v=fe163a4e49"></script>
```

结果是 `index.html` 从 44,459 B 降到 12,435 B（−72%），样式与脚本可被浏览器单独缓存（`?v=<hash>` 负责版本失效）。HTML 不再被 32 KB 的内联块撑大，首字节到首屏的解析负担明显减轻。

### 6. 3D 吊牌：轻量替身 + 主包瘦身

首页的 B 站名片吊牌需要 three.js。V2 新增 `js/badge-lite.js`（4,569 B）作为轻量版本，同时把主包 `js/badge.bundle.js` 从 831,345 B 压到 656,987 B（−21%），`js/lanyard.js`（49,870 B）保持独立。移动端与小屏可以直接走轻量路径，不必下载 three.js 全量。

### 7. 内容增补

`game.html` +5.3 KB（Steam 年度回顾与 152 款游戏库的补全）、`campus.html` / `join.html` / `online.html` / `music.html` / `feedback.html` 各有小幅增补，`使用说明.txt` 从 926 B 扩到 2,319 B，`serve.py` 从 4.6 KB 到 5.6 KB（本地预览的 MIME 与缓存处理更完整）。

---

## 六、已知问题（建议下一版处理）

### 1. 二维码裁剪规则在 webp 化后失效

`campus.html`、`join.html`、`online.html` 里各有一处 CSS 属性选择器：

```css
img.qr-img[src*="wechat.png"]{object-fit:cover;object-position:50% 61%}
```

图片已改成 `images/contact/wechat.de17230fa1.webp`，选择器不再匹配，二维码的裁切与位移规则不会生效，视觉上可能出现留白或被拉伸。修法只需把选择器改成 `[src*="wechat."]`。

### 2. 部署包里有约 19.6 MB 死重

57 个 png（14,658,800 B）+ 39 个 jpg（5,052,554 B）中，被页面与脚本引用的只有：

- `images/game/steam-2026.png`（`game.html` 里"查看 2026 年 Steam 回顾原图"的显式链接）
- 4 个 PWA 图标（`favicon.ico`、`icon-192.png`、`icon-512.png`、`apple-touch-icon.png`）

其余原图都已被 webp 替身取代，但仍在部署包里。清理后部署体积可从 36.4 MB 压到约 17 MB。**源码仓库保留原图是对的**（重新压 webp 需要原图），只需在打包上传前剔除。

### 3. `.pages.dev` 子域不可改名

Cloudflare 官方限制：`*.pages.dev` 子域创建后不能修改，只能删除项目重建。V1 的 `shenzhi-home-2026` 已按此方式删除，该子域随即回到公共池——理论上任何人可以抢注并冒充。若在意，可绑定自有域名（本账号下有 `HC9156HC.cn`，尚未绑定；`.cn` 在国内解析需先备案）。

### 4. 部署令牌与本地代理

wrangler 走 OAuth，访问令牌短期有效。刷新请求经过本机 `HTTP_PROXY/HTTPS_PROXY/ALL_PROXY = http://127.0.0.1:7890` 时会失败，报：

```
Your auth token has expired and could not be refreshed because the Cloudflare
auth server could not be reached.
```

实测清空这三个环境变量、让 wrangler 直连即可成功。部署脚本里应当显式清空。

### 5. `npx wrangler@latest` 会卡住

每次调用都要访问 registry 解析版本，实测长时间无响应（两次超过一分钟）。直接用 npx 缓存里的实例：

```
C:\Users\Administrator\AppData\Local\npm-cache\_npx\<hash>\node_modules\.bin\wrangler.cmd
```

---

## 七、复现与回滚

### 部署（Direct Upload）

```bat
set HTTP_PROXY=
set HTTPS_PROXY=
set ALL_PROXY=
"C:\Users\Administrator\AppData\Local\npm-cache\_npx\d77349f55c2be1c0\node_modules\.bin\wrangler.cmd" ^
  pages deploy "<待上传目录>" --project-name=hc9156hc --branch=main --commit-dirty=true
```

上传前剔除：`serve.py`、`*.cmd`、`*.txt`、`gallery-src/`、`sling-src/`、`手机预览-扫码打开.png`、`网站二维码.png`。剔除后 448 文件 / 36,385,383 B。

### 回滚到 V1

V1 的部署目录保留在本地（`C:\Users\Administrator\Desktop\deploy-site`，391 文件），用同一条 `pages deploy` 命令指向它即可回到 V1。注意 V1 目录里带了 `_redirects`，回滚后"错链接回首页"的行为会一并恢复。

### 上线校验清单

```
GET /            → 200，首页含"跳过 SKIP"、链接不带 .html
GET /campus      → 200
GET /feedback    → 200
GET /online      → 200
GET /no-such-xx  → 404，渲染 404.html
GET /images/logo.70caf0798b.webp → image/webp
```

---

## 八、附：本版没有做的事

- 没有引入构建工具（Vite / esbuild / PostCSS）。`gallery-src`、`sling-src` 仍是手工构建后把产物放进 `js/`，与 V1 相同。
- 没有做图片懒加载与 `srcset` 响应式图。`images/photowall/` 55 张与 `images/games/lib/` 152 张是首屏外的主要流量，加 `loading="lazy"` 与多尺寸 `srcset` 是下一步最大的性能空间。
- 没有加统计、没有加 CSP（`_headers` 目前只有 nosniff 与 referrer-policy）。若要加 CSP，注意页面里有内联样式与 three.js 的 canvas，需要逐个放开 `style-src` / `worker-src`。
- 客户反馈截图与微信 / QQ 二维码仍是公开资源，未加任何访问限制。
