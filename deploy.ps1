# Hick's Law Experiment - 部署脚本
# 使用方法：在 PowerShell 中运行 .\deploy.ps1

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Hick's Law Experiment 部署助手" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# 检查是否是 Git 仓库
if (-not (Test-Path ".git")) {
    Write-Host "错误：当前目录不是 Git 仓库！" -ForegroundColor Red
    Write-Host "请在 Hicks-Law-Project 目录中运行此脚本。" -ForegroundColor Yellow
    exit 1
}

# 检查是否已配置远程仓库
$remote = git remote -v 2>$null | Select-String "origin"
if (-not $remote) {
    Write-Host "未检测到 GitHub 远程仓库。" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "请输入你的 GitHub 仓库 URL (例如: https://github.com/username/repo.git):" -ForegroundColor Green
    $repoUrl = Read-Host "仓库 URL"
    
    if ($repoUrl) {
        Write-Host "正在添加远程仓库..." -ForegroundColor Cyan
        git remote add origin $repoUrl
        Write-Host "远程仓库已添加！" -ForegroundColor Green
    } else {
        Write-Host "未输入仓库 URL，取消部署。" -ForegroundColor Red
        exit 1
    }
}

# 显示当前状态
Write-Host ""
Write-Host "检查文件变更..." -ForegroundColor Cyan
git status --short

Write-Host ""
Write-Host "是否继续提交并推送这些更改？(Y/N)" -ForegroundColor Yellow
$confirm = Read-Host "请选择"

if ($confirm -ne "Y" -and $confirm -ne "y") {
    Write-Host "部署已取消。" -ForegroundColor Red
    exit 0
}

# 获取提交信息
Write-Host ""
Write-Host "请输入提交信息（直接回车使用默认信息）:" -ForegroundColor Green
$commitMsg = Read-Host "提交信息"
if (-not $commitMsg) {
    $commitMsg = "Update experiment - $(Get-Date -Format 'yyyy-MM-dd HH:mm')"
}

# 执行 Git 操作
Write-Host ""
Write-Host "正在添加文件..." -ForegroundColor Cyan
git add .

Write-Host "正在提交..." -ForegroundColor Cyan
git commit -m "$commitMsg"

Write-Host "正在推送到 GitHub..." -ForegroundColor Cyan
git branch -M main
git push -u origin main

if ($LASTEXITCODE -eq 0) {
    Write-Host ""
    Write-Host "========================================" -ForegroundColor Green
    Write-Host "  部署成功！" -ForegroundColor Green
    Write-Host "========================================" -ForegroundColor Green
    Write-Host ""
    Write-Host "接下来的步骤：" -ForegroundColor Cyan
    Write-Host "1. 访问你的 GitHub 仓库" -ForegroundColor White
    Write-Host "2. 进入 Settings → Pages" -ForegroundColor White
    Write-Host "3. 选择 'main' 分支作为源" -ForegroundColor White
    Write-Host "4. 几分钟后，你的网站将在线上线！" -ForegroundColor White
    Write-Host ""
    
    # 尝试获取远程仓库 URL
    $repoUrl = git remote get-url origin 2>$null
    if ($repoUrl) {
        $repoUrl = $repoUrl -replace '\.git$', ''
        Write-Host "你的仓库地址：" -ForegroundColor Cyan
        Write-Host $repoUrl -ForegroundColor Yellow
        Write-Host ""
        
        # 尝试猜测 GitHub Pages URL
        if ($repoUrl -match 'github\.com[:/]([^/]+)/(.+)') {
            $username = $matches[1]
            $repoName = $matches[2]
            $pagesUrl = "https://$username.github.io/$repoName/"
            Write-Host "预计的网站地址（启用 GitHub Pages 后）：" -ForegroundColor Cyan
            Write-Host $pagesUrl -ForegroundColor Green
        }
    }
} else {
    Write-Host ""
    Write-Host "部署失败！请检查错误信息。" -ForegroundColor Red
    Write-Host ""
    Write-Host "常见问题：" -ForegroundColor Yellow
    Write-Host "- 需要 GitHub 认证：使用 Personal Access Token" -ForegroundColor White
    Write-Host "- 远程仓库不存在：先在 GitHub 创建仓库" -ForegroundColor White
    Write-Host "- 网络问题：检查网络连接" -ForegroundColor White
}

Write-Host ""
Write-Host "按任意键退出..." -ForegroundColor Gray
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
