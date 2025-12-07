import React from 'react'

function About(): React.JSX.Element {
  return (
    <div style={{ padding: '20px' }}>
      <h1>关于我们</h1>
      <p>这是 pages/about/index.tsx 页面</p>
      <p>你可以通过访问 <code>/pages/about</code> 路由来访问这个页面</p>
      <p>这是一个示例页面，展示如何使用 pages 文件夹结构来组织你的页面</p>
    </div>
  )
}

export default About

