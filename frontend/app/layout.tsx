import './globals.css'
import type { Metadata } from 'next'
import { Be_Vietnam_Pro } from 'next/font/google'
import { Suspense } from 'react'
import Navbar from '@/components/Navbar'
import CategoriesBar from '@/components/CategoriesBar'
import Footer from '@/components/Footer'

const beVietnamPro = Be_Vietnam_Pro({ 
  subsets: ['latin'],
  weight: ['400', '500', '700', '900']
})

export const metadata: Metadata = {
  title: 'Handmade Crafts - Nơi mỗi sản phẩm kể một câu chuyện',
  description: 'Handmade & décor store',
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="vi" className="light">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined" rel="stylesheet" />
      </head>
      <body className={`${beVietnamPro.className} font-display bg-background-light dark:bg-background-dark text-[#181411] dark:text-gray-200`}>
        <div className="relative flex min-h-screen w-full flex-col group/design-root overflow-x-hidden">
          <div className="layout-container flex h-full grow flex-col">
            <Navbar />
            <Suspense fallback={null}>
              <CategoriesBar />
            </Suspense>
            <main className="flex flex-1 justify-center py-5">
              <div className="layout-content-container flex flex-col w-full max-w-5xl px-4">
                {children}
              </div>
            </main>
            <Footer />
          </div>
        </div>
      </body>
    </html>
  )
}





