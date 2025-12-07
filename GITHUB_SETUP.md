# GitHub 推送指南

## 步骤 1：在 GitHub 上创建仓库

1. 访问 https://github.com 并登录
2. 点击右上角的 `+` 号，选择 `New repository`
3. 填写仓库信息：
   - Repository name: `my-react-examples`
   - Description: `React 18 + Webpack + TypeScript 示例项目`
   - 选择 Public 或 Private
   - **不要**勾选 "Initialize this repository with a README"
4. 点击 `Create repository`

## 步骤 2：连接本地仓库到 GitHub

创建仓库后，GitHub 会显示一个页面，上面有仓库的 URL（例如：`https://github.com/你的用户名/my-react-examples.git`）

在项目目录下执行以下命令（**将 YOUR_USERNAME 替换为你的 GitHub 用户名**）：

```bash
# 添加远程仓库（替换 YOUR_USERNAME 为你的 GitHub 用户名）
git remote add origin https://github.com/YOUR_USERNAME/my-react-examples.git

# 将代码推送到 GitHub
git push -u origin master
```

## 步骤 3：验证

推送成功后，刷新 GitHub 页面，你应该能看到所有文件都已经上传了。

## 常用 Git 命令

### 查看状态
```bash
git status
```

### 添加文件到暂存区
```bash
git add .
```

### 提交更改
```bash
git commit -m "描述你的更改"
```

### 推送到 GitHub
```bash
git push
```

### 拉取最新代码
```bash
git pull
```

## 注意事项

- 每次修改代码后，需要执行 `git add .`、`git commit` 和 `git push` 来更新 GitHub
- `.gitignore` 文件已经配置好，`node_modules` 等文件不会被上传
- 不要在 GitHub 上直接编辑代码，应该在本地编辑后推送

