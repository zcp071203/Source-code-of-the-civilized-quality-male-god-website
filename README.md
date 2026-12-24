# 文明素质男神之家 · 站点源码

个人服务站点的完整前端源码：纯静态，没有后端、没有构建步骤，HTML / CSS / JS / 图片直接上线。

| 项目 | 值 |
| --- | --- |
| 线上地址 | <https://hc9156hc.pages.dev> |
| 托管 | Cloudflare Pages（Direct Upload，项目名 `hc9156hc`，production 分支 `main`） |
| 当前版本 | **V2**（2026-12-24） |
| 页面数 | 8（含 404） |
| 源码体积 | 487 个文件 / 36,664,061 字节（约 34.9 MiB） |
| 语言 | 简体中文 |

V2 相对 V1 的改动逐条写在 [docs/V2-IMPROVEMENTS.md](docs/V2-IMPROVEMENTS.md)。

---

## 页面

| 文件 | 线上路径 | 内容 |
| --- | --- | --- |
| `index.html` | `/` | 首页：主视觉、服务入口、3D 吊牌名片 |
| `campus.html` | `/campus` | 服务中心：四组完整价目 |
| `game.html` | `/game` | 游戏之家：五年 Steam 回顾、152 款游戏库 |
| `music.html` | `/music` | 音乐播放页（`audio/juicy.mp3`） |
| `feedback.html` | `/feedback` | 客户与合作伙伴反馈截图墙 |
| `join.html` | `/join` | 联系方式：微信 / QQ / B 站二维码 |
| `online.html` | `/online` | 全国高校远程协助服务页 |
| `404.html` | 任意未命中的路径 | 自定义 404 |

站内链接一律不带 `.html` 后缀，由 Cloudflare Pages 的 pretty URL 规则映射到同名 `.html` 文件。

## 目录结构

```
.
├── index.html campus.html game.html music.html feedback.html
├── join.html online.html 404.html
├── _headers                  Cloudflare Pages 响应头规则（安全头 + 分级缓存）
├── site.webmanifest          PWA 清单
├── favicon.ico  apple-touch-icon.png  icon-192.png  icon-512.png
├── hc-favicon.webp  hc-tab.svg  qr.png  wechat-qr.jpg
├── bgm.js                    背景音乐控制
├── audio/          juicy.mp3
├── fonts/          18 个本地字体文件
├── images/         358 个图片（webp 为主，含 contact / feedback / game / games / lanyard / photowall）
├── js/             58 个脚本（含 vendor/three.module.js、lenis-1.3.32/）
├── models/         pad.glb（3D 吊牌的模型）
├── gallery-src/    相册页的 TSX 源码（构建产物在 js/）
├── sling-src/      吊牌组件的 TSX 源码（构建产物在 js/badge.bundle.js）
├── serve.py        本地预览服务器（**不要上传到线上**）
├── 双击启动网站.cmd  Windows 一键本地预览
└── 使用说明.txt     本地使用说明
```

## 本地预览

两种方式，任选其一：

```bat
:: Windows 一键启动（内部调用 serve.py）
双击启动网站.cmd
```

```bash
python serve.py            # 默认 http://127.0.0.1:8000
python serve.py 8080       # 指定端口
```

必须用 HTTP 服务器打开，直接双击 `index.html`（`file://`）会因为模块脚本和字体跨域而失效。

## 部署

Cloudflare Pages Direct Upload。以下命令里的 wrangler 路径是本机 npx 缓存中的实例，直接调用可以跳过 `npx` 的版本解析（每次解析都要访问 registry，实践中经常卡住）：

```bat
"C:\Users\Administrator\AppData\Local\npm-cache\_npx\d77349f55c2be1c0\node_modules\.bin\wrangler.cmd" ^
  pages deploy "<待上传目录>" --project-name=hc9156hc --branch=main --commit-dirty=true
```

等价的原生命令：

```bash
npx wrangler pages deploy "<待上传目录>" --project-name=hc9156hc --branch=main
```

### 上传前必须剔除的文件

线上不需要、且可能泄露信息的部分：

- `serve.py`（本地服务器，暴露源码结构与 Python 逻辑）
- `双击启动网站.cmd`、`使用说明.txt`（本地使用文档）
- `gallery-src/`、`sling-src/`（TypeScript 源码，运行只用 `js/` 里的构建产物）
- `手机预览-扫码打开.png`、`网站二维码.png`（中文文件名，无页面引用）

剔除后为 448 个文件 / 36,385,383 字节。

### 两个部署坑

1. **代理会破坏登录态刷新。** wrangler 的 OAuth 访问令牌短期有效，刷新请求走 `HTTP_PROXY/HTTPS_PROXY/ALL_PROXY`（本机是 `127.0.0.1:7890`）时会失败，报 *auth token has expired and could not be refreshed*。部署前清空这三个变量让 wrangler 直连即可：

   ```bat
   set HTTP_PROXY=
   set HTTPS_PROXY=
   set ALL_PROXY=
   ```

2. **不要用 `npx wrangler@latest`。** 每次都要访问 registry 解析版本，实测会长时间挂住；用上面缓存路径的 `wrangler.cmd`。

## 版本历史

| 版本 | 日期 | 说明 |
| --- | --- | --- |
| V1 | 2026-12-22 | 首版上线，项目名 `shenzhi-home-2026`（已删除） |
| V2 | 2026-12-24 | 资源哈希化、响应头、404、PWA 图标、首页交互重构；项目名 `hc9156hc` |

## 联系方式

- 邮箱：x119035231s@gmail.com
- B 站：[@孤独的红尘](https://space.bilibili.com/519223893)
- GitHub：[zcp071203](https://github.com/zcp071203)

## 注意

`images/feedback/`、`images/contact/` 下是真实客户对话截图与本人微信 / QQ / B 站二维码，站点本身公开可访问。仓库若设为公开，这些图片同样会被搜索引擎收录与镜像抓取，请自行判断可见范围。
