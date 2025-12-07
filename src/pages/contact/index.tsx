import React from 'react'

function Contact(): React.JSX.Element {
  return (
    <div style={{ padding: '20px' }}>
      <h1>联系我们</h1>
      <p>这是 pages/contact/index.tsx 页面</p>
      <p>你可以通过访问 <code>/pages/contact</code> 路由来访问这个页面</p>
      <div style={{ marginTop: '20px' }}>
        <h2>联系方式</h2>
        <p>邮箱: example@email.com</p>
        <p>电话: 123-456-7890</p>
      </div>
    </div>
  )
}

export default Contact

