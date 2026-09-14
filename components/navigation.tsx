"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { ArrowRight, ChevronDown, Menu, X, ExternalLink } from "lucide-react"

type NavChild = { label: string; href: string; external?: boolean }
type NavItem = { label: string; href?: string; external?: boolean; children?: NavChild[] }

export const NAV_ITEMS: NavItem[] = [
  { label: "홈", href: "/" },
  { label: "구축 사례", href: "/case-studies" },
  {
    label: "솔루션",
    children: [
      { label: "근태 인증 기술", href: "/attendance-tech" },
      { label: "노동법 컴플라이언스", href: "/compliance" },
      { label: "ERP·레거시 연동", href: "/integrations" },
    ],
  },
  {
    label: "서비스",
    children: [
      { label: "노무 AI 솔루션", href: "/ai-services" },
      { label: "소프트웨어 개발", href: "/software-services" },
      { label: "가격 안내", href: "/pricing" },
      { label: "TCO 계산기", href: "/pricing/tco" },
      { label: "정부 지원사업 활용", href: "/policy-fund" },
    ],
  },
  {
    label: "회사 소개",
    children: [
      { label: "작업 방식", href: "/how-we-work-page" },
      { label: "우리의 강점", href: "/our-advantages" },
      { label: "AI 기술 스택", href: "/tech-stack" },
      { label: "소프트웨어 기술 스택", href: "/software-tech-stack" },
    ],
  },
  { label: "인사이트", href: "/blog" },
  { label: "노무톡", href: "https://nomutalk.web.app", external: true },
]

export default function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [openGroup, setOpenGroup] = useState<string | null>(null)
  const pathname = usePathname()

  const isActive = (href?: string) => (href === "/" ? pathname === "/" : !!href && pathname.startsWith(href))

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#000011]/60 backdrop-blur-md border-b border-white/5">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <img src="/nomu-logo.svg" alt="노무닷컴 로고" className="w-9 h-9" width={36} height={36} />
            <span className="text-xl font-bold text-white">노무닷컴</span>
          </Link>

          {/* 데스크톱 메뉴 */}
          <nav className="hidden lg:flex items-center gap-7">
            {NAV_ITEMS.map((item) =>
              item.children ? (
                <div key={item.label} className="relative group">
                  <button
                    className="text-sm text-gray-200 hover:text-blue-400 transition-colors flex items-center gap-1 py-2"
                    aria-haspopup="true"
                  >
                    {item.label} <ChevronDown className="h-4 w-4" />
                  </button>
                  <div className="absolute left-0 top-full w-56 rounded-md shadow-lg bg-[#0a0a1a] border border-white/10 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                    <div className="py-1">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className={`block px-4 py-2 text-sm hover:bg-white/10 hover:text-blue-400 ${
                            isActive(child.href) ? "text-blue-400" : "text-gray-200"
                          }`}
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              ) : item.external ? (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-gray-200 hover:text-blue-400 transition-colors flex items-center gap-1"
                >
                  {item.label} <ExternalLink className="h-3.5 w-3.5" />
                </a>
              ) : (
                <Link
                  key={item.label}
                  href={item.href!}
                  className={`text-sm transition-colors hover:text-blue-400 ${
                    isActive(item.href) ? "text-blue-400" : "text-gray-200"
                  }`}
                >
                  {item.label}
                </Link>
              ),
            )}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <Link
              href="/estimate"
              className="text-sm text-white border border-white/20 hover:border-white/50 rounded-full px-5 py-2 transition-all duration-300"
            >
              AI 견적
            </Link>
            <Link
              href="/contact"
              className="text-sm bg-blue-600 hover:bg-blue-700 text-white rounded-full px-5 py-2 transition-all duration-300 flex items-center gap-2"
            >
              문의하기
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* 모바일 메뉴 버튼 */}
          <button
            className="lg:hidden text-white p-2 focus:outline-none"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="메뉴 열기"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* 모바일 메뉴 */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-50 bg-black/95 backdrop-blur-sm overflow-y-auto">
          <div className="flex flex-col min-h-full p-6">
            <div className="flex items-center justify-between mb-10">
              <Link href="/" className="flex items-center gap-2" onClick={() => setMobileMenuOpen(false)}>
                <img src="/nomu-logo.svg" alt="노무닷컴 로고" className="w-9 h-9" width={36} height={36} />
                <span className="text-lg font-bold text-white">노무닷컴</span>
              </Link>
              <button
                className="text-white p-2 focus:outline-none"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="메뉴 닫기"
              >
                <X size={24} />
              </button>
            </div>

            <nav className="flex flex-col gap-5">
              {NAV_ITEMS.map((item) =>
                item.children ? (
                  <div key={item.label} className="flex flex-col">
                    <button
                      className="text-lg text-white hover:text-blue-400 transition-colors flex items-center justify-between"
                      onClick={() => setOpenGroup(openGroup === item.label ? null : item.label)}
                    >
                      {item.label}
                      <ChevronDown
                        className={`h-5 w-5 transition-transform ${openGroup === item.label ? "rotate-180" : ""}`}
                      />
                    </button>
                    {openGroup === item.label && (
                      <div className="mt-3 flex flex-col gap-3 pl-4 border-l border-white/10">
                        {item.children.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            className="text-base text-gray-300 hover:text-blue-400 transition-colors"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ) : item.external ? (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-lg text-white hover:text-blue-400 transition-colors flex items-center gap-2"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.label} <ExternalLink className="h-4 w-4" />
                  </a>
                ) : (
                  <Link
                    key={item.label}
                    href={item.href!}
                    className="text-lg text-white hover:text-blue-400 transition-colors"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.label}
                  </Link>
                ),
              )}
            </nav>

            <div className="mt-10 flex flex-col gap-3">
              <Link
                href="/estimate"
                className="text-center border border-white/20 text-white rounded-full px-6 py-3 transition-all duration-300"
                onClick={() => setMobileMenuOpen(false)}
              >
                AI 견적 상담
              </Link>
              <Link
                href="/contact"
                className="text-center bg-blue-600 hover:bg-blue-700 text-white rounded-full px-6 py-3 transition-all duration-300"
                onClick={() => setMobileMenuOpen(false)}
              >
                문의하기
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
