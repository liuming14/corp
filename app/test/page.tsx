import { notFound } from 'next/navigation'
import React from 'react'

export default function Page() {
    notFound() // 触发当前页面的 notFound，展示当前页面的 not-found.js 页面，如果没有则展示全局的 not-found.js 页面
    return (
    <div>
      
    </div>
  )
}
