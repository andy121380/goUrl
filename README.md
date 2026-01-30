# GoUrl - 链接导航网站

🚀 一个简洁、现代化的链接导航网站，用于收藏和分享你喜欢的网站资源。

## ✨ 特性

- 🎨 **现代化设计** - 简洁美观的界面设计
- 🌓 **暗黑模式** - 支持亮色/暗色主题切换
- 🔍 **实时搜索** - 快速查找你需要的链接
- 📱 **响应式布局** - 完美适配各种设备尺寸
- 🏷️ **分类筛选** - 按分类快速浏览链接
- ⚡ **性能优化** - 纯静态页面，加载快速
- 🎯 **易于维护** - 简单修改数据即可更新内容
- 📚 **书签导入** - 支持从 Chrome 书签快速导入链接

## 🎯 在线演示

访问: [https://yourusername.github.io/GoUrl/](https://yourusername.github.io/GoUrl/)

## 📦 技术栈

- **前端框架**: Vue 3 (通过 lib/vue.global.js 本地引入，使用 Options API)
- **样式**: CSS3 (CSS Variables, Flexbox, Grid)
- **JavaScript**: ES6+
- **部署**: 纯静态页面，无需构建工具

## 🚀 快速开始

### 本地运行

1. 克隆仓库到本地

```bash
git clone https://github.com/yourusername/GoUrl.git
cd GoUrl
```

2. 使用任意静态服务器运行

**使用 Python:**
```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

**使用 Node.js (http-server):**
```bash
npx http-server
```

**使用 VS Code:**
安装 "Live Server" 扩展，右键点击 `index.html` 选择 "Open with Live Server"

3. 在浏览器中访问 `http://localhost:8000`

## 📝 自定义链接

### 添加新链接

编辑 `js/app.js` 文件中的 `linksData` 对象，在对应分类下添加新的链接：

```javascript
const linksData = {
    '分类名称': [
        {
            title: "你的网站名称",
            description: "网站描述信息",
            url: "https://example.com",
            icon: "🎯"  // 使用 emoji 作为图标
        }
    ]
};
```

### 添加新分类

1. 在 `linksData` 对象中添加新分类及其链接
2. 在 `CATEGORY_ORDER` 数组中添加分类名称以控制显示顺序

```javascript
const CATEGORY_ORDER = ['前端框架', 'UI 组件库', '你的新分类'];
```

### 字段说明

- `title`: 网站标题
- `description`: 网站描述
- `url`: 网站链接地址
- `icon`: 显示的图标 (推荐使用 emoji)

### 从 Chrome 书签导入

项目提供了书签导入工具，可以快速从 Chrome 导入书签：

```bash
# 需要 Node.js 环境
node parse-bookmarks.js
```

该脚本会：
- 读取 Chrome 书签文件
- 按文件夹分组提取书签
- 输出到 `bookmarks-output.json`
- 需要手动整合到 `js/app.js` 的 `linksData` 中

### 自定义样式

所有样式定义在 `css/style.css` 文件中,你可以修改 CSS 变量来快速自定义主题:

```css
:root {
    --bg-primary: #f5f7fa;
    --bg-secondary: #ffffff;
    --text-primary: #2c3e50;
    --accent-color: #3498db;
    /* ... 更多变量 */
}
```

## 🌐 部署到 GitHub Pages

详细部署步骤请参考 [DEPLOY.md](DEPLOY.md) 文档。

### 快速部署

```bash
# 初始化 Git 仓库
git init

# 添加所有文件
git add .

# 提交更改
git commit -m "Initial commit: GoUrl navigation site"

# 添加远程仓库 (替换为你的仓库地址)
git remote add origin https://github.com/yourusername/GoUrl.git

# 推送到 GitHub
git branch -M main
git push -u origin main
```

然后在 GitHub 仓库设置中启用 GitHub Pages (选择 main 分支)。

部署完成后,访问 `https://yourusername.github.io/GoUrl/`

## 📂 项目结构

```
GoUrl/
├── index.html              # 主页面
├── css/
│   └── style.css           # 样式文件
├── js/
│   └── app.js              # Vue 3 应用代码和链接数据
├── lib/
│   └── vue.global.js       # Vue 3 库文件（本地引入）
├── data/                   # 数据目录（可选）
├── parse-bookmarks.js      # Chrome 书签解析工具
├── bookmarks-output.json   # 书签导出结果（自动生成）
├── README.md               # 项目说明文档
├── DEPLOY.md               # 部署指南
├── CLAUDE.md               # AI 助手开发指南
└── LICENSE                 # 开源协议
```

## 🎨 自定义配置

### 修改网站标题和描述

编辑 `index.html` 文件:

```html
<title>你的网站名称</title>
<meta name="description" content="你的网站描述">
```

### 修改 Logo 和图标

在 `index.html` 中修改:

```html
<h1 class="logo">
    <span class="logo-icon">🚀</span>
    你的网站名称
</h1>
```

### 添加网站图标 (Favicon)

在 `<head>` 标签中添加:

```html
<link rel="icon" type="image/png" href="images/favicon.png">
```

## 🤝 贡献

欢迎提交 Issue 和 Pull Request!

## 📄 开源协议

[MIT License](LICENSE)

## 🙏 致谢

- 图标来源: Emoji
- 灵感来源: 各类优秀的导航网站

## 📞 联系方式

如有问题或建议,欢迎通过以下方式联系:

- GitHub Issues: [https://github.com/yourusername/GoUrl/issues](https://github.com/yourusername/GoUrl/issues)
- Email: your.email@example.com

---

⭐ 如果这个项目对你有帮助,欢迎给个 Star!
