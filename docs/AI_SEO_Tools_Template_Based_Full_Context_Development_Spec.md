# AI SEO Tools Directory — 基于现有模板的完整开发上下文

## 1. 项目背景

这是一个面向英文用户的 AI SEO 工具内容站。

第一阶段以以下内容为核心：

- AI SEO 工具目录
- 工具评测
- 工具对比
- 榜单文章
- Affiliate 转化
- 免费 SEO 工具

网站不是纯博客，也不是传统 SaaS，更不是通用 CMS。

更准确的定位是：

> AI SEO Tools Directory + Affiliate Content Site + Free Tool

第一阶段目标不是开发复杂产品，而是快速上线，验证：

- 是否可以获得 Google 收录
- 是否有搜索曝光
- 是否有自然点击
- 是否有人点击 Affiliate 链接
- 是否有人使用免费 SEO 工具
- 哪类工具和内容最受欢迎

后续如果有流量和转化，再逐步扩展成：

- 更多工具分类
- 更多 review / alternative / vs 页面
- 更多免费 SEO 工具
- 邮箱收集
- 真实 AI API
- 登录系统
- 订阅 SaaS

---

## 2. 商业目标

### 2.1 Affiliate

用户通过本站进入第三方 SEO 工具官网并注册或付费，网站获得佣金。

典型合作对象：

- Semrush
- Surfer SEO
- Frase
- Writesonic
- SE Ranking
- NeuronWriter
- LowFruits
- Jasper
- MarketMuse
- Clearscope

### 2.2 免费工具导流

网站提供一个免费的 SEO Brief Generator。

用户输入关键词后，生成：

- Search intent
- Recommended title
- Article outline
- Suggested H2s
- FAQ ideas
- Meta title
- Meta description
- Internal link ideas

第一版可以使用前端模板生成。

后续可以接入真实 AI API，并加入：

- 批量生成
- 保存历史
- 导出 Markdown
- 生成完整文章
- Google Search Console 接入
- 内容更新建议
- 订阅计划

### 2.3 内容流量

核心内容方向：

- Best AI SEO Tools
- Best Free AI SEO Tools
- Tool Reviews
- Tool Alternatives
- Tool Comparisons
- AI SEO Content Tools
- AI Keyword Research Tools
- AI Content Optimization Tools

---

## 3. 核心关键词

第一阶段主要关键词：

```text
best ai seo tools 2026
```

相关关键词：

```text
best ai seo tools
ai seo tools
best free ai seo tools
ai seo software
ai keyword research tools
ai content optimization tools
ai seo content generator
seo content brief generator
```

工具品牌词：

```text
semrush review
surfer seo review
frase review
neuronwriter review
se ranking review
lowfruits review
```

后续可扩展：

```text
semrush alternatives
surfer seo alternatives
frase alternatives
semrush vs ahrefs
surfer seo vs frase
best ai seo tools for agencies
best ai seo tools for small businesses
```

---

## 4. 目标用户

主要用户：

- SEO 从业者
- 内容营销人员
- Blogger
- 独立开发者
- 小企业主
- Agency
- SaaS 创业者
- 英文内容团队

他们访问网站的目的：

- 找适合自己的 AI SEO 工具
- 比较价格和功能
- 看工具优缺点
- 找免费替代品
- 找更便宜的工具
- 找适合某个场景的产品
- 快速生成 SEO content brief

---

## 5. 网站类型

网站由三部分组成。

### 5.1 Directory

工具目录：

```text
/tools
```

工具详情：

```text
/tools/[slug]
```

### 5.2 Content

核心榜单：

```text
/best-ai-seo-tools-2026
```

后续文章：

```text
/best-free-ai-seo-tools
/semrush-alternatives
/surfer-seo-vs-frase
```

### 5.3 Free Tool

免费工具：

```text
/free/seo-brief-generator
```

---

## 6. 当前开发策略

项目已经下载了一个现成模板。

因此不再从零设计 UI。

开发原则：

> 保留模板的视觉系统，只替换业务内容和数据。

必须尽量保留：

- Header
- Footer
- Typography
- Section spacing
- Buttons
- Cards
- Container widths
- Colors
- Radius
- Shadows
- Responsive layout
- Mobile navigation
- Animation
- Existing design tokens

不要让 AI：

- 重新设计整套 UI
- 随意增加新配色
- 随意改变圆角
- 随意改变字体系统
- 使用与模板不一致的卡片
- 重复造 Header / Footer / Button
- 把页面改成另一个风格

模板是视觉基线。

---

## 7. 开发目标

将当前模板改造成：

> 一个专业、可信、现代的 AI SEO 工具目录网站。

最终需要包含：

```text
/
首页

/tools
工具目录

/tools/[slug]
工具详情

/best-ai-seo-tools-2026
核心榜单页

/free/seo-brief-generator
免费工具页

/privacy
隐私政策

/terms
服务条款

/sitemap.xml
/robots.txt
```

---

## 8. 首页目标

首页不是传统博客首页。

首页应该像：

> SaaS Directory + Content Discovery + Free Tool Landing Page

首页模块：

### 8.1 Header

保留模板 Header。

导航改为：

```text
Tools
Best AI SEO Tools
Free Tool
```

右侧 CTA：

```text
Try Free Tool
```

### 8.2 Hero

H1：

```text
Find the Best AI SEO Tools for 2026
```

副标题：

```text
Compare AI SEO tools for content writing, keyword research, optimization, rank tracking, and growth.
```

主要 CTA：

```text
Browse AI SEO Tools
```

次要 CTA：

```text
Try Free SEO Brief Generator
```

### 8.3 Categories

展示：

- Content Writing
- Keyword Research
- Content Optimization
- Technical SEO
- Internal Linking
- Rank Tracking

### 8.4 Featured Tools

展示 6 到 8 个工具：

- Semrush
- Ahrefs
- Surfer SEO
- Frase
- NeuronWriter
- SE Ranking
- Writesonic
- LowFruits

### 8.5 Content Guides

展示：

- Best AI SEO Tools 2026
- Best Free AI SEO Tools
- Best AI Keyword Research Tools
- Best AI Content Optimization Tools

### 8.6 Free Tool CTA

重点展示：

```text
Free AI SEO Brief Generator
```

### 8.7 Footer

保留模板 Footer，并加入 Affiliate Disclosure。

---

## 9. 工具目录页

URL：

```text
/tools
```

页面目标：

让用户快速浏览和比较工具。

展示字段：

- Tool name
- Category
- Description
- Best for
- Pricing
- Rating
- Free trial
- View details
- Visit website

首版可以使用静态数据。

后续可以增加：

- 搜索
- 分类筛选
- 价格筛选
- Rating 筛选
- Free trial 筛选
- Comparison
- 收藏

---

## 10. 工具详情页

URL：

```text
/tools/[slug]
```

每个工具详情页必须包含：

- Tool name
- Short description
- Rating
- Category
- Pricing
- Free trial
- Best for
- Key features
- Pros
- Cons
- My take
- Alternatives
- CTA
- Affiliate disclosure

建议页面结构：

```text
Hero
Overview
Best For
Key Features
Pricing
Pros and Cons
My Take
Alternatives
CTA
FAQ
```

所有外部商业链接使用：

```html
target="_blank"
rel="nofollow sponsored noopener"
```

---

## 11. 核心榜单页

URL：

```text
/best-ai-seo-tools-2026
```

SEO title：

```text
Best AI SEO Tools in 2026: 10 Tools Compared
```

SEO description：

```text
Compare the best AI SEO tools for content writing, keyword research, optimization, technical SEO, and growth in 2026.
```

页面结构：

```text
H1
Intro
Quick Comparison Table
Best Overall
Best for Content Optimization
Best for Keyword Research
Best for Agencies
Best for Small Businesses
Tool Reviews
How to Choose
FAQ
Free Tool CTA
```

---

## 12. 免费工具页

URL：

```text
/free/seo-brief-generator
```

用户输入：

- Keyword
- Country
- Audience
- Tone

首版输出：

- Search Intent
- Recommended Title
- Suggested H2s
- Full Outline
- FAQ Ideas
- Meta Title
- Meta Description
- Internal Link Ideas

第一版不需要真实 AI API。

可以通过模板字符串生成结果。

后续可以接：

- OpenAI
- Anthropic
- Gemini

---

## 13. 数据结构

首版使用：

```text
src/data/tools.ts
```

建议类型：

```ts
export type Tool = {
  name: string
  slug: string
  category: string
  description: string
  longDescription?: string
  bestFor: string[]
  pricing: string
  freeTrial: boolean
  rating: number
  websiteUrl: string
  affiliateUrl?: string
  features: string[]
  pros: string[]
  cons: string[]
  alternatives?: string[]
}
```

---

## 14. 初始工具列表

首版加入：

```text
Semrush
Ahrefs
Surfer SEO
Frase
NeuronWriter
Clearscope
MarketMuse
SE Ranking
Writesonic
Jasper
LowFruits
Screaming Frog
Rank Math
Scalenut
```

至少 10 个，建议 12 到 15 个。

---

## 15. 页面路由

```text
src/app/
  page.tsx

  tools/
    page.tsx

    [slug]/
      page.tsx

  best-ai-seo-tools-2026/
    page.tsx

  free/
    seo-brief-generator/
      page.tsx

  privacy/
    page.tsx

  terms/
    page.tsx

  sitemap.ts
  robots.ts
```

---

## 16. 模板迁移步骤

### 第一步：完整运行模板

先运行：

```bash
npm install
npm run dev
```

确认：

- 首页正常
- 没有 console error
- 没有依赖错误
- 响应式正常
- 所有模板页面能打开

### 第二步：识别模板结构

检查：

- Header 在哪里
- Footer 在哪里
- Button 在哪里
- Card 在哪里
- Container 在哪里
- Typography 在哪里
- Theme 在哪里
- Page sections 在哪里

### 第三步：保留模板组件

不要删除视觉系统。

优先复用已有：

```text
Button
Card
Badge
Container
Section
Header
Footer
Input
Textarea
Tabs
Accordion
```

### 第四步：替换首页文案

将模板原始品牌和文案替换为 AI SEO Tools Directory。

### 第五步：接入 tools.ts

首页 featured tools 和 `/tools` 页面统一使用同一份数据。

### 第六步：建立动态详情页

使用：

```text
/tools/[slug]
```

### 第七步：建立榜单页

复用模板中的文章页、marketing page 或 pricing table。

### 第八步：建立免费工具页

复用模板的：

- Form
- Input
- Button
- Card
- Result panel

### 第九步：删除无关页面

删除或隐藏：

- Pricing
- Login
- Signup
- Dashboard
- Team
- Billing
- Enterprise
- Changelog
- Docs

除非模板结构依赖这些页面。

### 第十步：完成 SEO

加入：

- metadata
- sitemap
- robots
- canonical
- Open Graph
- structured data

### 第十一步：构建

```bash
npm run lint
npm run build
```

### 第十二步：部署

推 GitHub 后部署 Vercel。

---

## 17. SEO 要求

每个页面必须有：

- 唯一 title
- 唯一 description
- 唯一 H1
- 清晰 H2 / H3
- 内链
- CTA
- canonical
- Open Graph
- sitemap
- robots

核心页面建议加：

- FAQ schema
- SoftwareApplication schema
- ItemList schema
- Breadcrumb schema

首版至少保证 metadata、sitemap、robots 正常。

---

## 18. Affiliate 要求

所有 Affiliate 链接：

```html
target="_blank"
rel="nofollow sponsored noopener"
```

所有含 Affiliate 的页面加入：

```text
Disclosure: Some links on this page may be affiliate links. We may earn a commission if you purchase through these links, at no extra cost to you.
```

不要虚假描述：

- 价格
- 功能
- 免费试用
- 排名
- 用户数量
- 公司信息

上线前需要人工核对。

---

## 19. 内容策略

AI 可以生成初稿，但最终内容必须增加：

- 工具官网截图
- 实际测试结论
- 价格核对
- 适合人群
- 不适合人群
- 优缺点
- 与其他工具区别
- 原创判断

不要批量发布低质量 AI 内容。

---

## 20. 第一阶段不做

不要加入：

- 登录
- 数据库
- Stripe
- 用户 Dashboard
- CMS
- 多语言
- 评论
- 自动采集
- 自动更新价格
- 复杂比较系统
- 真正的 AI Agent
- 重后台
- 复杂动画

目标是：

> 快速上线一个专业、可信、可被 Google 收录的 MVP。

---

## 21. 验收标准

### 功能

- 首页可访问
- `/tools` 可访问
- 动态详情页可访问
- 榜单页可访问
- 免费工具可运行
- sitemap 可访问
- robots 可访问

### 视觉

- 完整继承模板风格
- 桌面端正常
- 手机端正常
- 没有明显布局问题
- 没有重新设计成廉价模板

### 工程

- TypeScript 无明显错误
- `npm run lint` 通过
- `npm run build` 通过
- 没有 console error
- 没有 404
- 没有死链接

### SEO

- 每页有 title
- 每页有 description
- H1 唯一
- 内链正常
- sitemap 正常
- robots 正常

---

## 22. 部署后动作

上线后：

1. 绑定域名
2. 更新 sitemap 域名
3. 更新 robots 域名
4. 添加 Google Search Console
5. 提交 sitemap
6. 请求收录核心页面
7. 加 PostHog 或 Google Analytics
8. 检查 affiliate click
9. 检查免费工具使用情况
10. 30 到 60 天验证 impressions

---

## 23. 成功指标

第一阶段关注：

- Indexed pages
- Search impressions
- Organic clicks
- Affiliate clicks
- Tool detail page views
- Free tool usage
- CTA click-through rate

第一阶段价值是：

- 完成一次完整英文 SEO 站上线
- 熟悉内容站结构
- 熟悉动态页面
- 熟悉 Affiliate
- 熟悉 Vercel 部署
- 熟悉 Search Console
- 验证关键词是否有流量

---

## 24. 后续路线

如果有 impressions：

### 第二阶段

- 增加 20 到 50 个工具
- 增加 review 页面
- 增加 alternative 页面
- 增加 vs 页面
- 增加 best-for 页面
- 增加原创截图
- 增加真实测试

### 第三阶段

- 接入真实 AI API
- 邮箱收集
- 免费额度
- 用户账户
- 保存 brief
- 导出 Markdown
- 批量生成

### 第四阶段

- 订阅 SaaS
- 团队版
- GSC 接入
- Content refresh
- Keyword clustering
- Brief history
- API

---

## 25. 给 Coding Agent 的完整指令

```text
你正在开发一个英文 AI SEO Tools Directory。

项目目标：
这是一个 AI SEO 工具目录、Affiliate 内容站和免费 SEO 工具的组合网站。第一阶段主要通过工具榜单、评测和工具目录获取 SEO 流量，通过 affiliate 链接实现早期变现，并通过免费 SEO Brief Generator 验证用户对工具功能的需求。

这个网站不是纯博客，不是传统 SaaS，也不是 CMS。核心结构是：

1. AI SEO 工具目录
2. 工具详情页
3. Best AI SEO Tools 2026 核心榜单
4. 免费 SEO Brief Generator
5. 后续可扩展 review、alternative、vs、best-for 页面

当前项目已经使用现成模板。

最重要要求：
必须保留模板原有视觉系统，不要重新设计 UI。

请尽量复用模板已有的：
- Header
- Footer
- Button
- Card
- Badge
- Input
- Container
- Typography
- Section spacing
- Responsive layout
- Color tokens
- Radius
- Shadow
- Animation

不要：
- 随意更改配色
- 重新设计 Header 或 Footer
- 新建与模板风格不一致的组件
- 增加数据库、登录、支付、CMS 或复杂后台
- 引入真实 AI API
- 删除模板的基础视觉系统

需要实现：

1. 首页 `/`
2. 工具目录 `/tools`
3. 动态工具详情 `/tools/[slug]`
4. 核心榜单 `/best-ai-seo-tools-2026`
5. 免费工具 `/free/seo-brief-generator`
6. 隐私政策 `/privacy`
7. 服务条款 `/terms`
8. sitemap.ts
9. robots.ts

数据：
使用本地 `src/data/tools.ts`。

工具字段：
- name
- slug
- category
- description
- bestFor
- pricing
- freeTrial
- rating
- websiteUrl
- affiliateUrl
- features
- pros
- cons

首页内容：
- Hero
- Categories
- Featured Tools
- Featured Guides
- Free Tool CTA

核心品牌文案：
H1: Find the Best AI SEO Tools for 2026
Subtitle: Compare AI SEO tools for content writing, keyword research, optimization, rank tracking, and growth.

免费工具：
用户输入 keyword，前端模板化生成：
- Search Intent
- Recommended Title
- Outline
- FAQ Ideas
- Meta Title
- Meta Description
- Internal Link Ideas

Affiliate 链接：
必须使用：
target="_blank"
rel="nofollow sponsored noopener"

必须加入 Affiliate disclosure。

SEO：
- 每个页面有唯一 metadata
- H1 唯一
- sitemap 正常
- robots 正常
- 内链正常

工程要求：
- TypeScript
- 响应式
- npm run lint 通过
- npm run build 通过
- 不出现 console error
- 不出现死链接
- 不出现 404

开发顺序：
1. 先运行模板并理解目录结构
2. 识别和复用模板组件
3. 替换首页文案
4. 加入 tools.ts
5. 实现目录页
6. 实现动态详情页
7. 实现榜单页
8. 实现免费工具页
9. 实现 privacy 和 terms
10. 实现 sitemap 和 robots
11. 运行 lint
12. 运行 build
13. 修复所有错误
```