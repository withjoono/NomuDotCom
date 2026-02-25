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
    BookOpen,
    Swords,
    GraduationCap,
    Calendar,
    Users,
    School,
    CheckCircle2,
    ExternalLink,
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
    appUrl: string
}

// ───────────────────── 카테고리 ─────────────────────
const categories = [
    { id: "all", label: "전체", color: "from-blue-500 to-purple-500" },
    { id: "grade-management", label: "성적관리", color: "from-teal-500 to-emerald-400" },
    { id: "learning", label: "학습관리", color: "from-indigo-500 to-blue-400" },
    { id: "prediction", label: "입시예측", color: "from-green-500 to-lime-400" },
    { id: "user-specific", label: "사용자별", color: "from-pink-500 to-rose-400" },
]

// ───────────────────── 앱 데이터 ─────────────────────
const HUB_BASE = "https://www.geobukschool.kr"

const appData: AppShowcaseItem[] = [
    {
        id: "mysanggibu",
        title: "My 생기부",
        subtitle: "내신·비교과 관리 앱",
        description:
            "학교생활기록부의 모든 항목을 체계적으로 관리하고, AI 기반 분석을 통해 대학별 유불리를 파악할 수 있는 앱입니다.",
        color: "#007c77",
        gradient: "linear-gradient(135deg, #007c77 0%, #00a99d 100%)",
        lucideIcon: FileText,
        category: "grade-management",
        categoryLabel: "성적관리 앱",
        features: [
            { icon: "📄", title: "생기부 자동 파싱", description: "PDF 업로드만으로 자동 분류 및 분석" },
            { icon: "🤖", title: "AI 생기부 분석", description: "AI 사정관 시뮬레이션으로 강점/약점 분석" },
            { icon: "🎯", title: "대학별 유불리 평가", description: "지원 대학 맞춤 유불리 분석" },
            { icon: "📊", title: "교과 성적 관리", description: "내신 등급, 석차, 원점수 통합 관리" },
        ],
        highlights: ["생기부 PDF 자동 파싱", "AI 사정관 평가 시뮬레이션", "대학별 유불리 분석 (특허)"],
        targetUsers: ["학생", "학부모"],
        appUrl: `${HUB_BASE}/apps/mysanggibu`,
    },
    {
        id: "examhub",
        title: "Exam Hub",
        subtitle: "모의고사 성적·분석·오답 관리 앱",
        description:
            "학원시험, 학교 내신, 모의고사 성적을 한 곳에서 통합 관리하고, 성적 추이 분석과 오답 관리를 통해 효율적인 수험 전략을 세울 수 있습니다.",
        color: "#4c1a57",
        gradient: "linear-gradient(135deg, #4c1a57 0%, #7b2d8e 100%)",
        lucideIcon: BarChart3,
        category: "grade-management",
        categoryLabel: "성적관리 앱",
        features: [
            { icon: "📈", title: "성적 추이 분석", description: "과목별 성적 변화를 그래프로 파악" },
            { icon: "📝", title: "오답 관리", description: "틀린 문제 기록 및 유사 문항 추천" },
            { icon: "🏫", title: "시험 통합 관리", description: "학원·내신·모의고사 하나로" },
            { icon: "🎯", title: "목표 설정", description: "과목별 목표 등급 설정 및 추적" },
        ],
        highlights: ["학원시험/내신/모의고사 통합", "과목별 성적 추이 분석", "오답 관리 & 유사 문항 추천"],
        targetUsers: ["학생"],
        appUrl: `${HUB_BASE}/apps/examhub`,
    },
    {
        id: "studyplanner",
        title: "Study Planner",
        subtitle: "수험생 전문 학습 플래너",
        description:
            "수능까지의 장기 계획부터 오늘의 할 일까지 체계적으로 관리하는 학습 플래너입니다. 교과서와 참고서 분량을 자동 생성합니다.",
        color: "#3b28cc",
        gradient: "linear-gradient(135deg, #3b28cc 0%, #5b4de6 100%)",
        lucideIcon: ClipboardList,
        category: "learning",
        categoryLabel: "학습관리 앱",
        features: [
            { icon: "📅", title: "장기 계획 자동 생성", description: "수능까지 교과 분량 자동 생성" },
            { icon: "🔄", title: "주간 루틴 설정", description: "요일별 반복 루틴 자동 생성" },
            { icon: "📊", title: "학습 통계", description: "일별/주별/월별 달성률 분석" },
            { icon: "⏱️", title: "집중 타이머", description: "포모도로 기반 집중 타이머" },
        ],
        highlights: ["장기계획·주간 루틴 자동 생성", "교과서/참고서 분량 자동 생성", "선생님과 학습 현황 공유"],
        targetUsers: ["학생", "선생님"],
        appUrl: `${HUB_BASE}/apps/studyplanner`,
    },
    {
        id: "tutorboard",
        title: "Tutor Board",
        subtitle: "수업 현황 관리 앱",
        description:
            "선생님과 학생 간의 수업 계획, 진도, 과제, 테스트를 체계적으로 관리합니다. 3자(선생님-학생-학부모) 실시간 공유.",
        color: "#230007",
        gradient: "linear-gradient(135deg, #5a1a2a 0%, #8b3a4a 100%)",
        lucideIcon: BookOpen,
        category: "learning",
        categoryLabel: "학습관리 앱",
        features: [
            { icon: "📋", title: "수업 계획 관리", description: "커리큘럼과 진도 체계적 관리" },
            { icon: "📝", title: "과제/테스트 관리", description: "과제 출제 및 성적 기록" },
            { icon: "👥", title: "3자 공유 현황표", description: "선생님-학생-학부모 실시간 공유" },
            { icon: "📊", title: "수업 타임라인", description: "진행 내역 타임라인으로 파악" },
        ],
        highlights: ["수업 계획·진도 관리", "3자 공유 현황표", "과제/테스트 현황 추적"],
        targetUsers: ["선생님", "학생", "학부모"],
        appUrl: `${HUB_BASE}/apps/tutorboard`,
    },
    {
        id: "studyarena",
        title: "Study Arena",
        subtitle: "학습 경쟁으로 동기 부여",
        description:
            "친구들과 학습 성과를 비교하고 경쟁하며 동기를 부여하는 앱입니다. 클래스별 실시간 랭킹, 학습 배틀로 공부를 게임처럼.",
        color: "#a40606",
        gradient: "linear-gradient(135deg, #a40606 0%, #d63031 100%)",
        lucideIcon: Swords,
        category: "learning",
        categoryLabel: "학습관리 앱",
        features: [
            { icon: "🏆", title: "실시간 랭킹", description: "클래스 내 성과 실시간 비교" },
            { icon: "⚔️", title: "학습 배틀", description: "1:1 또는 팀 단위 학습 대결" },
            { icon: "📊", title: "일일 학습 성과", description: "매일의 학습 달성률 비교" },
            { icon: "🏅", title: "업적 시스템", description: "배지와 업적으로 동기 부여" },
        ],
        highlights: ["매일 학습 성과 비교", "클래스별 실시간 랭킹", "학습 배틀 & 업적 시스템"],
        targetUsers: ["학생"],
        appUrl: `${HUB_BASE}/apps/studyarena`,
    },
    {
        id: "susi",
        title: "수시 예측 분석",
        subtitle: "AI 사정관의 생기부 평가 및 유불리 분석",
        description:
            "AI 사정관 시뮬레이션으로 생기부를 평가하고, 특허 기술 기반의 대학별 유불리 분석으로 수시 합격 가능성을 예측합니다.",
        color: "#3e5622",
        gradient: "linear-gradient(135deg, #3e5622 0%, #5a7d32 100%)",
        lucideIcon: GraduationCap,
        category: "prediction",
        categoryLabel: "입시예측 앱",
        features: [
            { icon: "🤖", title: "AI 사정관 평가", description: "AI가 생기부를 항목별 평가" },
            { icon: "⚖️", title: "대학별 유불리 분석", description: "특허 기술 기반 정밀 분석" },
            { icon: "🎯", title: "무료 수시 모의지원", description: "모의지원으로 합격 가능성 확인" },
            { icon: "📊", title: "교과 성적 분석", description: "내신 기반 교과 경쟁력 분석" },
        ],
        highlights: ["AI 사정관 생기부 평가", "대학별 유불리 분석 (특허)", "무료 수시 모의지원"],
        targetUsers: ["학생", "학부모", "선생님"],
        appUrl: `${HUB_BASE}/apps/susi`,
    },
    {
        id: "jungsi",
        title: "정시 예측 분석",
        subtitle: "초격차 정시 예측 서비스",
        description:
            "수능 성적 기반의 초정밀 정시 예측 서비스입니다. 특허 기술 기반 대학별 유불리 분석과 모의지원 시뮬레이션을 제공합니다.",
        color: "#ea580c",
        gradient: "linear-gradient(135deg, #ea580c 0%, #f97316 100%)",
        lucideIcon: Calendar,
        category: "prediction",
        categoryLabel: "입시예측 앱",
        features: [
            { icon: "📈", title: "정시 합격 예측", description: "수능 성적 기반 정밀 예측" },
            { icon: "⚖️", title: "대학별 유불리 분석", description: "반영 비율 기반 유불리 분석" },
            { icon: "🎮", title: "모의지원 시뮬레이션", description: "최적의 지원 전략 수립" },
            { icon: "👨‍🏫", title: "선생님 상담 연동", description: "실시간 입시 상담" },
        ],
        highlights: ["대학별 유불리 분석 (특허)", "모의지원 시뮬레이션", "계정연동 선생님 상담"],
        targetUsers: ["학생", "선생님"],
        appUrl: `${HUB_BASE}/apps/jungsi`,
    },
    {
        id: "teacher-admin",
        title: "선생님용 앱",
        subtitle: "선생님을 위한 학생·수업 관리",
        description:
            "담당 학생들의 학습 현황을 한눈에 모니터링하고, 수업과 과제를 체계적으로 관리할 수 있는 선생님 전용 앱입니다.",
        color: "#3f8efc",
        gradient: "linear-gradient(135deg, #3f8efc 0%, #6db3f2 100%)",
        lucideIcon: Users,
        category: "user-specific",
        categoryLabel: "사용자별 앱",
        features: [
            { icon: "👨‍🎓", title: "학생 관리", description: "담당 학생 목록 및 현황 파악" },
            { icon: "📋", title: "수업 관리", description: "수업 일정, 커리큘럼, 진도 관리" },
            { icon: "📊", title: "학습 모니터링", description: "달성률과 성적 추이 실시간 확인" },
            { icon: "💬", title: "학생·학부모 소통", description: "코멘트와 피드백 전달" },
        ],
        highlights: ["학생 학습 현황 모니터링", "수업·과제 관리", "학부모 소통"],
        targetUsers: ["선생님"],
        appUrl: `${HUB_BASE}/apps/teacher-admin`,
    },
    {
        id: "parent-admin",
        title: "학부모용 앱",
        subtitle: "학부모를 위한 자녀 학습 현황",
        description:
            "자녀의 학습 플래너, 성적, 수업 현황을 한눈에 파악할 수 있는 학부모 전용 앱입니다.",
        color: "#d946ef",
        gradient: "linear-gradient(135deg, #d946ef 0%, #e879f9 100%)",
        lucideIcon: School,
        category: "user-specific",
        categoryLabel: "사용자별 앱",
        features: [
            { icon: "👀", title: "자녀 학습 모니터링", description: "플래너, 성적을 한눈에 확인" },
            { icon: "⚔️", title: "스터디 아레나 팀 구성", description: "스터디 그룹 및 경쟁팀 구성" },
            { icon: "💬", title: "선생님 소통", description: "비공개 코멘트 교환" },
            { icon: "📊", title: "성적 리포트", description: "성적 변화 추이와 학습 리포트" },
        ],
        highlights: ["자녀 학습 현황 모니터링", "스터디 아레나 팀 구성", "선생님과 비공개 소통"],
        targetUsers: ["학부모"],
        appUrl: `${HUB_BASE}/apps/parent-admin`,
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
    학생: "text-blue-400 bg-blue-500/10 border-blue-500/20",
    선생님: "text-green-400 bg-green-500/10 border-green-500/20",
    학부모: "text-pink-400 bg-pink-500/10 border-pink-500/20",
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
                            <h2 className="text-xl text-blue-400">Case Studies</h2>
                        </div>

                        <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white via-blue-200 to-purple-200 text-transparent bg-clip-text">
                            구축 사례 — 교육분야
                        </h1>

                        <p className="text-lg md:text-xl text-gray-300 mb-4 max-w-3xl mx-auto">
                            거북닷컴이 구축한{" "}
                            <span className="text-blue-400 font-semibold">G Skool 에듀 포털</span>의
                            9개 앱을 소개합니다.
                        </p>
                        <p className="text-gray-400 mb-10 max-w-2xl mx-auto">
                            성적관리, 학습관리, 입시예측, 사용자별 앱까지 — 하나의 통합 플랫폼에서
                            학생, 선생님, 학부모 모두를 위한 교육 서비스를 제공합니다.
                        </p>

                        <a
                            href={HUB_BASE}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white rounded-full px-8 py-3 text-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
                        >
                            G Skool 방문하기
                            <ExternalLink className="w-5 h-5" />
                        </a>
                    </motion.div>
                </div>
            </section>

            {/* Stats Bar */}
            <section className="relative z-10 border-y border-white/10">
                <div className="container mx-auto px-4 py-10">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                        {[
                            { value: "9", label: "통합 앱" },
                            { value: "4", label: "서비스 카테고리" },
                            { value: "3", label: "사용자 유형" },
                            { value: "특허", label: "유불리 분석 기술" },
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

                                        {/* Target Users + Link */}
                                        <div className="flex items-center justify-between pt-4 border-t border-white/5">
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

                                            <a
                                                href={app.appUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center gap-1.5 text-xs font-medium transition-colors"
                                                style={{ color: app.color }}
                                            >
                                                자세히 보기
                                                <ArrowRight className="w-3 h-3" />
                                            </a>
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
                            비슷한 교육 플랫폼을 구축하고 싶으신가요?
                        </h2>
                        <p className="text-gray-300 mb-10 text-lg">
                            거북닷컴은 5년간 교육과 입시 분야에 집중하여 검증된 플랫폼들을 보유하고 있습니다.{" "}
                            <br className="hidden md:block" />
                            맞춤형 교육 플랫폼 구축을 도와드리겠습니다.
                        </p>
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                            <Button className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white rounded-full px-8 py-3 text-lg transition-all duration-300 transform hover:scale-105 shadow-lg">
                                <Link href="/contact" className="flex items-center gap-2">
                                    프로젝트 문의하기
                                    <ArrowRight className="w-5 h-5" />
                                </Link>
                            </Button>
                            <a
                                href={`${HUB_BASE}/apps`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 border border-white/20 text-white hover:bg-white/10 rounded-full px-8 py-3 text-lg transition-all duration-300"
                            >
                                G Skool 앱 소개관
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
                        <p className="text-blue-200 text-sm mb-4 md:mb-0">© 2024 거북. 모든 권리 보유.</p>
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
