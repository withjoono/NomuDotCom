"use client"

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Download, Mail, RefreshCw, Calendar, Clock, FileText, Building2, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import type { EstimateResult } from '@/types/estimate'
import { PROJECT_TYPES, DESIGN_TIERS, URGENCY_OPTIONS, MAINTENANCE_OPTIONS, HOSTING_OPTIONS } from '@/lib/estimate/pricing-data'
import { formatPrice, formatDate } from '@/lib/estimate/calculator'

interface SummaryStepProps {
  result: EstimateResult
  onReset: () => void
}

export default function SummaryStep({ result, onReset }: SummaryStepProps) {
  const projectType = PROJECT_TYPES[result.input.projectType]
  const designTier = DESIGN_TIERS[result.input.designTier]
  const urgency = URGENCY_OPTIONS[result.input.urgency]
  const maintenance = MAINTENANCE_OPTIONS[result.input.maintenance]
  const hosting = HOSTING_OPTIONS[result.input.hosting]

  const hasMonthlyFees = result.breakdown.maintenanceMonthly > 0 || result.breakdown.hostingMonthly > 0
  const monthlyTotal = result.breakdown.maintenanceMonthly + result.breakdown.hostingMonthly

  // PDF 컴포넌트 동적 로드 (SSR 방지)
  const [PDFDownloadLink, setPDFDownloadLink] = useState<React.ComponentType<{
    document: React.ReactElement
    fileName: string
    children: (props: { loading: boolean }) => React.ReactNode
  }> | null>(null)
  const [EstimatePDF, setEstimatePDF] = useState<React.ComponentType<{ result: EstimateResult }> | null>(null)
  const [isPdfReady, setIsPdfReady] = useState(false)

  useEffect(() => {
    // 클라이언트 사이드에서만 PDF 라이브러리 로드
    const loadPdfComponents = async () => {
      try {
        const [reactPdf, pdfTemplate] = await Promise.all([
          import('@react-pdf/renderer'),
          import('@/components/estimate/estimate-pdf')
        ])
        setPDFDownloadLink(() => reactPdf.PDFDownloadLink)
        setEstimatePDF(() => pdfTemplate.default)
        setIsPdfReady(true)
      } catch (error) {
        console.error('PDF 라이브러리 로드 실패:', error)
      }
    }
    loadPdfComponents()
  }, [])

  // 이메일 발송 (향후 구현)
  const handleSendEmail = () => {
    alert('이메일 발송 기능은 곧 추가될 예정입니다.')
  }

  return (
    <div className="space-y-8">
      <div className="text-center mb-8">
        <h2 className="text-2xl md:text-3xl font-bold mb-2">
          견적서 미리보기
        </h2>
        <p className="text-gray-400">
          아래 견적 내용을 확인해주세요
        </p>
      </div>

      {/* 견적서 카드 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-br from-white/10 to-white/5 rounded-2xl border border-white/20 overflow-hidden"
      >
        {/* 헤더 */}
        <div className="bg-gradient-to-r from-blue-500/20 to-purple-500/20 p-6 border-b border-white/10">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-2xl">🤖</span>
                <span className="text-xl font-bold">노무닷컴</span>
              </div>
              <p className="text-sm text-gray-400">소프트웨어 개발 전문 회사</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-400">견적번호</p>
              <p className="font-mono font-medium">{result.estimateNumber}</p>
              <p className="text-xs text-gray-500 mt-1">
                작성일: {formatDate(result.createdAt)}
              </p>
            </div>
          </div>
        </div>

        {/* 고객 정보 */}
        {result.input.clientInfo && (
          <div className="p-6 border-b border-white/10">
            <div className="flex items-center gap-2 mb-3">
              <Building2 className="w-4 h-4 text-blue-400" />
              <h3 className="font-semibold">수신</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
              {result.input.clientInfo.companyName && (
                <p><span className="text-gray-400">회사명:</span> {result.input.clientInfo.companyName}</p>
              )}
              <p><span className="text-gray-400">담당자:</span> {result.input.clientInfo.contactName}</p>
              <p><span className="text-gray-400">이메일:</span> {result.input.clientInfo.email}</p>
              {result.input.clientInfo.phone && (
                <p><span className="text-gray-400">연락처:</span> {result.input.clientInfo.phone}</p>
              )}
            </div>
            {result.input.clientInfo.projectName && (
              <p className="mt-2 text-sm">
                <span className="text-gray-400">프로젝트:</span> {result.input.clientInfo.projectName}
              </p>
            )}
          </div>
        )}

        {/* 프로젝트 개요 */}
        <div className="p-6 border-b border-white/10">
          <div className="flex items-center gap-2 mb-3">
            <FileText className="w-4 h-4 text-blue-400" />
            <h3 className="font-semibold">프로젝트 개요</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white/5 rounded-lg p-4">
              <p className="text-xs text-gray-400 mb-1">프로젝트 유형</p>
              <p className="font-medium">{projectType.icon} {projectType.name}</p>
            </div>
            <div className="bg-white/5 rounded-lg p-4">
              <p className="text-xs text-gray-400 mb-1">디자인 등급</p>
              <p className="font-medium">{designTier.name} (×{designTier.multiplier})</p>
            </div>
            <div className="bg-white/5 rounded-lg p-4">
              <p className="text-xs text-gray-400 mb-1">긴급도</p>
              <p className="font-medium">{urgency.label}</p>
            </div>
          </div>
        </div>

        {/* 견적 내역 */}
        <div className="p-6 border-b border-white/10">
          <h3 className="font-semibold mb-4">견적 내역</h3>
          <div className="space-y-3">
            {result.details.map((item, index) => (
              <div
                key={index}
                className="flex justify-between items-start py-2 border-b border-white/5 last:border-0"
              >
                <div>
                  <p className="font-medium">{item.name}</p>
                  {item.description && (
                    <p className="text-xs text-gray-400">{item.description}</p>
                  )}
                  {item.days && item.days > 0 && (
                    <p className="text-xs text-gray-500">예상 {item.days}일</p>
                  )}
                </div>
                <p className={`font-medium ${item.price === 0 ? 'text-gray-500' : 'text-blue-400'}`}>
                  {item.price === 0 ? '-' : `${formatPrice(item.price)}원`}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* 금액 요약 */}
        <div className="p-6 border-b border-white/10 bg-white/5">
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-400">공급가액</span>
              <span>{formatPrice(result.breakdown.subtotal)}원</span>
            </div>
            {result.breakdown.designMultiplier !== 1 && (
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">디자인 배수</span>
                <span>×{result.breakdown.designMultiplier}</span>
              </div>
            )}
            {result.breakdown.urgencyMultiplier !== 1 && (
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">긴급 배수</span>
                <span>×{result.breakdown.urgencyMultiplier}</span>
              </div>
            )}
            <div className="flex justify-between text-sm">
              <span className="text-gray-400">부가세 (10%)</span>
              <span>{formatPrice(result.breakdown.vat)}원</span>
            </div>
            <div className="flex justify-between pt-3 border-t border-white/10">
              <span className="text-lg font-semibold">총 견적 금액</span>
              <span className="text-2xl font-bold text-blue-400">
                {formatPrice(result.breakdown.total)}원
              </span>
            </div>
          </div>
        </div>

        {/* 월간 비용 */}
        {hasMonthlyFees && (
          <div className="p-6 border-b border-white/10">
            <h3 className="font-semibold mb-3">월간 비용 (선택)</h3>
            <div className="space-y-2 text-sm">
              {result.breakdown.maintenanceMonthly > 0 && (
                <div className="flex justify-between">
                  <span className="text-gray-400">유지보수 ({maintenance.label})</span>
                  <span>{formatPrice(result.breakdown.maintenanceMonthly)}원/월</span>
                </div>
              )}
              {result.breakdown.hostingMonthly > 0 && (
                <div className="flex justify-between">
                  <span className="text-gray-400">호스팅 ({hosting.label})</span>
                  <span>{formatPrice(result.breakdown.hostingMonthly)}원/월</span>
                </div>
              )}
              <div className="flex justify-between pt-2 border-t border-white/10">
                <span className="font-medium">월간 합계</span>
                <span className="font-medium text-purple-400">
                  {formatPrice(monthlyTotal)}원/월
                </span>
              </div>
            </div>
          </div>
        )}

        {/* 일정 */}
        <div className="p-6 border-b border-white/10">
          <div className="flex items-center gap-2 mb-3">
            <Calendar className="w-4 h-4 text-blue-400" />
            <h3 className="font-semibold">예상 일정</h3>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-gray-400" />
              <span className="text-lg font-semibold text-purple-400">
                {result.timeline.totalDays}일
              </span>
            </div>
            {result.timeline.startDate && result.timeline.endDate && (
              <span className="text-sm text-gray-400">
                ({formatDate(result.timeline.startDate)} ~ {formatDate(result.timeline.endDate)})
              </span>
            )}
          </div>
        </div>

        {/* 결제 조건 */}
        <div className="p-6">
          <h3 className="font-semibold mb-3">결제 조건</h3>
          <ul className="space-y-2 text-sm text-gray-400">
            <li className="flex items-center gap-2">
              <span className="text-blue-400">•</span>
              계약금: 30% (착수 시)
            </li>
            <li className="flex items-center gap-2">
              <span className="text-blue-400">•</span>
              중도금: 40% (중간 검수 후)
            </li>
            <li className="flex items-center gap-2">
              <span className="text-blue-400">•</span>
              잔금: 30% (최종 납품 후)
            </li>
          </ul>
          <p className="mt-4 text-xs text-gray-500">
            * 본 견적서의 유효기간은 작성일로부터 30일입니다.
          </p>
        </div>
      </motion.div>

      {/* 액션 버튼 */}
      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        {isPdfReady && PDFDownloadLink && EstimatePDF ? (
          <PDFDownloadLink
            document={<EstimatePDF result={result} />}
            fileName={`견적서-${result.estimateNumber}.pdf`}
          >
            {({ loading }) => (
              <Button
                className="flex items-center gap-2 bg-blue-500 hover:bg-blue-600"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    PDF 생성 중...
                  </>
                ) : (
                  <>
                    <Download className="w-4 h-4" />
                    PDF 다운로드
                  </>
                )}
              </Button>
            )}
          </PDFDownloadLink>
        ) : (
          <Button
            className="flex items-center gap-2 bg-blue-500 hover:bg-blue-600"
            disabled
          >
            <Loader2 className="w-4 h-4 animate-spin" />
            PDF 준비 중...
          </Button>
        )}
        <Button
          onClick={handleSendEmail}
          variant="outline"
          className="flex items-center gap-2"
        >
          <Mail className="w-4 h-4" />
          이메일 발송
        </Button>
        <Button
          onClick={onReset}
          variant="ghost"
          className="flex items-center gap-2"
        >
          <RefreshCw className="w-4 h-4" />
          새로운 견적
        </Button>
      </div>
    </div>
  )
}
