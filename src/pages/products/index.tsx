import React from 'react'

function Products(): React.JSX.Element {
  return (
    <div style={{ padding: '20px' }}>
      <h1>产品页面</h1>
      <p>这是 pages/products/index.tsx 页面</p>
      <p>🎉 这个页面是自动路由的！你只需要创建文件夹和 index.tsx，就能直接访问了！</p>
      <p>访问路径：<code>/pages/products</code></p>
      <div style={{ marginTop: '20px' }}>
        <h2>产品列表</h2>
        <ul>
          <li>产品 1</li>
          <li>产品 2</li>
          <li>产品 3</li>
        </ul>
      </div>
    </div>
  )
}

export default Products

