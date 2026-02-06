# 将 Node.js 加入当前终端的 PATH（解决「无法将 node 项识别为 cmdlet」）
$nodePath = "C:\Program Files\nodejs"
if (Test-Path "$nodePath\node.exe") {
    $env:Path = "$nodePath;$env:Path"
    Write-Host "已添加 Node 到 PATH，版本: $(node -v)" -ForegroundColor Green
} else {
    Write-Host "未找到 Node.js，请先安装: https://nodejs.org" -ForegroundColor Red
    exit 1
}

Set-Location $PSScriptRoot

Write-Host "`n正在安装前端依赖..." -ForegroundColor Cyan
npm install
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

Write-Host "`n正在安装后端依赖..." -ForegroundColor Cyan
Set-Location server
npm install
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
Set-Location ..

Write-Host "`n正在启动前端与后端..." -ForegroundColor Cyan
npm start
