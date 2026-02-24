#!/bin/bash

# GitHub Pages 部署脚本

echo "🚀 开始部署到 GitHub Pages..."

# 构建项目
echo "📦 构建项目..."
npm run build

# 切换到 dist 目录
cd dist

# 初始化 git 仓库
git init
git branch -m main

# 添加所有文件
git add .
git commit -m "deploy: 部署到 GitHub Pages"

# 添加远程仓库（需要替换为你的仓库地址）
echo "⚠️  请先在 GitHub 上创建一个新仓库，然后替换下面的仓库地址"
git remote add origin https://github.com/你的用户名/salary-mool-fish.git

# 推送到 gh-pages 分支
echo "📤 推送到 GitHub..."
git push -f origin main:gh-pages

echo "✅ 部署完成！"
echo "🌐 访问地址: https://你的用户名.github.io/salary-mool-fish/"