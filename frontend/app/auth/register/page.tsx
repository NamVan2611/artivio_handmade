"use client";
import AuthForm from '@/components/forms/AuthForm'
import API from '@/services/api'

export default function RegisterPage() {
  const handleRegister = async (data: any) => {
    try {
      // Validate password length on frontend
      if (data.password && data.password.length < 6) {
        alert('Password must be at least 6 characters long')
        return
      }
      
      await API.post('/auth/register', data)
      alert('Account created successfully! Please login.')
      window.location.href = '/auth/login'
    } catch (error: any) {
      console.error('Registration error:', error)
      console.error('Error response:', error.response?.data)
      
      let errorMessage = 'Registration failed. Please check your input and try again.'
      
      if (error.response?.data) {
        const responseData = error.response.data
        if (responseData.message) {
          errorMessage = responseData.message
        } else if (responseData.errors) {
          // Handle validation errors
          const errorFields = Object.keys(responseData.errors)
          const errorMessages = errorFields.map((field: string) => {
            return `${field}: ${responseData.errors[field]}`
          })
          errorMessage = 'Validation errors:\n' + errorMessages.join('\n')
        }
      }
      
      alert(errorMessage)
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
          <h1 className="text-2xl font-bold mb-2 text-[#181411] dark:text-gray-200">Tham gia Artivio</h1>
          <p className="text-[#897561] dark:text-gray-400">Tạo tài khoản để bắt đầu mua sắm</p>
        </div>
        <AuthForm mode="register" onSubmit={handleRegister} />
      </div>
    </div>
  )
}





