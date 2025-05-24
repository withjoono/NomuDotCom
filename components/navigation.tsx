"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight, Menu, X, ChevronDown } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

export default function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const [techStackOpen, setTechStackOpen] = useState(false)
  const [consultingOpen, setConsultingOpen] = useState(false)

  return (
    <>
      {/* Navigation */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#000011]/30 backdrop-blur-md">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div>
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/%EA%B1%B0%EB%B6%81%EB%8B%B7%EC%BB%B4_%EB%A1%9C%EA%B3%A0__3_-removebg-preview-asYNzxfo6mQzwXhE8kHU65sWlFECK2.png"
                alt="거북닷컴 로고"
                className="w-12 h-12 object-contain"
              />
            </div>
            <span className="text-xl font-bold text-white">거북닷컴</span>
          </Link>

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
            <DropdownMenu>
              <DropdownMenuTrigger className="text-sm hover:text-blue-400 transition-colors flex items-center gap-1 focus:outline-none">
                Services <ChevronDown className="h-4 w-4" />
              </DropdownMenuTrigger>
              <DropdownMenuContent className="bg-[#0a0a1a] border border-white/10">
                <DropdownMenuItem className="focus:bg-white/10">
                  <Link href="/software-services" className="w-full text-sm hover:text-blue-400 transition-colors">
                    Software Services
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem className="focus:bg-white/10">
                  <Link href="/ai-services" className="w-full text-sm hover:text-blue-400 transition-colors">
                    AI Services
                  </Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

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

            <Link href="/estimate" className="text-sm hover:text-blue-400 transition-colors">
              Estimate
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
              Contact Us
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

              <Link
                href="/estimate"
                className="text-lg hover:text-blue-400 transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                Estimate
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

              <Link
                href="/estimate"
                className="text-lg hover:text-blue-400 transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                Estimate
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
    </>
  )
}

