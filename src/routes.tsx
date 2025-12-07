import React, { Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'

// 使用 Webpack 的 require.context 自动导入所有页面
// 这会扫描 ./pages 文件夹下的所有 index.tsx 文件
const pageModules = require.context('./pages', true, /index\.tsx$/, 'sync')

// 从文件路径中提取页面名称
function getPageName(path: string): string | null {
  const match = path.match(/\.\/([^/]+)\/index\.tsx$/)
  return match ? match[1] : null
}

// 定义路由配置的类型
interface RouteConfig {
  path: string
  component: React.ComponentType
  name: string
}

// 创建路由配置
function AppRoutes(): React.JSX.Element {
  // 将导入的模块转换为路由配置
  const routes: RouteConfig[] = pageModules.keys().map((path: string) => {
    const pageName = getPageName(path)
    if (!pageName) return null
    
    // 获取默认导出的组件
    const module = pageModules(path)
    const Component = module.default
    
    return {
      path: `/pages/${pageName}`,
      component: Component,
      name: pageName
    }
  }).filter((route): route is RouteConfig => route !== null)

  // 获取首页（如果有 home 页面，就使用它作为首页）
  const homePage = routes.find(route => route.name === 'home')
  const HomeComponent = homePage?.component

  return (
    <Routes>
      {/* 首页路由 - 如果有 home 页面，就使用它作为首页 */}
      {HomeComponent && (
        <Route 
          path="/" 
          element={
            <Suspense fallback={<div>加载中...</div>}>
              <HomeComponent />
            </Suspense>
          } 
        />
      )}
      
      {/* 自动生成所有页面的路由 */}
      {routes.map(({ path, component: Component }) => (
        <Route
          key={path}
          path={path}
          element={
            <Suspense fallback={<div>加载中...</div>}>
              <Component />
            </Suspense>
          }
        />
      ))}
      
      {/* 404 页面 */}
      <Route 
        path="*" 
        element={
          <div style={{ padding: '20px' }}>
            <h1>404 - 页面未找到</h1>
            <p>你访问的页面不存在</p>
            <p>可用的页面：</p>
            <ul>
              {routes.map(({ path, name }) => (
                <li key={path}>
                  <a href={path}>{path}</a> ({name})
                </li>
              ))}
            </ul>
          </div>
        } 
      />
    </Routes>
  )
}

export default AppRoutes

