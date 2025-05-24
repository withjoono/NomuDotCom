"use client"

import { Card } from "@/components/ui/card"
import EstimateForm from '@/components/estimate-form'
import Navigation from "@/components/navigation"

export default function Estimate() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Navigation />
      <div className="min-h-screen flex flex-col justify-center pt-24 pb-16 container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-500 text-transparent bg-clip-text">
              앱 개발 견적 계산기
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              원하는 기능을 선택하고 예상 견적을 확인해보세요.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="bg-white/5 rounded-xl p-8 border border-white/10">
              <h2 className="text-2xl font-semibold mb-4 text-blue-400">가격 책정 기준</h2>
              <ul className="space-y-4 text-gray-300">
                <li className="flex items-start gap-2">
                  <span className="text-blue-400">•</span>
                  <span>기본 페이지 (5-10페이지): 기본 가격</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-400">•</span>
                  <span>추가 페이지당: 10-20만원</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-400">•</span>
                  <span>관리자 페이지: 별도 가격 책정</span>
                </li>
              </ul>
            </div>

            <div className="bg-white/5 rounded-xl p-8 border border-white/10">
              <h2 className="text-2xl font-semibold mb-4 text-blue-400">비용 구성</h2>
              <ul className="space-y-4 text-gray-300">
                <li className="flex items-start gap-2">
                  <span className="text-blue-400">•</span>
                  <span>디자인 비용: 전체 비용의 30%</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-400">•</span>
                  <span>개발 비용: 전체 비용의 50%</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-400">•</span>
                  <span>서버/호스팅: 전체 비용의 10%</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-400">•</span>
                  <span>유지보수: 전체 비용의 10%</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="bg-white/5 rounded-xl p-8 border border-white/10">
            <EstimateForm />
          </div>
        </div>
      </div>
    </div>
  )
} 