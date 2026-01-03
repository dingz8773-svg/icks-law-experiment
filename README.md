# Hick's Law Experiment Demo

This is a jsPsych Hick's Law experiment with 3/5/7-choice blocks, auto-saved CSV data, and a simple shape/key mapping.

## 🌐 在线演示

部署后，你的实验将在以下地址运行：
- **GitHub Pages**: `https://YOUR_USERNAME.github.io/REPO_NAME/`
- **Netlify/Vercel**: 查看部署平台提供的 URL

## Structure
- index.html: Entry point loading jsPsych via CDN and hooking in styles/scripts.
- script.js: Experiment logic (init jsPsych, 7-shape pool, block generator, full timeline).
- style.css: Shape rendering (circle, square, triangle, diamond, star, hexagon, heart) and layout.
- data/: Placeholder folder for exported CSV data.

## Run locally
1. Open index.html in VS Code.
2. Start a static server (e.g., Live Server) and open the page.
3. Keep the keyboard in English layout; check Console (F12) for errors.
4. After finishing, a CSV named hicks_law_results.csv is downloaded automatically.

## Deployment (部署上线)

### 快速部署（使用脚本）
在 PowerShell 中运行：
```powershell
.\deploy.ps1
```

### 手动部署
查看详细的部署指南：[DEPLOYMENT.md](DEPLOYMENT.md)

支持的部署平台：
- **GitHub Pages**（推荐）- 完全免费
- **Netlify** - 拖拽即可部署
- **Vercel** - 自动化部署

## Next steps
- Tune repetitions per block inside createHickBlock.
- Swap or add shapes/keys in fullStimuliSet.
- Style tweaks for visibility or larger targets as needed.
- Deploy to web and share your experiment link!
