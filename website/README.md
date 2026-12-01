# 官网说明 / Website

雪獒的官网，中英文双语。

The bilingual website for 雪獒.

---

## 结构 / Layout

```
website/
  src/
    lib/
      copy.ts       # 所有文案的唯一来源（中文 + 英文，结构完全对齐）
      render.ts     # 页面渲染
    app/
      globals.css   # 样式
    build.mjs       # 构建脚本
  public/           # 构建产物（已提交）
    index.html      # 根：按浏览器语言跳转
    zh/index.html   # 中文站
    en/index.html   # 英文站
    globals.css
    favicon.svg
```

## 构建 / Build

```bash
cd website
node src/build.mjs
```

产物写到 `website/public/`。`copy.ts` 改完文案后重新跑一次即可。

CI（`.github/workflows/ci.yml`）会检查 `website/public` 是否与源码同步——忘了重新构建会直接失败。

## 为什么是静态的 / Why static

官网只有一页内容，没有 CMS 需求。静态产物的好处：

- 不需要服务器，Vercel / Netlify / GitHub Pages / 对象存储都能直接托管
- 没有框架运行时，首屏快
- 文案只有一份（`copy.ts`），中英不可能对不上——缺一个语言就是缺一个 key，而不是页面上留一段空白

## 设计 / Design

沿用 Orca 官网的暗色语言：

| | |
|---|---|
| 背景 | `#0a0a0a` |
| 前景 | `#f0f0f0` |
| 次级文字 | `#acacac` |
| 边框 | `rgba(255,255,255,0.1)` |
| 强调色 | `#5b9dff`（冷蓝，和「雪」的名字呼应） |

字体用 Geist（和桌面端一致），中文回退到 PingFang SC / 微软雅黑 / Noto Sans SC。

## 加语言 / Adding a language

1. 在 `copy.ts` 的 `siteCopy` 里加一个 key，结构照抄现有的 `zh` 或 `en`。
2. 在 `render.ts` 里加上对应的静态页面输出。
3. 在 `build.mjs` 里加上对应目录。

`SiteCopy` 类型强制新语言的结构与现有的一致，所以漏翻的字段会直接编译不过，而不是悄悄少一段。
