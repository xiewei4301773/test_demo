@echo off
chcp 65001 >nul
set "PATH=C:\Program Files\nodejs;%PATH%"
cd /d "%~dp0"

echo 检查 Node...
node -v >nul 2>&1
if errorlevel 1 (
    echo 未找到 Node.js，请先安装: https://nodejs.org
    pause
    exit /b 1
)
echo Node 版本: 
node -v

echo.
echo 正在安装前端依赖...
call npm install
if errorlevel 1 ( pause & exit /b 1 )

echo.
echo 正在安装后端依赖...
cd server
call npm install
if errorlevel 1 ( cd .. & pause & exit /b 1 )
cd ..

echo.
echo 正在启动项目...
start "后端" cmd /k "set PATH=C:\Program Files\nodejs;%%PATH%% && cd /d "%~dp0server" && node index.js"
timeout /t 2 /nobreak >nul
start "前端" cmd /k "set PATH=C:\Program Files\nodejs;%%PATH%% && cd /d "%~dp0" && npm run dev"

echo.
echo 前端: http://localhost:5173
echo 后端: http://localhost:3001
echo 关闭前端/后端窗口即可停止服务。
pause
