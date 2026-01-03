# 部署指南

本文档详细说明如何将 Hick's Law 实验部署为在线网站。

## 方法一：GitHub Pages（推荐）

### 步骤 1：创建 GitHub 仓库

1. 登录 GitHub 账号
2. 访问 https://github.com/new
3. 填写仓库信息：
   - **Repository name**: `hicks-law-experiment`（或其他你喜欢的名称）
   - **Description**: "Hick's Law reaction time experiment using jsPsych"
   - **Public**（必须是公开仓库才能免费使用 GitHub Pages）
   - ⚠️ **不要勾选** "Initialize this repository with a README"
4. 点击 "Create repository"

### 步骤 2：推送代码到 GitHub

在当前目录打开终端（PowerShell），运行以下命令：

```powershell
# 添加远程仓库（替换 YOUR_USERNAME 为你的 GitHub 用户名）
git remote add origin https://github.com/YOUR_USERNAME/hicks-law-experiment.git

# 设置主分支名称
git branch -M main

# 推送代码
git push -u origin main
```

**如果遇到认证问题**，你可能需要：
- 使用 Personal Access Token (PAT) 而不是密码
- 在 GitHub 设置中生成 PAT：Settings → Developer settings → Personal access tokens → Tokens (classic)
- 或者使用 GitHub Desktop 应用程序

### 步骤 3：启用 GitHub Pages

1. 进入你的 GitHub 仓库页面
2. 点击 **Settings**（设置）标签
3. 在左侧菜单中找到 **Pages**
4. 在 "Build and deployment" 部分：
   - **Source**: 选择 "Deploy from a branch"
   - **Branch**: 选择 `main` 分支，目录选择 `/ (root)`
   - 点击 **Save**

### 步骤 4：访问网站

- 几分钟后，你的网站将在线上线
- 网址格式：`https://YOUR_USERNAME.github.io/hicks-law-experiment/`
- GitHub 会在 Pages 设置页面显示你的网站地址
- 绿色的 "Visit site" 按钮出现后，点击即可访问

---

## 方法二：Netlify（最简单）

### 拖拽部署

1. 访问 https://app.netlify.com/drop
2. 直接将整个 `Hicks-Law-Project` 文件夹拖拽到浏览器窗口
3. 等待上传完成
4. Netlify 会自动生成一个网址（如 `random-name-123.netlify.app`）
5. 可以在 Netlify 面板中自定义域名

### GitHub 集成部署

1. 访问 https://app.netlify.com
2. 点击 "New site from Git"
3. 选择 GitHub，授权访问
4. 选择你的 `hicks-law-experiment` 仓库
5. 部署设置：
   - **Branch to deploy**: `main`
   - **Build command**: 留空（静态网站不需要构建）
   - **Publish directory**: `.`（当前目录）
6. 点击 "Deploy site"

---

## 方法三：Vercel

1. 访问 https://vercel.com
2. 使用 GitHub 账号登录
3. 点击 "New Project"
4. 导入你的 `hicks-law-experiment` 仓库
5. 保持默认设置，点击 "Deploy"
6. 等待部署完成

---

## 更新网站

当你修改代码后，更新网站很简单：

```powershell
# 添加所有更改
git add .

# 提交更改
git commit -m "描述你的更改"

# 推送到 GitHub
git push
```

- **GitHub Pages**: 推送后自动更新（可能需要几分钟）
- **Netlify/Vercel**: 推送后自动触发重新部署

---

## 常见问题

### Q: 网站显示 404 错误
A: 确保 GitHub Pages 设置中选择了正确的分支和目录，等待几分钟让部署完成。

### Q: 实验无法加载
A: 检查浏览器控制台（F12）是否有错误。确保所有文件（index.html, script.js, style.css）都已推送到仓库。

### Q: 如何使用自定义域名？
A: 在 GitHub Pages 设置中添加 Custom domain，然后在你的域名提供商处设置 CNAME 记录。

### Q: 数据能否保存到服务器？
A: 当前版本是客户端应用，数据下载到用户本地。如需服务器端保存，需要添加后端服务（如 Firebase、Supabase）。

---

## 网站地址示例

部署成功后，你可以在 README 中添加在线演示链接：

- GitHub Pages: `https://YOUR_USERNAME.github.io/hicks-law-experiment/`
- Netlify: `https://your-site-name.netlify.app`
- Vercel: `https://hicks-law-experiment.vercel.app`
