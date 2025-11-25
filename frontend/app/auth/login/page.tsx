"use client";
import AuthForm from '@/components/forms/AuthForm'
import API from '@/services/api'
import Link from 'next/link'

export default function LoginPage() {
  const handleLogin = async (data: any) => {
    try {
      const res = await API.post('/auth/login', { usernameOrEmail: data.usernameOrEmail, password: data.password })
      localStorage.setItem('token', res.data.token)
      // Store user info for dropdown display
      if (res.data.username) {
        localStorage.setItem('userInfo', JSON.stringify({
          username: res.data.username,
          email: res.data.email,
          roles: res.data.roles
        }))
      }
      // Redirect based on role
      const isAdmin = res.data.roles?.includes('ROLE_ADMIN') || res.data.roles?.includes('ADMIN')
      if (isAdmin) {
        window.location.href = '/admin/dashboard'
      } else {
        window.location.href = '/'
      }
    } catch {
      alert('Login failed - check your credentials')
    }
  }

  return (
    <div className="py-16 grid place-items-center min-h-[calc(100vh-4rem)]">
      <div className="card w-full max-w-md p-8">
        <div className="text-center mb-8">
          <div className="size-12 text-primary mx-auto mb-3">
            <svg fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2L1 9l4 12h14l4-12L12 2zm0 3.5l6.5 4.5-2.5 7.5H8l-2.5-7.5L12 5.5z"></path>
            </svg>
          </div>
          <h1 className="text-2xl font-bold mb-2 text-[#181411] dark:text-gray-200">Chào mừng trở lại!</h1>
          <p className="text-[#897561] dark:text-gray-400">Đăng nhập để tiếp tục mua sắm</p>
        </div>
        <AuthForm mode="login" onSubmit={handleLogin} />
        <p className="mt-6 text-center text-sm text-[#897561] dark:text-gray-400">
          Chưa có tài khoản?{' '}
          <Link className="text-primary hover:opacity-80 font-medium transition-colors" href="/auth/register">Tạo tài khoản</Link>
        </p>
      </div>
    </div>
  )
}


