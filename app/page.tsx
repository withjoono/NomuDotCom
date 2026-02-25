"use client"

import { useRef, useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { motion, useScroll, useTransform } from "framer-motion"
import {
  ArrowRight,
  Code,
  Server,
  Cloud,
  Brain,
  Globe,
  Smartphone,
  BookOpen,
  Lightbulb,
  PiggyBank,
  Zap,
  Award,
  Rocket,
  Phone,
  MessageSquare,
  DollarSign,
  Building,
  Menu,
  X,
  ChevronDown,
} from "lucide-react"

export default function MainPage() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [currentSection, setCurrentSection] = useState(0)
  const { scrollYProgress } = useScroll()
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0])
  const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.95])
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const [consultingOpen, setConsultingOpen] = useState(false)
  const [techStackOpen, setTechStackOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      if (containerRef.current) {
        const scrollPosition = window.scrollY
        const windowHeight = window.innerHeight
        const totalHeight = containerRef.current.scrollHeight
        const sectionCount = 6
        // Adjust the calculation to trigger sections earlier
        const currentSectionIndex = Math.min(
          Math.floor(((scrollPosition + windowHeight * 0.5) / totalHeight) * sectionCount),
          sectionCount - 1,
        )
        setCurrentSection(currentSectionIndex)
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const sectionVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.05,
        duration: 0.3,
        ease: "easeOut",
      },
    }),
  }

  const floatingAnimation = {
    y: ["-5px", "5px", "-5px"],
    transition: {
      duration: 3,
      repeat: Number.POSITIVE_INFINITY,
      ease: "easeInOut",
    },
  }

  return (
    <div ref={containerRef} className="relative bg-[#000000] text-white overflow-hidden">
      {/* Background Elements */}
      <div className="fixed inset-0 z-0 overflow-hidden">
        <div className="absolute inset-0 bg-[#000000]" />

        {/* Animated Glow Effects - These will be visible throughout the entire page */}
        <motion.div
          className="absolute top-0 left-0 w-[400px] h-[400px] bg-blue-500/10 rounded-full blur-[120px]"
          animate={{
            x: [0, 100, 0],
            y: [0, 50, 0],
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 15,
            repeat: Number.POSITIVE_INFINITY,
            ease: "linear",
          }}
        />
        <motion.div
          className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-indigo-500/10 rounded-full blur-[150px]"
          animate={{
            x: [0, -150, 0],
            y: [0, -100, 0],
            scale: [1.2, 1, 1.2],
            opacity: [0.4, 0.6, 0.4],
          }}
          transition={{
            duration: 20,
            repeat: Number.POSITIVE_INFINITY,
            ease: "linear",
          }}
        />
        <motion.div
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-purple-400/5 rounded-full blur-[180px]"
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 25,
            repeat: Number.POSITIVE_INFINITY,
            ease: "linear",
          }}
        />

        {/* Additional gradients for other sections */}
        <motion.div
          className="absolute top-[30%] right-[10%] w-[300px] h-[300px] bg-cyan-500/10 rounded-full blur-[100px]"
          animate={{
            x: [-50, 50, -50],
            y: [0, 30, 0],
            scale: [0.9, 1.1, 0.9],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 18,
            repeat: Number.POSITIVE_INFINITY,
            ease: "linear",
          }}
        />
        <motion.div
          className="absolute bottom-[20%] left-[15%] w-[350px] h-[350px] bg-pink-500/10 rounded-full blur-[120px]"
          animate={{
            x: [30, -30, 30],
            y: [-20, 20, -20],
            scale: [1, 1.15, 1],
            opacity: [0.25, 0.45, 0.25],
          }}
          transition={{
            duration: 22,
            repeat: Number.POSITIVE_INFINITY,
            ease: "linear",
          }}
        />
        <motion.div
          className="absolute top-[70%] right-[20%] w-[400px] h-[400px] bg-amber-500/5 rounded-full blur-[130px]"
          animate={{
            x: [-20, 20, -20],
            y: [10, -10, 10],
            scale: [1.1, 0.9, 1.1],
            opacity: [0.2, 0.35, 0.2],
          }}
          transition={{
            duration: 28,
            repeat: Number.POSITIVE_INFINITY,
            ease: "linear",
          }}
        />
        <motion.div
          className="absolute top-[90%] left-[30%] w-[450px] h-[450px] bg-green-500/5 rounded-full blur-[140px]"
          animate={{
            scale: [0.9, 1.05, 0.9],
            opacity: [0.15, 0.3, 0.15],
          }}
          transition={{
            duration: 30,
            repeat: Number.POSITIVE_INFINITY,
            ease: "linear",
          }}
        />
      </div>

      {/* Navigation */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#000011]/30 backdrop-blur-md">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <motion.div
              initial={{ rotate: 0 }}
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
            >
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/%EA%B1%B0%EB%B6%81%EB%8B%B7%EC%BB%B4_%EB%A1%9C%EA%B3%A0__3_-removebg-preview-asYNzxfo6mQzwXhE8kHU65sWlFECK2.png"
                alt="거북닷컴 로고"
                className="w-12 h-12 object-contain"
              />
            </motion.div>
            <span className="text-xl font-bold text-white">거북닷컴</span>
          </Link>

          {/* 데스크톱 네비게이션 메뉴 부분 수정 */}
          <nav className="hidden md:flex items-center gap-6">
            <Link href="/" className="text-sm hover:text-blue-400 transition-colors">
              Home
            </Link>
            <Link href="/how-we-work-page" className="text-sm hover:text-blue-400 transition-colors">
              How We Work
            </Link>
            <Link href="/our-advantages" className="text-sm hover:text-blue-400 transition-colors">
              Our Advantages
            </Link>

            {/* Services Dropdown */}
            <div className="relative group">
              <button className="text-sm hover:text-blue-400 transition-colors flex items-center gap-1">
                Services <ChevronDown className="h-4 w-4" />
              </button>
              <div className="absolute left-0 mt-2 w-48 rounded-md shadow-lg bg-[#0a0a1a] border border-white/10 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">
                <div className="py-1">
                  <Link
                    href="/software-services"
                    className="block px-4 py-2 text-sm hover:bg-white/10 hover:text-blue-400"
                  >
                    Software Services
                  </Link>
                  <Link href="/ai-services" className="block px-4 py-2 text-sm hover:bg-white/10 hover:text-blue-400">
                    AI Services
                  </Link>
                </div>
              </div>
            </div>

            {/* Tech Stack Dropdown */}
            <div className="relative group">
              <button className="text-sm hover:text-blue-400 transition-colors flex items-center gap-1">
                Tech Stack <ChevronDown className="h-4 w-4" />
              </button>
              <div className="absolute left-0 mt-2 w-48 rounded-md shadow-lg bg-[#0a0a1a] border border-white/10 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">
                <div className="py-1">
                  <Link
                    href="/software-tech-stack"
                    className="block px-4 py-2 text-sm hover:bg-white/10 hover:text-blue-400"
                  >
                    Software Tech Stack
                  </Link>
                  <Link href="/tech-stack" className="block px-4 py-2 text-sm hover:bg-white/10 hover:text-blue-400">
                    AI Tech Stack
                  </Link>
                </div>
              </div>
            </div>

            <Link href="/services-page" className="text-sm hover:text-blue-400 transition-colors">
              Pricing
            </Link>

            {/* Consulting Dropdown */}
            <div className="relative group">
              <button className="text-sm hover:text-blue-400 transition-colors flex items-center gap-1">
                Consulting <ChevronDown className="h-4 w-4" />
              </button>
              <div className="absolute left-0 mt-2 w-48 rounded-md shadow-lg bg-[#0a0a1a] border border-white/10 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">
                <div className="py-1">
                  <Link href="/policy-fund" className="block px-4 py-2 text-sm hover:bg-white/10 hover:text-blue-400">
                    Policy Fund
                  </Link>
                </div>
              </div>
            </div>
          </nav>

          <Button className="bg-blue-600 hover:bg-blue-700 text-white rounded-full px-6 py-2 transition-all duration-300 transform hover:scale-105 hidden md:flex">
            <Link href="/contact" className="text-white flex items-center gap-2">
              문의하기
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Button>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white p-2 focus:outline-none"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-0 z-50 bg-black bg-opacity-90 backdrop-blur-sm">
          <div className="flex flex-col h-full p-6">
            <div className="flex justify-end mb-8">
              <button className="text-white p-2 focus:outline-none" onClick={() => setMobileMenuOpen(false)}>
                <X size={24} />
              </button>
            </div>

            {/* 모바일 메뉴 부분 수정 */}
            <nav className="flex flex-col items-center gap-6 mt-10">
              <Link
                href="/"
                className="text-lg text-blue-400 transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                Home
              </Link>
              <Link
                href="/how-we-work-page"
                className="text-lg hover:text-blue-400 transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                How We Work
              </Link>
              <Link
                href="/our-advantages"
                className="text-lg hover:text-blue-400 transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                Our Advantages
              </Link>

              {/* Mobile Services Menu */}
              <div className="w-full flex flex-col items-center">
                <button
                  className="text-lg hover:text-blue-400 transition-colors flex items-center gap-2"
                  onClick={() => setServicesOpen(!servicesOpen)}
                >
                  Services{" "}
                  <ChevronDown className={`h-5 w-5 transition-transform ${servicesOpen ? "rotate-180" : ""}`} />
                </button>

                {servicesOpen && (
                  <div className="mt-4 flex flex-col items-center gap-4 pl-4">
                    <Link
                      href="/software-services"
                      className="text-lg hover:text-blue-400 transition-colors"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      Software Services
                    </Link>
                    <Link
                      href="/ai-services"
                      className="text-lg hover:text-blue-400 transition-colors"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      AI Services
                    </Link>
                  </div>
                )}
              </div>

              {/* Mobile Tech Stack Menu */}
              <div className="w-full flex flex-col items-center">
                <button
                  className="text-lg hover:text-blue-400 transition-colors flex items-center gap-2"
                  onClick={() => setTechStackOpen(!techStackOpen)}
                >
                  Tech Stack{" "}
                  <ChevronDown className={`h-5 w-5 transition-transform ${techStackOpen ? "rotate-180" : ""}`} />
                </button>

                {techStackOpen && (
                  <div className="mt-4 flex flex-col items-center gap-4 pl-4">
                    <Link
                      href="/software-tech-stack"
                      className="text-lg hover:text-blue-400 transition-colors"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      Software Tech Stack
                    </Link>
                    <Link
                      href="/tech-stack"
                      className="text-lg hover:text-blue-400 transition-colors"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      AI Tech Stack
                    </Link>
                  </div>
                )}
              </div>

              <Link
                href="/services-page"
                className="text-lg hover:text-blue-400 transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                Pricing
              </Link>

              {/* Mobile Consulting Menu */}
              <div className="w-full flex flex-col items-center">
                <button
                  className="text-lg hover:text-blue-400 transition-colors flex items-center gap-2"
                  onClick={() => setConsultingOpen(!consultingOpen)}
                >
                  Consulting{" "}
                  <ChevronDown className={`h-5 w-5 transition-transform ${consultingOpen ? "rotate-180" : ""}`} />
                </button>

                {consultingOpen && (
                  <div className="mt-4 flex flex-col items-center gap-4 pl-4">
                    <Link
                      href="/policy-fund"
                      className="text-lg hover:text-blue-400 transition-colors"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      Policy Fund
                    </Link>
                  </div>
                )}
              </div>

              <Button className="bg-blue-600 hover:bg-blue-700 text-white rounded-full px-6 py-2 mt-6 w-full transition-all duration-300">
                <Link
                  href="/contact"
                  className="text-white flex items-center justify-center gap-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Contact Us
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
            </nav>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
        {/* Hero Section Background Elements */}
        <motion.div style={{ opacity, scale }} className="absolute inset-0 z-0 overflow-hidden">
          {/* Top-right corner gradient */}
          <motion.div
            className="absolute -top-[10%] -right-[10%] w-[30%] h-[30%]"
            animate={{
              opacity: [0.7, 1.0, 0.7],
              scale: [1, 1.1, 1],
              x: [0, 20, 0],
              y: [0, -15, 0],
            }}
            transition={{
              duration: 30,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
              times: [0, 0.5, 1],
            }}
            style={{
              background:
                "radial-gradient(circle at center, rgba(56, 189, 248, 0.8) 0%, rgba(79, 70, 229, 0.5) 50%, rgba(0, 0, 0, 0) 80%)",
              filter: "blur(30px)",
            }}
          />

          {/* Bottom-left corner gradient */}
          <motion.div
            className="absolute -bottom-[10%] -left-[10%] w-[30%] h-[30%]"
            animate={{
              opacity: [0.7, 1.0, 0.7],
              scale: [1.2, 1, 1.2],
              x: [0, -25, 0],
              y: [0, 20, 0],
            }}
            transition={{
              duration: 35,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
              times: [0, 0.5, 1],
            }}
            style={{
              background:
                "radial-gradient(circle at center, rgba(167, 139, 250, 0.8) 0%, rgba(79, 70, 229, 0.5) 50%, rgba(0, 0, 0, 0) 80%)",
              filter: "blur(30px)",
            }}
          />

          {/* Additional ambient light */}
          <motion.div
            className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[40%] h-[40%]"
            animate={{
              opacity: [0.4, 0.6, 0.4],
              scale: [1, 1.15, 1],
              x: [0, 15, 0],
              y: [0, -10, 0],
            }}
            transition={{
              duration: 40,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
              times: [0, 0.5, 1],
            }}
            style={{
              background: "radial-gradient(circle at center, rgba(59, 130, 246, 0.3) 0%, rgba(0, 0, 0, 0) 70%)",
              filter: "blur(30px)",
            }}
          />
        </motion.div>

        <div className="container mx-auto px-4 z-10">
          <motion.div initial="hidden" animate="visible" variants={sectionVariants} className="text-center">
            <motion.h1
              className="text-5xl md:text-7xl font-bold mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <span className="bg-gradient-to-r from-blue-400 to-purple-500 text-transparent bg-clip-text">
                거북닷컴
              </span>
            </motion.h1>

            <motion.p
              className="text-xl md:text-2xl mb-12 text-blue-100/80 max-w-3xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              아이디어만 주시면 기획부터 개발까지 해드립니다
            </motion.p>

            <Button className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white rounded-full px-8 py-4 text-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl">
              <Link href="/contact" className="text-white flex items-center gap-2">
                Connect With Us
                <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
          </motion.div>
        </div>

        <motion.div
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
        >
          <ArrowRight className="w-6 h-6 transform rotate-90 text-white/50" />
        </motion.div>
      </section>

      {/* How We Work Section - 새로 추가된 섹션 */}
      <section className="min-h-screen py-20 relative">
        <div className="container mx-auto px-4 z-10 relative">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={sectionVariants}
          >
            <div className="flex items-center gap-2 mb-8">
              <div className="w-2 h-2 rounded-full bg-blue-500"></div>
              <h2 className="text-xl text-blue-400">우리의 작업 방식</h2>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold mb-8 bg-gradient-to-r from-white to-blue-200 text-transparent bg-clip-text">
              거북닷컴의 개발 절차
            </h2>
            <p className="text-xl text-gray-300 mb-12">
              저희는 고객의 부담은 최소화하고 만족도는 극대화하는 독창적인 개발 방식을 가지고 있습니다.
            </p>

            <div className="space-y-8">
              <div className="bg-white/5 backdrop-blur-md rounded-xl p-8 border border-white/10">
                <div className="flex flex-col md:flex-row md:items-start gap-6">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 rounded-xl bg-blue-600 flex items-center justify-center">
                      <span className="text-2xl font-bold text-white">1</span>
                    </div>
                  </div>

                  <div className="flex-grow">
                    <h2 className="text-2xl font-semibold mb-4 text-blue-400">아이디어 수집</h2>
                    <p className="text-gray-300 mb-6">
                      의뢰인은 개발하고 싶은 아이디어를 간단히 말로 전달하기만 하면 됩니다. 복잡한 기획 문서나 전문
                      지식은 필요 없습니다. 저희가 모든 기획을 대신합니다.
                    </p>
                    <div className="flex flex-wrap gap-3">
                      <span className="text-sm bg-[#131313] text-gray-300 px-3 py-1 rounded-full">간편한 시작</span>
                      <span className="text-sm bg-[#131313] text-gray-300 px-3 py-1 rounded-full">기획 부담 제로</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white/5 backdrop-blur-md rounded-xl p-8 border border-white/10">
                <div className="flex flex-col md:flex-row md:items-start gap-6">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 rounded-xl bg-amber-600 flex items-center justify-center">
                      <span className="text-2xl font-bold text-white">2</span>
                    </div>
                  </div>

                  <div className="flex-grow">
                    <h2 className="text-2xl font-semibold mb-4 text-amber-400">프로토타입 구현 및 수정 (1주일 이내)</h2>
                    <p className="text-gray-300 mb-6">
                      전달받은 아이디어를 바탕으로 저희가 프로토타입을 빠르게 구현해 제공합니다. 이를 확인한 후 수정
                      사항을 말씀해 주시면 훨씬 편하고 쉽게 반영할 수 있습니다.
                    </p>
                    <div className="flex flex-wrap gap-3">
                      <span className="text-sm bg-[#131313] text-gray-300 px-3 py-1 rounded-full">빠른 구현</span>
                      <span className="text-sm bg-[#131313] text-gray-300 px-3 py-1 rounded-full">쉬운 피드백</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white/5 backdrop-blur-md rounded-xl p-8 border border-white/10">
                <div className="flex flex-col md:flex-row md:items-start gap-6">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 rounded-xl bg-green-600 flex items-center justify-center">
                      <span className="text-2xl font-bold text-white">3</span>
                    </div>
                  </div>

                  <div className="flex-grow">
                    <h2 className="text-2xl font-semibold mb-4 text-green-400">MVP (최소 기능 제품) 완성 (3개월 내)</h2>
                    <p className="text-gray-300 mb-6">
                      3개월 안에 사용 가능한 MVP 제품을 완성해 드립니다. 이 제품으로 바로 운영을 시작하실 수 있습니다.
                    </p>
                    <div className="flex flex-wrap gap-3">
                      <span className="text-sm bg-[#131313] text-gray-300 px-3 py-1 rounded-full">신속한 개발</span>
                      <span className="text-sm bg-[#131313] text-gray-300 px-3 py-1 rounded-full">즉시 운영 가능</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white/5 backdrop-blur-md rounded-xl p-8 border border-white/10">
                <div className="flex flex-col md:flex-row md:items-start gap-6">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 rounded-xl bg-purple-600 flex items-center justify-center">
                      <span className="text-2xl font-bold text-white">4</span>
                    </div>
                  </div>

                  <div className="flex-grow">
                    <h2 className="text-2xl font-semibold mb-4 text-purple-400">피드백 및 수정 (9개월간 자유롭게)</h2>
                    <p className="text-gray-300 mb-6">
                      MVP 제품을 운영하며 의뢰인이 직접 사용해 본 후, 9개월 동안 원하는 대로 수정 요청을 할 수 있습니다.
                      이 과정에서 저희는 의뢰인의 피드백을 반영해 제품을 지속적으로 개선합니다.
                    </p>
                    <div className="flex flex-wrap gap-3">
                      <span className="text-sm bg-[#131313] text-gray-300 px-3 py-1 rounded-full">무제한 수정</span>
                      <span className="text-sm bg-[#131313] text-gray-300 px-3 py-1 rounded-full">지속적 개선</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white/5 backdrop-blur-md rounded-xl p-8 border border-white/10">
                <div className="flex flex-col md:flex-row md:items-start gap-6">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 rounded-xl bg-pink-600 flex items-center justify-center">
                      <span className="text-2xl font-bold text-white">5</span>
                    </div>
                  </div>

                  <div className="flex-grow">
                    <h2 className="text-2xl font-semibold mb-4 text-pink-400">최종 제품 출시</h2>
                    <p className="text-gray-300 mb-6">
                      9개월간의 수정 과정을 거쳐, 충분한 피드백을 반영한 완성도 높은 최종 제품을 제공합니다.
                    </p>
                    <div className="flex flex-wrap gap-3">
                      <span className="text-sm bg-[#131313] text-gray-300 px-3 py-1 rounded-full">높은 완성도</span>
                      <span className="text-sm bg-[#131313] text-gray-300 px-3 py-1 rounded-full">사업 즉시 활용</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <motion.div
              className="mt-12 text-center"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.1 }}
              viewport={{ once: true }}
            >
              <Button className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white rounded-full px-8 py-3 text-lg">
                <Link href="/how-we-work-page" className="flex items-center gap-2">
                  작업 방식 자세히 보기
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section className="min-h-screen py-20 relative">
        <div className="container mx-auto px-4 z-10 relative">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={sectionVariants}
          >
            <div className="flex items-center gap-2 mb-8">
              <div className="w-2 h-2 rounded-full bg-blue-500"></div>
              <h2 className="text-xl text-blue-400">Our Services</h2>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold mb-12 bg-gradient-to-r from-white to-blue-200 text-transparent bg-clip-text">
              고품질 개발 제품을 합리적인 가격으로
            </h2>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  icon: Globe,
                  title: "웹앱 개발",
                  desc: "반응형 웹 디자인, 전자상거래 솔루션, 프로그레시브 웹 앱 등 다양한 웹 서비스를 제공합니다.",
                  price: "50만원 ~ 5,000만원",
                  color: "from-blue-500 to-cyan-400",
                },
                {
                  icon: Smartphone,
                  title: "모바일앱 개발",
                  desc: "iOS 및 Android 앱, 크로스 플랫폼 개발, 앱 스토어 최적화 등 모바일 솔루션을 제공합니다.",
                  price: "100만원 ~ 5,000만원",
                  color: "from-purple-500 to-pink-400",
                },
                {
                  icon: Brain,
                  title: "AI 솔루션",
                  desc: "머신러닝 통합, 자연어 처리, 예측 분석 등 인공지능 기술을 활용한 솔루션을 제공합니다.",
                  price: "500만원 ~ 1억원",
                  color: "from-amber-500 to-orange-400",
                },
              ].map((service, index) => (
                <motion.div
                  key={index}
                  custom={index}
                  variants={cardVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.2 }}
                  whileHover={{ y: -10, transition: { duration: 0.2 } }}
                  className="bg-white/5 backdrop-blur-md rounded-xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-white/10 hover:border-blue-500/50"
                >
                  <div className="mb-6">
                    <div
                      className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-4 shadow-lg`}
                    >
                      <service.icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-2xl font-semibold mb-2">{service.title}</h3>
                    <p className="text-gray-300 mb-4">{service.desc}</p>
                    <div className="flex items-center gap-2">
                      <DollarSign className="w-4 h-4 text-green-400" />
                      <span className="text-green-400 font-medium">{service.price}</span>
                    </div>
                  </div>

                  <Button
                    variant="outline"
                    className="w-full border-white/20 text-white hover:bg-white/10 rounded-lg bg-transparent"
                  >
                    <Link href="/services-page" className="flex items-center justify-center gap-2">
                      자세히 보기
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </Button>
                </motion.div>
              ))}
            </div>

            <motion.div
              className="mt-12 text-center"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.1 }}
              viewport={{ once: true }}
            >
              <Button className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white rounded-full px-8 py-3 text-lg">
                <Link href="/services-page" className="flex items-center gap-2">
                  모든 서비스 보기
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Tech Stack Section */}
      <section className="min-h-screen py-20 relative">
        {/* Tech Stack Section Background Elements */}
        <motion.div
          className="absolute top-1/4 right-1/4 w-[300px] h-[300px] bg-indigo-500/10 rounded-full blur-[100px] z-0"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 15,
            repeat: Number.POSITIVE_INFINITY,
            ease: "linear",
          }}
        />
        <motion.div
          className="absolute bottom-1/4 left-1/4 w-[250px] h-[250px] bg-purple-500/10 rounded-full blur-[90px] z-0"
          animate={{
            x: [-30, 30, -30],
            y: [20, -20, 20],
            opacity: [0.15, 0.3, 0.15],
          }}
          transition={{
            duration: 20,
            repeat: Number.POSITIVE_INFINITY,
            ease: "linear",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#000011] to-[#050520] z-0"></div>

        <div className="container mx-auto px-4 z-10 relative">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={sectionVariants}
          >
            <div className="flex items-center gap-2 mb-8">
              <div className="w-2 h-2 rounded-full bg-purple-500"></div>
              <h2 className="text-xl text-purple-400">Our Tech Stack</h2>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold mb-12 bg-gradient-to-r from-white to-purple-200 text-transparent bg-clip-text">
              최신 기술로 구현하는 혁신적인 솔루션
            </h2>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                {
                  icon: Code,
                  title: "프론트엔드",
                  desc: "React, Angular, Vue.js, TypeScript, Next.js",
                  color: "bg-gradient-to-br from-blue-500 to-cyan-400",
                },
                {
                  icon: Server,
                  title: "백엔드",
                  desc: "Node.js, Python, Java, PHP, Django, Express.js, Spring Boot",
                  color: "bg-gradient-to-br from-green-500 to-emerald-400",
                },
                {
                  icon: Cloud,
                  title: "클라우드 & DevOps",
                  desc: "AWS, Google Cloud, Azure, Docker, Kubernetes",
                  color: "bg-gradient-to-br from-indigo-500 to-blue-400",
                },
                {
                  icon: Brain,
                  title: "AI & ML",
                  desc: "TensorFlow, PyTorch, scikit-learn, NLTK, OpenAI",
                  color: "bg-gradient-to-br from-purple-500 to-pink-400",
                },
              ].map((tech, index) => (
                <motion.div
                  key={index}
                  custom={index}
                  variants={cardVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.2 }}
                  whileHover={{ scale: 1.05, transition: { duration: 0.2 } }}
                  className="bg-white/5 backdrop-blur-md rounded-xl p-6 shadow-lg border border-white/10 hover:border-purple-500/50 transition-all duration-300"
                >
                  <div className="flex items-center gap-4 mb-4">
                    <div className={`w-12 h-12 rounded-xl ${tech.color} flex items-center justify-center shadow-lg`}>
                      <tech.icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold">{tech.title}</h3>
                  </div>
                  <p className="text-gray-300">{tech.desc}</p>
                </motion.div>
              ))}
            </div>

            <motion.div
              className="mt-16 bg-white/5 backdrop-blur-md rounded-xl p-8 border border-white/10"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              viewport={{ once: true }}
            >
              <div className="grid md:grid-cols-5 gap-6">
                {[
                  { name: "React", icon: "/placeholder.svg?height=40&width=40" },
                  { name: "Next.js", icon: "/placeholder.svg?height=40&width=40" },
                  { name: "Python", icon: "/placeholder.svg?height=40&width=40" },
                  { name: "AWS", icon: "/placeholder.svg?height=40&width=40" },
                  { name: "TensorFlow", icon: "/placeholder.svg?height=40&width=40" },
                ].map((item, index) => (
                  <motion.div key={index} animate={floatingAnimation} className="flex flex-col items-center">
                    <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mb-2">
                      <img src={item.icon || "/placeholder.svg"} alt={item.name} className="w-8 h-8" />
                    </div>
                    <span className="text-sm text-gray-300">{item.name}</span>
                  </motion.div>
                ))}
              </div>

              <div className="mt-8 text-center">
                <Button className="bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700 text-white rounded-full px-8 py-3">
                  <Link href="/tech-stack" className="flex items-center gap-2">
                    기술 스택 자세히 보기
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </Button>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Our Advantages Section */}
      <section className="min-h-screen py-20 relative">
        {/* Our Advantages Section Background Elements */}
        <motion.div
          className="absolute top-1/3 left-1/5 w-[350px] h-[350px] bg-green-500/10 rounded-full blur-[120px] z-0"
          animate={{
            scale: [0.9, 1.1, 0.9],
            opacity: [0.2, 0.35, 0.2],
          }}
          transition={{
            duration: 18,
            repeat: Number.POSITIVE_INFINITY,
            ease: "linear",
          }}
        />
        <motion.div
          className="absolute bottom-1/3 right-1/5 w-[320px] h-[320px] bg-blue-500/10 rounded-full blur-[110px] z-0"
          animate={{
            x: [20, -20, 20],
            y: [-15, 15, -15],
            opacity: [0.15, 0.3, 0.15],
          }}
          transition={{
            duration: 22,
            repeat: Number.POSITIVE_INFINITY,
            ease: "linear",
          }}
        />
        <div className="container mx-auto px-4 z-10 relative">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={sectionVariants}
          >
            <div className="flex items-center gap-2 mb-8">
              <div className="w-2 h-2 rounded-full bg-green-500"></div>
              <h2 className="text-xl text-green-400">Our Advantages</h2>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold mb-12 bg-gradient-to-r from-white to-green-200 text-transparent bg-clip-text">
              거북닷컴의 차별점
            </h2>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  icon: BookOpen,
                  title: "교육 분야 전문성",
                  desc: "교육 플랫폼과 홈페이지 개발에만 집중하여 높은 전문성 유지",
                  color: "from-blue-500 to-cyan-400",
                },
                {
                  icon: Lightbulb,
                  title: "기획부터 책임지는 개발사",
                  desc: "프로토타입 제작 및 기획을 전담하여 의뢰인의 부담 감소",
                  color: "from-amber-500 to-yellow-400",
                },
                {
                  icon: PiggyBank,
                  title: "경쟁력 있는 비용",
                  desc: "국내 최저 비용 보장과 3개월 무료 유지 보수 제공",
                  color: "from-green-500 to-emerald-400",
                },
                {
                  icon: Zap,
                  title: "최신 기술력",
                  desc: "카이스트 교수팀과 협업하여 생성형 AI 기술 적용",
                  color: "from-purple-500 to-pink-400",
                },
                {
                  icon: Award,
                  title: "대표의 독보적인 경험",
                  desc: "20년간의 학원 운영 경험과 IT 스타트업 창업 경험 보유",
                  color: "from-red-500 to-orange-400",
                },
                {
                  icon: Rocket,
                  title: "빠른 개발 속도",
                  desc: "교육 분야에 특화된 경험으로 일반적인 개발보다 빠른 프로젝트 완료",
                  color: "from-indigo-500 to-blue-400",
                },
              ].map((advantage, index) => (
                <motion.div
                  key={index}
                  custom={index}
                  variants={cardVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.2 }}
                  whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
                  className="bg-white/5 backdrop-blur-md rounded-xl p-6 shadow-lg border border-white/10 hover:border-green-500/50 transition-all duration-300"
                >
                  <div className="flex items-center gap-4 mb-4">
                    <div
                      className={`w-12 h-12 rounded-xl bg-gradient-to-br ${advantage.color} flex items-center justify-center shadow-lg`}
                    >
                      <advantage.icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold">{advantage.title}</h3>
                  </div>
                  <p className="text-gray-300">{advantage.desc}</p>
                </motion.div>
              ))}
            </div>

            <motion.div
              className="mt-12 text-center"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.1 }}
              viewport={{ once: true }}
            >
              <Button className="bg-gradient-to-r from-green-500 to-teal-600 hover:from-green-600 hover:to-teal-700 text-white rounded-full px-8 py-3 text-lg">
                <Link href="/our-advantages" className="flex items-center gap-2">
                  우리의 강점 자세히 보기
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Academy Partnership Section */}
      <section className="min-h-screen py-20 relative">
        {/* Academy Section Background Elements */}
        <motion.div
          className="absolute top-1/4 right-1/5 w-[350px] h-[350px] bg-orange-500/10 rounded-full blur-[120px] z-0"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 16,
            repeat: Number.POSITIVE_INFINITY,
            ease: "linear",
          }}
        />
        <motion.div
          className="absolute bottom-1/4 left-1/5 w-[320px] h-[320px] bg-cyan-500/10 rounded-full blur-[110px] z-0"
          animate={{
            x: [-20, 20, -20],
            y: [15, -15, 15],
            opacity: [0.15, 0.35, 0.15],
          }}
          transition={{
            duration: 20,
            repeat: Number.POSITIVE_INFINITY,
            ease: "linear",
          }}
        />
        <div className="container mx-auto px-4 z-10 relative">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={sectionVariants}
          >
            <div className="flex items-center gap-2 mb-8">
              <div className="w-2 h-2 rounded-full bg-orange-500"></div>
              <h2 className="text-xl text-orange-400">Academy Partnership</h2>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold mb-12 bg-gradient-to-r from-white to-orange-200 text-transparent bg-clip-text">
              산학 연계로 더 나은 가치를 제공합니다
            </h2>

            <div className="relative mb-16">
              <div className="absolute inset-0 bg-gradient-to-r from-orange-500/20 to-cyan-500/20 rounded-3xl blur-xl"></div>
              <motion.div
                className="relative bg-white/5 backdrop-blur-md rounded-xl p-8 md:p-12 border border-white/10 overflow-hidden"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                <motion.div
                  className="absolute top-0 right-0 w-64 h-64 bg-orange-500/10 rounded-full blur-[100px]"
                  animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.3, 0.5, 0.3],
                  }}
                  transition={{
                    duration: 8,
                    repeat: Number.POSITIVE_INFINITY,
                    ease: "easeInOut",
                  }}
                />

                <div className="relative z-10">
                  <div className="flex items-center gap-4 mb-8">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-r from-orange-500 to-cyan-600 flex items-center justify-center">
                      <BookOpen className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <h3 className="text-3xl font-bold mb-2">개발자 양성 학원과의 시너지</h3>
                      <p className="text-gray-300">더 저렴한 비용으로 더 우월한 프로덕트를</p>
                    </div>
                  </div>

                  <div className="space-y-6 mb-8">
                    <motion.div
                      className="bg-white/5 rounded-xl p-6 hover:border hover:border-orange-500/50 transition-all duration-300"
                      whileHover={{ scale: 1.02 }}
                    >
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-500 to-amber-400 flex items-center justify-center flex-shrink-0">
                          <PiggyBank className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <h4 className="text-xl font-semibold mb-2 text-orange-400">경쟁력 있는 가격</h4>
                          <p className="text-gray-300">
                            자체 개발자 양성 학원을 통해 우수한 인재를 확보하고, 이를 통해 개발 비용을 절감하여 고객에게
                            더 합리적인 가격을 제공합니다.
                          </p>
                        </div>
                      </div>
                    </motion.div>

                    <motion.div
                      className="bg-white/5 rounded-xl p-6 hover:border hover:border-cyan-500/50 transition-all duration-300"
                      whileHover={{ scale: 1.02 }}
                    >
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-400 flex items-center justify-center flex-shrink-0">
                          <Award className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <h4 className="text-xl font-semibold mb-2 text-cyan-400">검증된 실력</h4>
                          <p className="text-gray-300">
                            실무 중심의 교육 커리큘럼을 통해 배출된 개발자들이 실제 프로젝트에 투입되어 높은 품질의
                            결과물을 만들어냅니다.
                          </p>
                        </div>
                      </div>
                    </motion.div>

                    <motion.div
                      className="bg-white/5 rounded-xl p-6 hover:border hover:border-purple-500/50 transition-all duration-300"
                      whileHover={{ scale: 1.02 }}
                    >
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-400 flex items-center justify-center flex-shrink-0">
                          <Rocket className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <h4 className="text-xl font-semibold mb-2 text-purple-400">지속적인 성장</h4>
                          <p className="text-gray-300">
                            산학 연계를 통해 최신 기술 트렌드를 교육에 반영하고, 이를 실제 프로젝트에 적용하여
                            지속적으로 발전하는 개발 환경을 구축합니다.
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  </div>

                  <div className="bg-gradient-to-r from-orange-500/10 to-cyan-500/10 rounded-xl p-8 border border-white/10">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                      <div className="flex-1">
                        <h4 className="text-2xl font-bold mb-2 text-orange-400">연계 학원: G코딩학원</h4>
                        <p className="text-gray-300 mb-4">
                          실무 중심의 개발자 양성 교육 기관으로, 거북닷컴과 함께 우수한 개발 인재를 배출하고 있습니다.
                        </p>
                        <div className="flex items-center gap-2 text-sm text-gray-400">
                          <Globe className="w-4 h-4" />
                          <span>www.gcodingedu.kr</span>
                        </div>
                      </div>
                      <Button className="bg-gradient-to-r from-orange-500 to-cyan-600 hover:from-orange-600 hover:to-cyan-700 text-white rounded-full px-8 py-3 text-lg transition-all duration-300 transform hover:scale-105 shadow-lg">
                        <a
                          href="https://www.gcodingedu.kr"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2"
                        >
                          G코딩학원 바로가기
                          <ArrowRight className="w-5 h-5" />
                        </a>
                      </Button>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Policy Fund Section */}
      <section className="min-h-screen py-20 relative">
        {/* Policy Fund Section Background Elements */}
        <motion.div
          className="absolute top-1/5 left-1/4 w-[300px] h-[300px] bg-blue-500/10 rounded-full blur-[110px] z-0"
          animate={{
            scale: [0.95, 1.15, 0.95],
            opacity: [0.2, 0.35, 0.2],
          }}
          transition={{
            duration: 17,
            repeat: Number.POSITIVE_INFINITY,
            ease: "linear",
          }}
        />
        <motion.div
          className="absolute bottom-1/5 right-1/4 w-[350px] h-[350px] bg-purple-500/10 rounded-full blur-[120px] z-0"
          animate={{
            x: [30, -30, 30],
            y: [-20, 20, -20],
            opacity: [0.15, 0.3, 0.15],
          }}
          transition={{
            duration: 23,
            repeat: Number.POSITIVE_INFINITY,
            ease: "linear",
          }}
        />
        <div className="container mx-auto px-4 z-10 relative">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={sectionVariants}
          >
            <div className="flex items-center gap-2 mb-8">
              <div className="w-2 h-2 rounded-full bg-pink-500"></div>
              <h2 className="text-xl text-pink-400">Policy Fund Consulting</h2>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold mb-12 bg-gradient-to-r from-white to-pink-200 text-transparent bg-clip-text">
              국가지원금으로, 원하는 플랫폼을 구축하세요
            </h2>

            <div className="relative mb-16">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-3xl blur-xl"></div>
              <motion.div
                className="relative bg-white/5 backdrop-blur-md rounded-xl p-8 border border-white/10 overflow-hidden"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                <motion.div
                  className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-[100px]"
                  animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.3, 0.5, 0.3],
                  }}
                  transition={{
                    duration: 8,
                    repeat: Number.POSITIVE_INFINITY,
                    ease: "easeInOut",
                  }}
                />

                <div className="relative z-10">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center">
                      <DollarSign className="w-8 h-8 text-white" />
                    </div>
                    <h2 className="text-3xl font-medium">
                      국가 지원금 소개 <span className="text-blue-400">(갚을 필요 없는 돈)</span>
                    </h2>
                  </div>

                  <div className="grid md:grid-cols-2 gap-8 mb-8">
                    <motion.div
                      className="bg-white/5 rounded-xl p-6 hover:border hover:border-blue-500/50 transition-all duration-300"
                      whileHover={{ scale: 1.02 }}
                    >
                      <h3 className="text-xl font-medium mb-2 flex items-center">
                        <Award className="w-5 h-5 text-blue-400 mr-2" />
                        예비창업패키지
                      </h3>
                      <p className="text-gray-300 mb-4">최대 1억원 (평균 5천만원) 지원</p>
                    </motion.div>

                    <motion.div
                      className="bg-white/5 rounded-xl p-6 hover:border hover:border-blue-500/50 transition-all duration-300"
                      whileHover={{ scale: 1.02 }}
                    >
                      <h3 className="text-xl font-medium mb-2 flex items-center">
                        <Award className="w-5 h-5 text-blue-400 mr-2" />
                        초기창업패키지
                      </h3>
                      <p className="text-gray-300 mb-4">최대 1억원 (평균 7천만원) 지원</p>
                    </motion.div>
                  </div>

                  <motion.div
                    className="bg-white/5 rounded-xl p-6 mb-8 hover:border hover:border-blue-500/50 transition-all duration-300"
                    whileHover={{ scale: 1.01 }}
                  >
                    <h3 className="text-xl font-medium mb-4 flex items-center">
                      <Building className="w-5 h-5 text-blue-400 mr-2" />
                      거북닷컴 솔루션
                    </h3>
                    <p className="text-gray-300 mb-4">
                      거북닷컴은 5년간 교육과 입시분야쪽 개발해 놓은 플랫폼들이 많습니다. 그 중, 당장 이달부터 수익을 낼
                      수 있는, 수시/정시 예측 플랫폼을 이식해 드리겠습니다.
                    </p>
                  </motion.div>
                </div>
              </motion.div>
            </div>

            <motion.div
              className="mt-12 text-center"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.1 }}
              viewport={{ once: true }}
            >
              <Button className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white rounded-full px-8 py-3 text-lg">
                <Link href="/policy-fund" className="flex items-center gap-2">
                  정책자금 컨설팅 자세히 보기
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="min-h-screen flex items-center justify-center relative py-20">
        <div className="absolute inset-0 bg-gradient-to-b from-[#000011] to-[#050520] z-0"></div>

        <motion.div
          className="absolute inset-0 z-0"
          animate={{
            background: [
              "radial-gradient(circle at 50% 50%, rgba(0, 85, 254, 0.1) 0%, rgba(0, 0, 0, 0) 50%)",
              "radial-gradient(circle at 50% 50%, rgba(0, 85, 254, 0.2) 0%, rgba(0, 0, 0, 0) 70%)",
              "radial-gradient(circle at 50% 50%, rgba(0, 85, 254, 0.1) 0%, rgba(0, 0, 0, 0) 50%)",
            ],
          }}
          transition={{
            duration: 5,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        />

        <div className="container mx-auto px-4 z-10 relative">
          <motion.div className="text-center">
            <motion.h2 className="text-4xl md:text-5xl font-bold mb-8 bg-gradient-to-r from-blue-400 to-purple-400 text-transparent bg-clip-text">
              디지털 혁신을 시작할 준비가 되셨나요?
            </motion.h2>

            <motion.p className="text-xl md:text-2xl mb-12 text-gray-300 max-w-3xl mx-auto">
              함께 아이디어를 현실로 만들고 비즈니스를 성장시켜 나가겠습니다.
            </motion.p>

            <Button className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white rounded-full px-8 py-4 text-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl">
              <Link href="/contact" className="text-white flex items-center gap-2">
                프로젝트 시작하기
                <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>

            <motion.div className="mt-16 grid md:grid-cols-3 gap-8">
              {[
                {
                  icon: Phone,
                  title: "연락처",
                  info: "010-2518-7139",
                  color: "bg-gradient-to-br from-blue-500 to-cyan-400",
                },
                {
                  icon: MessageSquare,
                  title: "이메일",
                  info: "withjuno@naver.com",
                  color: "bg-gradient-to-br from-purple-500 to-pink-400",
                },
                {
                  icon: Building,
                  title: "주소",
                  info: "대전광역시 서구 한밭대로 707번길 15, 6층",
                  color: "bg-gradient-to-br from-amber-500 to-orange-400",
                },
              ].map((contact, index) => (
                <motion.div
                  key={index}
                  whileHover={{ y: -5, transition: { duration: 0.2 } }}
                  className="bg-white/5 backdrop-blur-md rounded-xl p-6 border border-white/10 hover:border-blue-500/50 transition-all duration-300"
                >
                  <div className="flex items-center gap-4 mb-4">
                    <div className={`w-12 h-12 rounded-xl ${contact.color} flex items-center justify-center shadow-lg`}>
                      <contact.icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg font-medium">{contact.title}</h3>
                      <p className="text-blue-400">{contact.info}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#000011]/70 backdrop-blur-md py-16 relative z-10 border-t border-white/10">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-16">
            {/* 거북닷컴 섹션 */}
            <div>
              <div className="flex items-center gap-2 mb-6">
                <img
                  src="/geobuk-logo.png"
                  alt="거북닷컴 로고"
                  className="w-12 h-12 object-contain"
                />
                <span className="text-xl font-bold text-white">거북닷컴</span>
              </div>
              <p className="text-[#999999] mb-8">교육 플랫폼 전문 개발사, 거북닷컴이 함께합니다.</p>
            </div>

            {/* 서비스 섹션 */}
            <div>
              <h3 className="text-lg font-medium mb-6">서비스</h3>
              <ul className="space-y-4">
                <li>
                  <Link href="/services-page" className="text-blue-200 hover:text-white transition-colors">
                    웹 개발
                  </Link>
                </li>
                <li>
                  <Link href="/services-page" className="text-blue-200 hover:text-white transition-colors">
                    앱 개발
                  </Link>
                </li>
                <li>
                  <Link href="/services-page" className="text-blue-200 hover:text-white transition-colors">
                    AI 솔루션
                  </Link>
                </li>
                <li>
                  <Link href="/case-studies" className="text-blue-200 hover:text-white transition-colors">
                    구축 사례
                  </Link>
                </li>
              </ul>
            </div>

            {/* 리소스 섹션 */}
            <div>
              <h3 className="text-lg font-medium mb-6">리소스</h3>
              <ul className="space-y-4">
                <li>
                  <Link href="/tech-stack" className="text-gray-400 hover:text-white transition-colors">
                    기술 스택
                  </Link>
                </li>
                <li>
                  <Link href="/how-we-work-page" className="text-gray-400 hover:text-white transition-colors">
                    작업 방식
                  </Link>
                </li>
                <li>
                  <Link href="/policy-fund" className="text-gray-400 hover:text-white transition-colors">
                    정책자금 컨설팅
                  </Link>
                </li>
              </ul>
            </div>

            {/* 회사 정보 섹션 */}
            <div>
              <h3 className="text-lg font-medium mb-6">회사 정보</h3>
              <ul className="space-y-4">
                <li className="text-gray-400">거북닷컴</li>
                <li className="text-gray-400">사업자등록번호: 297-24-02011</li>
                <li className="text-gray-400">대전광역시 서구 한밭대로 707번길 15, 6층</li>
                <li className="text-gray-400">연락처: 042-484-3356</li>
                <li className="text-gray-400">대표: 강준호</li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center border-t border-white/10 pt-8">
            <p className="text-blue-200 text-sm mb-4 md:mb-0">© 2024 거북. 모든 권리 보유.</p>
            <div className="flex gap-6">
              <Link href="/terms" className="text-blue-200 text-sm hover:text-white transition-colors">
                이용약관
              </Link>
              <Link href="/privacy" className="text-blue-200 text-sm hover:text-white transition-colors">
                개인정보처리방침
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
