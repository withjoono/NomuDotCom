import type React from "react"
import "./globals.css"
import { Inter } from "next/font/google"
import { ThemeProvider } from "@/components/theme-provider"

const inter = Inter({ subsets: ["latin"] })

export const metadata = {
  title: "노무닷컴 - 노무 분야 디지털 혁신 파트너",
  description: "기업 인사관리 플랫폼, 노무관리 시스템, 노동법 AI 솔루션 전문 개발사. 홈페이지, 플랫폼, AI 솔루션을 노무 분야에 특화하여 개발합니다.",
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
