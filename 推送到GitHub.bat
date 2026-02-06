@echo off
chcp 65001 >nul
set "PATH=C:\Program Files\Git\cmd;C:\Program Files\Git\bin;C:\Program Files (x86)\Git\cmd;C:\Program Files (x86)\Git\bin;%PATH%"
set "HOME=%USERPROFILE%"
set GIT_SSH_COMMAND=ssh -i "%USERPROFILE%\.ssh\id_ed25519" -o UserKnownHostsFile="%USERPROFILE%\.ssh\known_hosts" -o StrictHostKeyChecking=accept-new
cd /d "%~dp0"

git --version >nul 2>&1
if errorlevel 1 (
    echo 未检测到 Git。请先安装: https://git-scm.com/download/win
    echo 安装后重新运行此脚本。
    pause
    exit /b 1
)

echo 正在初始化并推送到 GitHub...
if not exist .git (
    git init
)
git remote remove origin 2>nul
git remote add origin git@github.com:xiewei4301773/test_demo.git
git add .
git status
echo.
git commit -m "初始提交：后台管理系统登录与注册"
if errorlevel 1 git commit -m "更新项目"
git branch -M main
git push -u origin main
if errorlevel 1 (
    echo.
    echo 若推送失败，请检查:
    echo 1. 已登录 GitHub 或在 Git 中配置过凭据
    echo 2. 仓库存在且你有写入权限，SSH 密钥已添加到 GitHub
    echo 3. 在浏览器或 Git 中完成身份验证后再试
    pause
    exit /b 1
)
echo.
echo 已成功推送到 git@github.com:xiewei4301773/test_demo.git
pause
