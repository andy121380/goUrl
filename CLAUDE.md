# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 项目概述

GoUrl 是一个纯静态的链接导航网站,用于收藏和分享网站资源。项目使用 Vue 3 (通过 CDN 引入) 构建,无需任何构建工具或编译步骤。

## 技术栈

- **前端框架**: Vue 3 (CDN 引入,使用 Options API)
- **样式**: CSS3 (使用 CSS 变量实现主题系统)
- **JavaScript**: ES6+ (无需转译)
- **依赖管理**: 无 (Vue 3 通过 lib/vue.global.js 本地引入)

## 本地开发

### 启动本地服务器

由于项目是纯静态页面,需要通过 HTTP 服务器运行:

```bash
# 方法 1: 使用 Python (推荐,Windows 系统)
python -m http.server 8000

# 方法 2: 使用 Node.js
npx http-server

# 方法 3: 使用 VS Code Live Server 扩展
# 右键点击 index.html -> "Open with Live Server"
```

访问 `http://localhost:8000` 查看网站。

### 解析 Chrome 书签

项目包含一个辅助脚本用于从 Chrome 书签导入数据:

```bash
node parse-bookmarks.js
```

该脚本会:
- 读取 Chrome 书签文件 (路径硬编码在脚本中)
- 按文件夹分组提取书签
- 输出到 bookmarks-output.json
- 需要手动将数据整合到 js/app.js 的 linksData 中

## 核心架构

### 数据结构

链接数据存储在 [js/app.js](js/app.js) 的 `linksData` 对象中,按分类组织:

```javascript
const linksData = {
    '分类名称': [
        {
            title: "网站标题",
            description: "网站描述",
            url: "https://example.com",
            icon: "🎯"  // 使用 emoji 作为图标
        }
    ]
}
```

### 分类顺序

分类显示顺序由 `CATEGORY_ORDER` 常量控制 (js/app.js:11)。新增分类时需要更新此数组以控制显示顺序。

### Vue 应用结构

- **数据 (data)**:
  - `linksData`: 链接数据对象
  - `currentCategory`: 当前选中的分类
  - `searchQuery`: 搜索关键词
  - `theme`: 当前主题 (light/dark)

- **计算属性 (computed)**:
  - `categories`: 生成分类列表 (包含 'all' 选项)
  - `filteredLinks`: 根据分类和搜索关键词过滤链接
  - `themeIcon`: 主题切换按钮图标

- **方法 (methods)**:
  - `toggleTheme()`: 切换亮色/暗色主题
  - `getDomain(url)`: 从 URL 提取域名

### 主题系统

主题通过 CSS 变量实现 ([css/style.css](css/style.css)):
- `:root` 定义亮色主题变量
- `[data-theme="dark"]` 定义暗色主题变量
- 主题状态保存在 localStorage 中
- 通过 `data-theme` 属性切换主题

## 文件结构

```
GoUrl/
├── index.html              # 主页面 (Vue 模板)
├── css/
│   └── style.css           # 样式文件 (包含主题变量和响应式设计)
├── js/
│   └── app.js              # Vue 应用和链接数据
├── lib/
│   └── vue.global.js       # Vue 3 库文件 (本地引入)
├── data/
│   └── links.example.json  # 链接数据示例格式
├── parse-bookmarks.js      # Chrome 书签解析工具
├── README.md               # 项目文档
└── DEPLOY.md               # GitHub Pages 部署指南
```

## 修改链接数据

1. 打开 [js/app.js](js/app.js)
2. 找到 `linksData` 对象 (第 18 行)
3. 在对应分类下添加新链接对象
4. 如果是新分类,需要更新 `CATEGORY_ORDER` 常量 (第 11 行)

## 部署

项目部署到 GitHub Pages,详细步骤见 [DEPLOY.md](DEPLOY.md):

1. 推送代码到 GitHub
2. 在仓库设置中启用 GitHub Pages (选择 main 分支)
3. 访问 `https://andy121380.github.io/goUrl/`

更新网站:
```bash
git add .
git commit -m "Update: 描述更改内容"
git push
```

## 代码规范

- **函数注释**: 所有函数都应包含 JSDoc 风格的注释
- **CSS 组织**: 按功能模块组织,使用注释分隔区块
- **响应式设计**: 使用媒体查询适配多种屏幕尺寸
- **主题变量**: 所有颜色值使用 CSS 变量,不要硬编码

## 注意事项

- 项目无需构建步骤,直接修改文件即可
- Vue 3 通过 CDN 本地引入,无需 npm 安装
- 所有链接数据硬编码在 js/app.js 中,没有后端 API
- 主题状态保存在浏览器 localStorage 中
- 响应式设计覆盖从手机到超大屏幕的所有尺寸
