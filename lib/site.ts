export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://nomudotcom-795d0.web.app"

export const COMPANY = {
  brand: "노무닷컴",
  legalName: "주식회사 청사에이아이",
  ceo: "성시웅",
  bizNumber: "512-88-03060",
  corpNumber: "160111-0700462",
  phone: "070-4448-6960",
  email: "contact@nomu.com",
  address: {
    street: "청사로 228, 11층 1110호",
    locality: "대전광역시 서구",
    postalCode: "35209",
    country: "KR",
  },
  foundingDate: "2024-09-12",
} as const

export const ROUTES = [
  { path: "/", priority: 1.0, changeFrequency: "weekly" as const },
  { path: "/case-studies", priority: 0.9, changeFrequency: "monthly" as const },
  { path: "/ai-services", priority: 0.9, changeFrequency: "monthly" as const },
  { path: "/attendance-tech", priority: 0.9, changeFrequency: "monthly" as const },
  { path: "/compliance", priority: 0.9, changeFrequency: "monthly" as const },
  { path: "/integrations", priority: 0.8, changeFrequency: "monthly" as const },
  { path: "/policy-fund", priority: 0.8, changeFrequency: "monthly" as const },
  { path: "/pricing/tco", priority: 0.9, changeFrequency: "monthly" as const },
  { path: "/blog", priority: 0.8, changeFrequency: "weekly" as const },
  { path: "/pricing", priority: 0.85, changeFrequency: "monthly" as const },
  { path: "/software-services", priority: 0.7, changeFrequency: "monthly" as const },
  { path: "/how-we-work-page", priority: 0.7, changeFrequency: "monthly" as const },
  { path: "/our-advantages", priority: 0.7, changeFrequency: "monthly" as const },
  { path: "/estimate", priority: 0.8, changeFrequency: "monthly" as const },
  { path: "/contact", priority: 0.8, changeFrequency: "monthly" as const },
  { path: "/tech-stack", priority: 0.5, changeFrequency: "yearly" as const },
  { path: "/software-tech-stack", priority: 0.5, changeFrequency: "yearly" as const },
]
