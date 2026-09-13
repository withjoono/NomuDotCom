import type React from "react"
import type { Metadata } from "next"
import "./globals.css"
import { Inter } from "next/font/google"
import { ThemeProvider } from "@/components/theme-provider"
import { COMPANY, SITE_URL } from "@/lib/site"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "노무닷컴 - 노무 분야 전문 소프트웨어 개발사",
    template: "%s | 노무닷컴",
  },
  description:
    "인사관리 플랫폼, 근태·급여 시스템, 전자근로계약, 노동법 AI까지. 노무 분야에만 특화해 개발하는 소프트웨어 개발사 노무닷컴입니다.",
  keywords: [
    "노무 시스템 개발",
    "인사관리 시스템",
    "근태관리 시스템",
    "급여 시스템 개발",
    "전자근로계약서",
    "노동법 AI",
    "취업규칙 관리",
    "HR 솔루션 개발",
  ],
  applicationName: "노무닷컴",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "노무닷컴",
    locale: "ko_KR",
    url: SITE_URL,
    title: "노무닷컴 - 노무 분야 전문 소프트웨어 개발사",
    description:
      "인사관리 플랫폼, 근태·급여 시스템, 전자근로계약, 노동법 AI까지. 노무 분야에만 특화해 개발합니다.",
  },
  twitter: {
    card: "summary",
    title: "노무닷컴 - 노무 분야 전문 소프트웨어 개발사",
    description: "노무 분야에 특화된 인사관리·근태·급여·노동법 AI 솔루션 개발사",
  },
  robots: { index: true, follow: true },
}

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: COMPANY.brand,
  legalName: COMPANY.legalName,
  url: SITE_URL,
  logo: `${SITE_URL}/nomu-logo.svg`,
  image: `${SITE_URL}/nomu-logo.svg`,
  description:
    "노무 분야에 특화된 소프트웨어 개발사. 인사관리 플랫폼, 근태·급여 시스템, 전자근로계약, 취업규칙 관리, 노동법 AI 솔루션을 개발합니다.",
  foundingDate: COMPANY.foundingDate,
  founder: { "@type": "Person", name: COMPANY.ceo },
  telephone: COMPANY.phone,
  email: COMPANY.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: COMPANY.address.street,
    addressLocality: COMPANY.address.locality,
    postalCode: COMPANY.address.postalCode,
    addressCountry: COMPANY.address.country,
  },
  areaServed: { "@type": "Country", name: "대한민국" },
  knowsAbout: ["노동법", "인사관리 시스템", "근태관리", "급여 계산", "전자근로계약", "취업규칙", "4대보험"],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "노무 솔루션 개발 서비스",
    itemListElement: [
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "인사관리 플랫폼 개발" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "근태·급여 시스템 개발" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "전자근로계약 시스템 개발" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "노동법 AI 상담 솔루션 개발" } },
    ],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={inter.className}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
