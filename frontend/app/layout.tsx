import './globals.css'
import type { Metadata } from 'next'
import { Be_Vietnam_Pro } from 'next/font/google'
import Navbar from '@/components/Navbar'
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
      <body className={`${beVietnamPro.className} font-display`} style={{background: '#fffaf3', color: '#3b2f2f'}}>
        <div className="relative flex min-h-screen w-full flex-col group/design-root overflow-x-hidden">
          <div className="layout-container flex h-full grow flex-col">
            <Navbar />
            <main className="flex flex-1 justify-center">
              <div className="w-full" style={{maxWidth: '1200px', margin: '0 auto'}}>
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





