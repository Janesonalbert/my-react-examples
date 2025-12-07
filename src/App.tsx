import React from 'react'
import { Link } from 'react-router-dom'
import AppRoutes from './routes'
import './App.css'

// 自动获取所有页面
const pageModules = require.context('./pages', true, /index\.tsx$/, 'sync')

// 从文件路径中提取页面名称
function getPageName(path: string): string | null {
  const match = path.match(/\.\/([^/]+)\/index\.tsx$/)
  return match ? match[1] : null
}

// 页面名称的中文映射
const pageNameMap: Record<string, string> = {
  home: '首页',
  about: '关于我们',
  contact: '联系我们',
  products: '产品',
}

function App(): React.JSX.Element {
  // 自动生成所有页面的导航链接
  const navLinks = pageModules.keys().map((path: string) => {
    const name = getPageName(path)
    return name ? {
      path: `/pages/${name}`,
      name: name,
      displayName: pageNameMap[name] || name
    } : null
  }).filter(Boolean) as Array<{ path: string; name: string; displayName: string }>

  return (
    <div className="app">
      {/* 导航栏 - 自动生成所有页面的链接 */}
      <nav className="nav">
        <h2>页面导航（自动生成）</h2>
        <div className="nav-links">
          {navLinks.map(({ path, displayName }) => (
            <Link key={path} to={path} className="nav-link">
              {displayName}
            </Link>
          ))}
        </div>
      </nav>

      {/* 路由内容区域 */}
      <main>
        <AppRoutes />
      </main>
    </div>
  )
}

export default App

