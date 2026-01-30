# 快速部署到 GitHub Pages

## 🚀 部署步骤

### 1. 创建 GitHub 仓库

1. 访问 [https://github.com/new](https://github.com/new)
2. 输入仓库名称: `GoUrl` (或你喜欢的名称)
3. 选择 `Public` (公开仓库)
4. **不要**勾选 "Add a README file" (我们已经有了)
5. 点击 "Create repository"

### 2. 推送代码到 GitHub

在当前目录执行以下命令:

```bash
# 初始化 Git 仓库（如果还没有初始化）
git init

# 添加所有文件到暂存区
git add .

# 创建首次提交
git commit -m "Initial commit: GoUrl navigation site"

# 添加远程仓库 (替换 YOUR_USERNAME 为你的 GitHub 用户名)
git remote add origin https://github.com/YOUR_USERNAME/GoUrl.git

# 推送到 GitHub
git branch -M main
git push -u origin main
```

### 3. 启用 GitHub Pages

1. 进入你的 GitHub 仓库页面
2. 点击 `Settings` (设置)
3. 在左侧菜单找到 `Pages`
4. 在 `Source` 下选择:
   - Branch: `main`
   - Folder: `/ (root)`
5. 点击 `Save`
6. 等待 1-2 分钟，刷新页面

完成后，你会看到类似这样的消息:
```
✅ Your site is live at https://YOUR_USERNAME.github.io/GoUrl/
```

### 4. 访问你的网站

打开浏览器访问:
```
https://YOUR_USERNAME.github.io/GoUrl/
```

## 📝 后续更新

每次修改后,执行以下命令更新网站:

```bash
git add .
git commit -m "Update: 描述你的更改"
git push
```

GitHub Pages 会自动重新部署,通常需要 1-2 分钟。

## 🎨 自定义内容

### 修改链接数据

编辑 `js/app.js` 文件中的 `linksData` 对象，在对应分类下添加你自己的链接：

```javascript
const linksData = {
    '分类名称': [
        {
            title: "网站标题",
            description: "网站描述",
            url: "https://example.com",
            icon: "🎯"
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

### 修改网站信息

编辑 `README.md` 中的以下内容:
- 替换所有 `yourusername` 为你的 GitHub 用户名
- 替换 `your.email@example.com` 为你的邮箱

编辑 `LICENSE` 文件:
- 替换 `Your Name` 为你的名字

## ⚡ 本地预览

在推送到 GitHub 之前,可以先本地预览:

```bash
# 使用 Python 启动本地服务器
python -m http.server 8000
```

然后在浏览器访问 `http://localhost:8000`

## 🛠️ 故障排除

### 网站没有显示

1. 检查 GitHub Pages 设置是否正确
2. 确认 Source 选择了 `main` 分支和 `/ (root)` 目录
3. 等待几分钟,GitHub Pages 部署需要时间

### 样式或功能不正常

1. 检查浏览器控制台是否有错误 (F12)
2. 确认所有文件都已正确推送到 GitHub
3. 清除浏览器缓存后重试

## 📱 添加自定义域名 (可选)

如果你有自己的域名,可以:

1. 在仓库根目录创建 `CNAME` 文件
2. 文件内容填写你的域名,例如: `www.yourdomain.com`
3. 在域名注册商处添加 DNS 记录指向 GitHub Pages

祝你使用愉快! 🎉
