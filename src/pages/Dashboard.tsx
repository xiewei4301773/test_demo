import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

export default function Dashboard() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login', { replace: true })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <header className="border-b border-slate-700/50 bg-slate-800/40 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
          <h1 className="text-lg font-semibold text-white">后台管理系统</h1>
          <div className="flex items-center gap-4">
            <span className="text-sm text-slate-400">
              {user?.username}（{user?.email}）
            </span>
            <button onClick={handleLogout} className="btn-secondary py-2">
              退出登录
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8">
        <div className="rounded-2xl border border-slate-700/50 bg-slate-800/40 p-8 shadow-xl">
          <h2 className="text-xl font-semibold text-white">欢迎回来</h2>
          <p className="mt-2 text-slate-400">
            您已成功登录。这里是后台管理首页，可在此扩展菜单与业务页面。
          </p>
          <div className="mt-6 flex gap-3">
            <div className="rounded-lg border border-slate-600/50 bg-slate-700/30 px-4 py-3 text-sm text-slate-300">
              <span className="font-medium text-slate-200">用户 ID：</span>
              {user?.id}
            </div>
            <div className="rounded-lg border border-slate-600/50 bg-slate-700/30 px-4 py-3 text-sm text-slate-300">
              <span className="font-medium text-slate-200">注册时间：</span>
              {user?.createdAt
                ? new Date(user.createdAt).toLocaleString('zh-CN')
                : '-'}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
