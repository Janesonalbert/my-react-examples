# React Examples 项目

基于 React 18 + Webpack + TypeScript 的示例项目，包含自动路由系统。

## 功能特性

- ✅ React 18.3.1（稳定版本）
- ✅ Webpack 5（稳定构建工具）
- ✅ TypeScript 支持
- ✅ 自动路由系统（pages 文件夹结构）
- ✅ SCSS/CSS Modules 支持
- ✅ React Router 6

## 快速开始

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm start
```

项目将在 http://localhost:3000 启动

### 构建生产版本

```bash
npm run build
```

## 项目结构

```
my-react-examples/
├── public/
│   └── index.html          # HTML 模板
├── src/
│   ├── pages/              # 页面文件夹（自动路由）
│   │   ├── home/
│   │   │   └── index.tsx
│   │   ├── about/
│   │   │   └── index.tsx
│   │   └── ...
│   ├── App.tsx             # 主应用组件
│   ├── routes.tsx           # 自动路由配置
│   ├── index.tsx            # 入口文件
│   └── index.css            # 全局样式
├── webpack.config.js        # Webpack 配置
├── tsconfig.json            # TypeScript 配置
└── package.json
```

## 自动路由系统

### 如何添加新页面

1. 在 `src/pages` 文件夹下创建新文件夹（例如 `blog`）
2. 在该文件夹中创建 `index.tsx` 文件
3. 导出默认组件

示例：

```typescript
// src/pages/blog/index.tsx
import React from 'react'

function Blog(): React.JSX.Element {
  return <div>博客页面</div>
}

export default Blog
```

访问路径：`/pages/blog`

### 页面名称映射

在 `src/App.tsx` 中的 `pageNameMap` 对象中添加中文名称：

```typescript
const pageNameMap: Record<string, string> = {
  home: '首页',
  blog: '博客',  // 添加新页面
}
```

## 样式支持

### CSS Modules

使用 `.module.scss` 或 `.module.css` 文件：

```typescript
import styles from './index.module.scss'

<div className={styles.container}>内容</div>
```

### 普通 SCSS

直接导入 `.scss` 文件：

```typescript
import './styles.scss'
```

## 技术栈

- **React**: 18.3.1
- **TypeScript**: 5.9.3
- **Webpack**: 5.103.0
- **React Router**: 6.26.0
- **Sass**: 1.94.2

## 开发说明

- 所有页面都在 `src/pages` 文件夹下
- 每个页面文件夹必须包含 `index.tsx` 文件
- 路由会自动生成，无需手动配置
- 支持 TypeScript 类型检查
- 支持热模块替换（HMR）

