# 任务：创建一份内容与代码分离的、专业的个人作品集网站
## 5. JavaScript 核心逻辑 (`js/main.js`)
## 6. 资源与命名规范（Images & Assets）
为避免外链图片加载失败，统一将站点图片放在 `assets/images` 下，并遵循以下路径与命名规则：
- 目录结构
  - `assets/images/common/`：通用占位与通用图标（例如占位图、默认头像）
  - `assets/images/hero/`：站点头像与展示图（例如 `avatar-120.svg`）
  - `assets/images/projects/<project-id>/`：每个项目的专属图片目录（单一源图 cover.jpg）
- 文件命名建议（小写、连字符 kebab-case）：
  - 头像/通用：`avatar-120.svg`，`placeholder-400x200.svg`
  - 项目源图：`cover.jpg`（单一文件，用于卡片封面与详情页主视觉）
  - 项目内页图：`hero.<ext>`、`step-1.<ext>`、`flow-diagram.<ext>` 等有语义的名字
- 内容引用规范
  - `content/main.json` 中：
    - 头像：`hero.avatar` 指向相对路径，例如 `assets/images/hero/avatar-120.svg`（当前示例使用 `assets/images/common/avatar-120.svg`）
    - 项目封面：`projects[].cover` 指向 `assets/images/projects/<project-id>/cover.jpg`（单一源图）。若暂无实图，可临时使用 `assets/images/common/placeholder-400x200.svg`
  - Markdown（`content/about.md`、`content/projects/*.md`）：
  - 使用相对路径插图：`![说明](assets/images/projects/<project-id>/step-1.jpg)`
- 加载失败回退
  - 主页头像与项目封面均添加了回退逻辑：
  - 头像失败时回退到 `assets/images/common/avatar-120.svg`
  - 封面失败时回退到 `assets/images/common/placeholder-400x200.svg`
- 尺寸与格式建议
  - 头像：120x120（SVG/PNG）
  - 单一源图（cover.jpg）：推荐 >= 1600px 宽（JPG/PNG），前端会：
    - 在卡片中以 400x200 的视觉窗口展示（CSS `object-fit: cover;` 居中裁切）
    - 在详情页按容器宽度自适应展示（`width: 100%`）
  - 若有视频主视觉：放 `assets/videos/<project-id>/hero.mp4`

### 前端裁切与缩放策略

- 卡片封面：图片容器固定高度（移动端约 200px；桌面端并排布局时占左侧 40% 宽），图片样式：
  - `width: 100%; height: 100%; object-fit: cover; object-position: center;`
- 详情页主视觉：
  - 图片：`width: 100%; height: auto;`
  - 视频：保留原始宽高比，容器宽度 100%，可控件播放

### 项目 ID 与封面推断

- 项目 `id` 建议与项目目录名一致，使用小写或下划线/短横线，避免空格。
- 若 `projects[].cover` 未提供，前端会按 `assets/images/projects/<id>/cover.jpg` 推断。
- 若加载失败，将回退到 `assets/images/common/placeholder-400x200.svg`。

注意：请避免继续使用第三方占位图外链（如 via.placeholder.com），以免在某些网络环境下无法显示。
# 2025-09-03 最终设计规范 (Final Design Specification)

## 1. 核心设计理念 (Core Design Philosophy)
- **灵感来源**: 深度参考苹果官网和用户提供的设计图
- **关键词**: 极简 (Minimalist), 排版驱动 (Typographically-driven), 通透/呼吸感 (Spacious & Airy), 专业 (Professional)
- **核心原则**: 内容是主角。设计的目标是创造一个安静、有序、高级的背景，让项目内容本身发光。避免使用任何不必要的装饰。

## 2. 布局与间距 (Layout & Spacing)
- **主内容区**: max-width: 1100px; margin: 0 auto;
- **呼吸感**: 大量使用留白，遵循 8px 基础单位的倍数 (8px, 16px, 24px, 32px, 64px)
- **网格系统**: 桌面端两列布局，移动端单列布局

## 3. 颜色体系 (Color Palette)
- **背景色**: #FFFFFF 或 #F9F9F9
- **主文字颜色**: #1d1d1f (苹果风格深灰)
- **次要文字颜色**: #86868B (中度灰)
- **强调色**: #2DD4BF (青绿色，克制使用)
- **边框/分割线**: #EAEAEA (浅灰，1px)

## 4. 字体与排版 (Typography & Scale)
- **标题字体**: 'Lora', serif (衬线，用于所有标题)
- **正文字体**: 'Inter', sans-serif (无衬线，用于正文和UI)
- **字号层级**:
  - 英雄区姓名: 48px, 700, 'Lora'
  - 英雄区介绍: 20px, line-height: 1.6
  - 区域大标题: 32px, 700, 'Lora', margin-bottom: 32px
  - 项目卡片标题: 24px, 'Lora'
  - 项目详情页标题: 40px, 'Lora'
  - 正文/项目简介: 16px, line-height: 1.7, color: #1d1d1f

## 5. 组件化设计 (Component Design)
### 导航栏 (Navbar)
- 背景透明，滚动时带模糊效果的白色背景 (backdrop-filter)
- 底部 1px solid #EAEAEA 细线区隔
- 导航链接 font-size: 16px，当前页面链接有颜色或下划线提示

### 项目卡片 (Project Cards)
- **布局**: 桌面端左侧图片(40%)、右侧文字(60%)
- **样式**: border: 1px solid #EAEAEA; border-radius: 16px;
- **交互**: 悬停时 transform: translateY(-4px); 和更明显阴影

### 标签 (Tags)
- **形状**: border-radius: 999px; (药丸形状)
- **间距**: padding: 4px 12px; font-size: 12px;
- **技能标签**: 背景 #F3F4F6，文字 #1d1d1f
- **元数据标签**: 无背景，border: 1px solid #EAEAEA;，文字 #86868B

### 按钮 (Buttons)
- **主按钮**: 背景 #1d1d1f，文字白色
- **次按钮**: 透明背景，1px 深灰边框，文字深灰
- **通用**: border-radius: 8px; 和平滑过渡效果

## 6. 页面结构
- 首页（Projects）、About、Resume 为单页应用（SPA）结构
- 导航栏固定于顶部，内容区切换时有淡入动画
- 使用原生JS实现SPA切换
# 2025-09-03 补充与变更记录

## 风格与美化
- 整体参考苹果风 Bentogrid，卡片采用更大圆角、柔和阴影、间距更宽，提升极简高级感。
- 响应式布局优化，卡片和内容区在不同屏幕下自适应。
- 所有主要元素（卡片、标签、导航栏、页脚）均采用更高级的圆角和阴影。
- 鼠标悬停时，导航链接、项目卡片、社交图标有平滑的颜色或大小变化。
- 页面元素加载时有淡入动画效果。

## 固定导航栏 (Navbar)
- 页面顶部固定，带半透明背景。
- 左侧 Logo/名称：Yimeng's Page。
- 右侧三个导航链接：
  - 项目 (Projects)：点击平滑滚动到“精选项目”区域。
  - 关于 (About)：点击平滑滚动到“关于我”区域。
  - 简历 (Resume)：新标签页打开 resume.pdf。

## 首页结构
- Navbar 固定于顶部，内容区与导航栏有足够间距。

## 项目详情页 (project-detail.html) 结构
- 导航栏与首页一致。
- 顶部主视觉区：宽度100%，支持图片或视频（如 assets/videos/project-1-demo.mp4）。
- 主体内容区采用两栏布局：
  - 主内容栏（左侧，约70%）：项目标题、Markdown详细描述，支持优雅展示各级标题、段落、列表、图片等。
- 页脚与首页一致。

## 交互效果
- 鼠标悬停时，导航链接、项目卡片、社交图标有平滑的颜色或大小变化。
- 页面元素加载时有淡入动画。
# 任务：创建一份内容与代码分离的、专业的个人作品集网站

## 1. 整体目标与核心要求

- **核心目标**: 创建一个基于 GitHub Pages 的个人作品集网站。网站的 HTML 结构应作为模板骨架，所有文字和项目数据通过客户端 JavaScript 从外部的 JSON 和 Markdown 文件动态加载。
- **技术栈**:
  - HTML5
  - CSS3
  - JavaScript (ES6+)
- **设计风格**:
  - 整体为极简主义 (Minimalist)且清爽干净的结合。
  - **主色调**: 使用一个核心的青绿色 (Teal, 例如 `#2DD4BF`) 作为链接、按钮和标签等元素的强调色。
  - **颜色方案**: 文本为深灰色/黑色 (`#111827`)，背景为白色 (`#FFFFFF`)，并使用浅灰色 (`#F3F4F6`) 作为某些区域的背景（如项目卡片）。
  - **字体**: 从 Google Fonts 引入并使用一个清晰的无衬线字体，例如 "Inter" 或 "Nunito Sans"。
- **核心要求**:
  - **内容与代码分离**: 绝对不能在 HTML 文件中硬编码任何个人信息、项目标题、描述等。所有内容必须由 JavaScript 动态加载。
  - **响应式设计**: 网站必须在桌面、平板和移动设备上都有完美的显示效果和可用性。
  - **可维护性**: 项目结构清晰，代码有适当的注释，方便未来扩展。

## 2. 需要生成的文件结构

请生成以下文件：

- `index.html`
- `project-detail.html`
- `css/style.css`
- `js/main.js`

## 3. HTML 骨架文件需求

HTML 文件只包含结构和用于 JS 选择的 ID/Class，不包含任何实际文字。

### 3.1 `index.html` (首页骨架)

- **`<head>`**: 引入 Google Fonts, `style.css`, 以及 `main.js` (使用 `defer` 属性)。同时引入 `Marked.js` 的 CDN 脚本: `<script src="https://cdn.jsdelivr.net/npm/marked/marked.min.js"></script>`。
- **`<body>`**:
  - **Navbar**: 包含 Logo 容器 `id="nav-logo"` 和导航链接容器 `id="nav-links"`。
  - **Hero Section**: 包含头像 `<img>` 元素 `id="hero-avatar"`, 姓名 `<h1>` `id="hero-name"`, 简介 `<p>` `id="hero-tagline"`, 以及社交链接容器 `<div>` `id="hero-socials"`。
  - **Projects Section**: `<section id="projects">` 包含主标题 `<h2>` 和一个空的卡片容器 `<div id="project-cards-container"></div>`。
  - **About Section**: `<section id="about">` 包含主标题 `<h2>` 和一个内容容器 `<div id="about-content"></div>`。
  - **Footer**: 包含版权信息容器 `id="footer-copyright"` 和社交链接容器 `id="footer-socials"`。

### 3.2 `project-detail.html` (项目详情页骨架)

- **`<head>`**: 与 `index.html` 相同。
- **`<body>`**:
  - **Navbar**: 结构与首页一致。
  - **Main Content**: `<main id="project-main">`
    - **Project Hero Media**: `<div id="project-hero-media"></div>` (用于放置主视觉图或视频)。
    - **Project Header**: 包含项目标题 `<h1>` `id="project-title"` 和一个空的标签容器 `<div id="project-tags-container"></div>`。
    - **Project Body**: 一个空的 Markdown 内容容器 `<article id="project-markdown-content"></article>`。
  - **Footer**: 结构与首页一致。

## 4. CSS 样式需求 (`css/style.css`)

- **全局样式**: 设置 `box-sizing: border-box;`, 定义 CSS 变量用于颜色和字体。
- **响应式**: 使用媒体查询 (`@media`) 来处理不同屏幕尺寸下的布局，特别是项目卡片的网格布局（桌面每行2-3个，移动端每行1个）。
- **卡片样式**: 为项目卡片设计一个带有阴影、圆角和鼠标悬停放大效果的样式。
- **标签样式**: 设计标签的样式。可以有两种风格：技能标签（例如，青绿色背景，白色文字）和元数据标签（例如，灰色边框，深色文字），以作区分。

## 5. JavaScript 核心逻辑 (`js/main.js`)

这是项目的核心，负责所有动态内容的加载和渲染。

### 5.1. 总体逻辑

- 使用 `DOMContentLoaded` 事件来确保在操作 DOM 之前，HTML 已完全加载。
- 在事件监听器中，判断当前页面是 `index.html` 还是 `project-detail.html`，然后调用对应的初始化函数。

### 5.2. 初始化函数

- **`initIndexPage()`**:
  
  1. 使用 `fetch` 异步请求 `content/main.json` 文件。
  2. 请求成功后，调用一系列函数来填充页面：
     - `populateHero(data.hero, data.socialLinks)`: 填充英雄区内容。
     - `populateProjects(data.projects)`: **核心功能**。遍历 `projects` 数组，为每个项目动态创建 HTML 卡片元素，并将其追加到 `#project-cards-container`。每个卡片应包含封面图、标题、摘要和所有标签（技能标签+元数据标签）。卡片的链接应为 `project-detail.html?id=[项目的id]`。
     - `populateAbout(data.about)`: 获取 `about.markdownFile` 路径，`fetch` 对应的 `.md` 文件，用 `marked.parse()` 转换后填入 `#about-content`。
     - `populateFooter(data.hero.name, data.socialLinks)`: 填充页脚。

- **`initDetailPage()`**:
  
  1. 使用 `URLSearchParams` 从当前 URL 获取项目 `id`。
  2. `fetch` `content/main.json` 文件。
  3. 在返回的 `projects` 数组中，使用 `find()` 方法找到与 `id` 匹配的项目对象。
  4. 如果找到项目，调用函数填充页面：
     - `populateProjectDetails(project)`:
       - 填充 `#project-title`。
       - 在 `#project-tags-container` 中动态创建并插入该项目的所有标签。
       - `fetch` 该项目的 `markdownFile` 路径，用 `marked.parse()` 转换后填入 `#project-markdown-content`。
  5. 如果未找到项目，可以在页面上显示“项目未找到”的提示。

### 5.3. 辅助函数

- 可以创建一些辅助函数，例如 `createTagElement(tagText, type)`，用于生成带有特定样式的标签 HTML 元素，以避免代码重复。
