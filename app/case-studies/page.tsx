"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { motion } from "framer-motion"
import {
    ArrowRight,
    FileText,
    BarChart3,
    ClipboardList,
    Users,
    Shield,
    Calculator,
    MessageSquare,
    Calendar,
    CheckCircle2,
    ExternalLink,
    Building,
} from "lucide-react"
import Navigation from "@/components/navigation"

// ───────────────────── 타입 ─────────────────────
interface AppFeature {
    icon: string
    title: string
    description: string
}

interface AppShowcaseItem {
    id: string
    title: string
    subtitle: string
    description: string
    color: string
    gradient: string
    lucideIcon: any
    category: string
    categoryLabel: string
    features: AppFeature[]
    highlights: string[]
    targetUsers: string[]
}

// ───────────────────── 카테고리 ─────────────────────
const categories = [
    { id: "all", label: "전체", color: "from-blue-500 to-purple-500" },
    { id: "hrms", label: "인사관리", color: "from-teal-500 to-emerald-400" },
    { id: "payroll", label: "급여/보험", color: "from-indigo-500 to-blue-400" },
    { id: "ai", label: "AI 솔루션", color: "from-green-500 to-lime-400" },
    { id: "compliance", label: "법규 준수", color: "from-pink-500 to-rose-400" },
]

// ───────────────────── 앱 데이터 ─────────────────────
const appData: AppShowcaseItem[] = [
    {
        id: "hr-portal",
        title: "HR 포털",
        subtitle: "통합 인사관리 플랫폼",
        description:
            "근로자 정보관리, 조직도, 인사발령, 근무평가까지 기업의 모든 인사 업무를 하나의 플랫폼에서 관리하는 통합 HR 포털입니다.",
        color: "#007c77",
        gradient: "linear-gradient(135deg, #007c77 0%, #00a99d 100%)",
        lucideIcon: Users,
        category: "hrms",
        categoryLabel: "인사관리",
        features: [
            { icon: "👤", title: "근로자 정보 관리", description: "입사부터 퇴사까지 전 생애주기 관리" },
            { icon: "🏢", title: "조직도 관리", description: "부서/직급 체계 시각화 관리" },
            { icon: "📋", title: "인사발령 관리", description: "승진, 전보, 겸직 등 발령 이력" },
            { icon: "📊", title: "근무평가", description: "KPI, 역량평가 다면평가 시스템" },
        ],
        highlights: ["근로자 전 생애주기 관리", "조직도 실시간 반영", "다면평가 시스템"],
        targetUsers: ["인사팀", "경영진"],
    },
    {
        id: "attendance",
        title: "근태관리",
        subtitle: "출퇴근 및 근무시간 관리",
        description:
            "모바일 출퇴근 체크, GPS 기반 현장 출근, 유연근무제/재택근무 지원까지 — 다양한 근무 형태에 맞는 근태관리 솔루션입니다.",
        color: "#4c1a57",
        gradient: "linear-gradient(135deg, #4c1a57 0%, #7b2d8e 100%)",
        lucideIcon: Calendar,
        category: "hrms",
        categoryLabel: "인사관리",
        features: [
            { icon: "📱", title: "모바일 출퇴근", description: "스마트폰으로 간편 출퇴근 체크" },
            { icon: "📍", title: "GPS 출근 인증", description: "현장근무 위치 기반 출근 확인" },
            { icon: "🕐", title: "유연근무 지원", description: "시차출퇴근, 선택근무 자동 관리" },
            { icon: "📊", title: "근무시간 분석", description: "연장/야간/휴일근무 자동 집계" },
        ],
        highlights: ["모바일 출퇴근 체크", "52시간 근무 자동 모니터링", "연장근무 자동 집계"],
        targetUsers: ["근로자", "인사팀"],
    },
    {
        id: "payroll",
        title: "급여관리",
        subtitle: "급여 계산 및 명세서 발급",
        description:
            "기본급, 수당, 공제를 자동으로 계산하고 급여명세서를 발급하는 시스템입니다. 4대보험, 소득세 자동 계산을 지원합니다.",
        color: "#3b28cc",
        gradient: "linear-gradient(135deg, #3b28cc 0%, #5b4de6 100%)",
        lucideIcon: Calculator,
        category: "payroll",
        categoryLabel: "급여/보험",
        features: [
            { icon: "💰", title: "급여 자동 계산", description: "기본급, 수당, 공제 자동 산정" },
            { icon: "📄", title: "급여명세서", description: "전자 급여명세서 자동 발송" },
            { icon: "🏦", title: "4대보험 처리", description: "취득/상실/보수총액 자동 처리" },
            { icon: "📊", title: "원천세 신고", description: "소득세, 지방세 자동 계산" },
        ],
        highlights: ["급여 자동계산", "4대보험 자동처리", "전자 급여명세서"],
        targetUsers: ["인사팀", "근로자"],
    },
    {
        id: "contract",
        title: "전자근로계약",
        subtitle: "근로계약서 자동생성 및 전자서명",
        description:
            "근로 형태(정규직, 계약직, 파트타임 등)에 맞는 근로계약서를 자동으로 생성하고 전자서명으로 체결하는 시스템입니다.",
        color: "#230007",
        gradient: "linear-gradient(135deg, #5a1a2a 0%, #8b3a4a 100%)",
        lucideIcon: FileText,
        category: "compliance",
        categoryLabel: "법규 준수",
        features: [
            { icon: "📝", title: "계약서 자동생성", description: "근로 형태별 맞춤 계약서 생성" },
            { icon: "✍️", title: "전자서명", description: "모바일/PC 전자서명 지원" },
            { icon: "📁", title: "계약 이력 관리", description: "갱신, 변경 이력 자동 보관" },
            { icon: "⚖️", title: "법적 요건 준수", description: "근로기준법 필수 조항 자동 반영" },
        ],
        highlights: ["근로형태별 맞춤 계약서", "전자서명 체결", "법적 요건 자동 반영"],
        targetUsers: ["인사팀", "근로자"],
    },
    {
        id: "leave",
        title: "연차/휴가관리",
        subtitle: "연차 자동계산 및 휴가 신청",
        description:
            "입사일 기준 연차 자동 발생, 사용/잔여 현황 관리, 휴가 신청/승인 워크플로우를 제공하는 시스템입니다.",
        color: "#a40606",
        gradient: "linear-gradient(135deg, #a40606 0%, #d63031 100%)",
        lucideIcon: ClipboardList,
        category: "hrms",
        categoryLabel: "인사관리",
        features: [
            { icon: "📅", title: "연차 자동계산", description: "입사일 기준 연차 자동 발생" },
            { icon: "✅", title: "휴가 신청/승인", description: "모바일 휴가 신청 워크플로우" },
            { icon: "📊", title: "사용 현황", description: "잔여 연차, 사용률 실시간 확인" },
            { icon: "⚠️", title: "미사용 알림", description: "연차 소진 독려 자동 알림" },
        ],
        highlights: ["연차 자동 발생/계산", "모바일 휴가 신청", "미사용 연차 자동 알림"],
        targetUsers: ["근로자", "인사팀"],
    },
    {
        id: "nomutalk",
        title: "노무톡",
        subtitle: "AI 노동법 자동상담",
        description:
            "Gemini AI와 RAG 기술을 결합한 노동법 AI 자동상담 서비스입니다. 퇴직금, 연차, 해고 등 다양한 노동법 상담을 24시간 제공합니다.",
        color: "#3e5622",
        gradient: "linear-gradient(135deg, #3e5622 0%, #5a7d32 100%)",
        lucideIcon: MessageSquare,
        category: "ai",
        categoryLabel: "AI 솔루션",
        features: [
            { icon: "🤖", title: "AI 법률 상담", description: "노동법 기반 AI 자동상담" },
            { icon: "📚", title: "RAG 법률 검색", description: "최신 법률 데이터 기반 정확한 답변" },
            { icon: "📊", title: "이슈 시각화", description: "노동 이슈 자동 분석 및 그래프화" },
            { icon: "📄", title: "문서 자동생성", description: "진정서, 탄원서 자동 생성" },
        ],
        highlights: ["24시간 AI 법률 상담", "RAG 기반 정확한 법률 검색", "노동 문서 자동 생성"],
        targetUsers: ["근로자", "인사팀"],
    },
    {
        id: "retirement",
        title: "퇴직금 계산기",
        subtitle: "퇴직금/퇴직연금 자동산정",
        description:
            "근속기간, 평균임금을 기반으로 퇴직금을 자동 계산하고, DC/DB형 퇴직연금 관리까지 지원하는 시스템입니다.",
        color: "#ea580c",
        gradient: "linear-gradient(135deg, #ea580c 0%, #f97316 100%)",
        lucideIcon: BarChart3,
        category: "payroll",
        categoryLabel: "급여/보험",
        features: [
            { icon: "💰", title: "퇴직금 자동계산", description: "평균임금 기반 정밀 계산" },
            { icon: "📈", title: "퇴직연금 관리", description: "DC/DB형 퇴직연금 통합 관리" },
            { icon: "📊", title: "시뮬레이션", description: "퇴직 시점별 예상 금액 시뮬레이션" },
            { icon: "📋", title: "신고 자동화", description: "퇴직소득세 자동 계산/신고" },
        ],
        highlights: ["퇴직금 자동 산정", "퇴직연금 DC/DB 관리", "퇴직소득세 자동 계산"],
        targetUsers: ["인사팀", "경영진"],
    },
    {
        id: "compliance",
        title: "취업규칙 관리",
        subtitle: "취업규칙 작성 및 변경 관리",
        description:
            "기업 규모와 업종에 맞는 취업규칙을 AI로 자동 생성하고, 변경 이력과 신고 절차를 체계적으로 관리하는 시스템입니다.",
        color: "#3f8efc",
        gradient: "linear-gradient(135deg, #3f8efc 0%, #6db3f2 100%)",
        lucideIcon: Shield,
        category: "compliance",
        categoryLabel: "법규 준수",
        features: [
            { icon: "📝", title: "AI 규칙 생성", description: "업종/규모별 맞춤 취업규칙 생성" },
            { icon: "📋", title: "변경 이력 관리", description: "조항별 변경 내역 추적" },
            { icon: "👥", title: "의견 청취", description: "근로자 과반수 의견 청취 관리" },
            { icon: "📤", title: "신고 관리", description: "고용노동부 신고 절차 관리" },
        ],
        highlights: ["AI 취업규칙 자동 생성", "변경 이력 추적", "법정 신고 절차 관리"],
        targetUsers: ["인사팀", "경영진"],
    },
    {
        id: "hr-analytics",
        title: "HR 분석 대시보드",
        subtitle: "인사 데이터 분석 및 인사이트",
        description:
            "기업의 인사 데이터를 실시간으로 분석하여 이직률, 인건비 추이, 근무 패턴 등의 인사이트를 제공하는 대시보드입니다.",
        color: "#d946ef",
        gradient: "linear-gradient(135deg, #d946ef 0%, #e879f9 100%)",
        lucideIcon: Building,
        category: "ai",
        categoryLabel: "AI 솔루션",
        features: [
            { icon: "📊", title: "이직률 분석", description: "부서별/직급별 이직률 추이 분석" },
            { icon: "💰", title: "인건비 분석", description: "부서별 인건비 추이 및 예측" },
            { icon: "⏰", title: "근무 패턴 분석", description: "근무시간, 초과근무 패턴 파악" },
            { icon: "🎯", title: "인력 수급 예측", description: "AI 기반 최적 인력 배치 제안" },
        ],
        highlights: ["이직률 예측 분석", "인건비 추이 분석", "AI 인력 최적화"],
        targetUsers: ["경영진", "인사팀"],
    },
]

// ───────────────────── 애니메이션 ─────────────────────
const sectionVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, staggerChildren: 0.1 },
    },
}

const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: (i: number) => ({
        opacity: 1,
        y: 0,
        transition: { duration: 0.5, delay: i * 0.08 },
    }),
}

// ───────────────────── 대상 유저 색상 ─────────────────────
const userColors: Record<string, string> = {
    근로자: "text-blue-400 bg-blue-500/10 border-blue-500/20",
    인사팀: "text-green-400 bg-green-500/10 border-green-500/20",
    경영진: "text-pink-400 bg-pink-500/10 border-pink-500/20",
}

// ───────────────────── 메인 컴포넌트 ─────────────────────
export default function CaseStudiesPage() {
    const [activeCategory, setActiveCategory] = useState("all")

    const filteredApps =
        activeCategory === "all"
            ? appData
            : appData.filter((app) => app.category === activeCategory)

    return (
        <div className="min-h-screen bg-[#000011] text-white overflow-hidden">
            <Navigation />

            {/* Hero Section */}
            <section className="relative pt-32 pb-20">
                {/* Background blobs */}
                <motion.div
                    className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-blue-500/10 rounded-full blur-[120px] z-0"
                    animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0.15, 0.3, 0.15],
                    }}
                    transition={{
                        duration: 15,
                        repeat: Number.POSITIVE_INFINITY,
                        ease: "linear",
                    }}
                />
                <motion.div
                    className="absolute bottom-1/4 right-1/4 w-[350px] h-[350px] bg-purple-500/10 rounded-full blur-[100px] z-0"
                    animate={{
                        x: [-30, 30, -30],
                        y: [20, -20, 20],
                        opacity: [0.1, 0.25, 0.1],
                    }}
                    transition={{
                        duration: 20,
                        repeat: Number.POSITIVE_INFINITY,
                        ease: "linear",
                    }}
                />

                <div className="container mx-auto px-4 relative z-10">
                    <motion.div
                        initial="hidden"
                        animate="visible"
                        variants={sectionVariants}
                        className="text-center max-w-4xl mx-auto"
                    >
                        <div className="flex items-center justify-center gap-2 mb-6">
                            <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                            <h2 className="text-xl text-blue-400">Solutions</h2>
                        </div>

                        <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white via-blue-200 to-purple-200 text-transparent bg-clip-text">
                            노무 분야 솔루션 포트폴리오
                        </h1>

                        <p className="text-lg md:text-xl text-gray-300 mb-4 max-w-3xl mx-auto">
                            노무닷컴이 개발한{" "}
                            <span className="text-blue-400 font-semibold">기업 인사/노무관리 솔루션</span>을
                            소개합니다.
                        </p>
                        <p className="text-gray-400 mb-10 max-w-2xl mx-auto">
                            인사관리, 급여/보험, AI 솔루션, 법규 준수까지 — 기업의 모든 노무 업무를
                            디지털로 혁신합니다.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Stats Bar */}
            <section className="relative z-10 border-y border-white/10">
                <div className="container mx-auto px-4 py-10">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                        {[
                            { value: "9", label: "솔루션 모듈" },
                            { value: "4", label: "서비스 카테고리" },
                            { value: "3", label: "사용자 유형" },
                            { value: "AI", label: "노동법 자동상담" },
                        ].map((stat, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: idx * 0.1 }}
                                viewport={{ once: true }}
                            >
                                <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 text-transparent bg-clip-text">
                                    {stat.value}
                                </div>
                                <div className="text-sm text-gray-400 mt-1">{stat.label}</div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Category Filter + App Cards */}
            <section className="py-20 relative">
                <div className="container mx-auto px-4 relative z-10">
                    {/* Category Tabs */}
                    <motion.div
                        className="flex flex-wrap justify-center gap-3 mb-16"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        {categories.map((cat) => (
                            <button
                                key={cat.id}
                                onClick={() => setActiveCategory(cat.id)}
                                className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 border ${activeCategory === cat.id
                                        ? `bg-gradient-to-r ${cat.color} text-white border-transparent shadow-lg`
                                        : "bg-white/5 text-gray-300 border-white/10 hover:bg-white/10 hover:border-white/20"
                                    }`}
                            >
                                {cat.label}
                            </button>
                        ))}
                    </motion.div>

                    {/* App Cards Grid */}
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredApps.map((app, index) => {
                            const Icon = app.lucideIcon
                            return (
                                <motion.div
                                    key={app.id}
                                    custom={index}
                                    variants={cardVariants}
                                    initial="hidden"
                                    whileInView="visible"
                                    viewport={{ once: true, amount: 0.1 }}
                                    whileHover={{ y: -6, transition: { duration: 0.2 } }}
                                    className="bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 hover:border-white/25 transition-all duration-300 overflow-hidden group"
                                >
                                    {/* Card Header with Gradient */}
                                    <div
                                        className="relative p-6 pb-4"
                                        style={{ background: app.gradient }}
                                    >
                                        <div className="absolute inset-0 bg-black/20"></div>
                                        <div className="relative z-10">
                                            <div className="flex items-center gap-3 mb-3">
                                                <div className="w-11 h-11 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                                                    <Icon className="w-5 h-5 text-white" />
                                                </div>
                                                <div>
                                                    <h3 className="text-lg font-bold text-white">{app.title}</h3>
                                                    <p className="text-xs text-white/70">{app.subtitle}</p>
                                                </div>
                                            </div>
                                            <span className="inline-block text-[10px] font-semibold px-2.5 py-1 rounded-full bg-white/15 text-white/90">
                                                {app.categoryLabel}
                                            </span>
                                        </div>
                                    </div>

                                    {/* Card Body */}
                                    <div className="p-6 pt-5">
                                        <p className="text-sm text-gray-300 mb-5 leading-relaxed line-clamp-3">
                                            {app.description}
                                        </p>

                                        {/* Features */}
                                        <div className="grid grid-cols-2 gap-2 mb-5">
                                            {app.features.map((feat, i) => (
                                                <div
                                                    key={i}
                                                    className="flex items-start gap-2 p-2 rounded-lg bg-white/[0.03]"
                                                >
                                                    <span className="text-base leading-none mt-0.5">{feat.icon}</span>
                                                    <span className="text-xs text-gray-300 leading-tight">{feat.title}</span>
                                                </div>
                                            ))}
                                        </div>

                                        {/* Highlights */}
                                        <div className="space-y-1.5 mb-5">
                                            {app.highlights.map((hl, i) => (
                                                <div key={i} className="flex items-center gap-2">
                                                    <CheckCircle2
                                                        className="w-3.5 h-3.5 flex-shrink-0"
                                                        style={{ color: app.color }}
                                                    />
                                                    <span className="text-xs text-gray-400">{hl}</span>
                                                </div>
                                            ))}
                                        </div>

                                        {/* Target Users */}
                                        <div className="flex items-center pt-4 border-t border-white/5">
                                            <div className="flex gap-1.5">
                                                {app.targetUsers.map((user) => (
                                                    <span
                                                        key={user}
                                                        className={`text-[10px] font-medium px-2 py-0.5 rounded-full border ${userColors[user] || "text-gray-400 bg-gray-500/10 border-gray-500/20"
                                                            }`}
                                                    >
                                                        {user}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            )
                        })}
                    </div>
                </div>
            </section>

            {/* Bottom CTA */}
            <section className="py-20 relative">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#050520] z-0"></div>
                <div className="container mx-auto px-4 relative z-10">
                    <motion.div
                        className="text-center max-w-3xl mx-auto"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-3xl md:text-4xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-purple-400 text-transparent bg-clip-text">
                            우리 회사에 맞는 인사관리 시스템이 필요하신가요?
                        </h2>
                        <p className="text-gray-300 mb-10 text-lg">
                            노무닷컴은 기업 인사/노무 분야에 특화된 솔루션을 개발합니다.{" "}
                            <br className="hidden md:block" />
                            맞춤형 인사관리 플랫폼 구축을 도와드리겠습니다.
                        </p>
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                            <Button className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white rounded-full px-8 py-3 text-lg transition-all duration-300 transform hover:scale-105 shadow-lg">
                                <Link href="/contact" className="flex items-center gap-2">
                                    프로젝트 문의하기
                                    <ArrowRight className="w-5 h-5" />
                                </Link>
                            </Button>
                            <a
                                href="https://nomutalk.web.app"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 border border-white/20 text-white hover:bg-white/10 rounded-full px-8 py-3 text-lg transition-all duration-300"
                            >
                                노무톡 체험하기
                                <ExternalLink className="w-5 h-5" />
                            </a>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-[#000011]/70 backdrop-blur-md py-16 relative z-10 border-t border-white/10">
                <div className="container mx-auto px-4">
                    <div className="flex flex-col md:flex-row justify-between items-center">
                        <p className="text-blue-200 text-sm mb-4 md:mb-0">© 2024 (주)청사에이아이. 모든 권리 보유.</p>
                        <div className="flex gap-6">
                            <Link href="/" className="text-blue-200 text-sm hover:text-white transition-colors">
                                홈으로
                            </Link>
                            <Link href="/contact" className="text-blue-200 text-sm hover:text-white transition-colors">
                                문의하기
                            </Link>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    )
}
