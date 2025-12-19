"use client"

import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
} from '@react-pdf/renderer'
import type { EstimateResult } from '@/types/estimate'
import {
  PROJECT_TYPES,
  DESIGN_TIERS,
  URGENCY_OPTIONS,
  MAINTENANCE_OPTIONS,
  HOSTING_OPTIONS,
} from '@/lib/estimate/pricing-data'

// 금액 포맷팅
const formatPrice = (price: number): string => {
  return new Intl.NumberFormat('ko-KR').format(price)
}

// 날짜 포맷팅
const formatDate = (date: Date | string): string => {
  const d = typeof date === 'string' ? new Date(date) : date
  const year = d.getFullYear()
  const month = d.getMonth() + 1
  const day = d.getDate()
  return `${year}년 ${month}월 ${day}일`
}

// PDF 스타일 정의
const styles = StyleSheet.create({
  page: {
    padding: 40,
    fontSize: 10,
    fontFamily: 'Helvetica',
    backgroundColor: '#ffffff',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 30,
    paddingBottom: 20,
    borderBottomWidth: 2,
    borderBottomColor: '#3b82f6',
  },
  logo: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1e40af',
  },
  companyInfo: {
    fontSize: 8,
    color: '#6b7280',
    marginTop: 4,
  },
  estimateInfo: {
    textAlign: 'right',
  },
  estimateNumber: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#1e40af',
  },
  estimateDate: {
    fontSize: 8,
    color: '#6b7280',
    marginTop: 4,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30,
    color: '#1f2937',
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: 'bold',
    backgroundColor: '#f3f4f6',
    padding: 8,
    marginBottom: 10,
    color: '#374151',
  },
  row: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
    paddingVertical: 6,
  },
  col1: {
    width: '15%',
    color: '#6b7280',
  },
  col2: {
    width: '50%',
  },
  col3: {
    width: '15%',
    textAlign: 'center',
    color: '#6b7280',
  },
  col4: {
    width: '20%',
    textAlign: 'right',
    color: '#1e40af',
    fontWeight: 'bold',
  },
  tableHeader: {
    flexDirection: 'row',
    backgroundColor: '#1e40af',
    padding: 8,
    marginBottom: 0,
  },
  tableHeaderText: {
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: 9,
  },
  clientSection: {
    backgroundColor: '#f9fafb',
    padding: 15,
    marginBottom: 20,
    borderRadius: 4,
  },
  clientRow: {
    flexDirection: 'row',
    marginBottom: 4,
  },
  clientLabel: {
    width: '20%',
    color: '#6b7280',
  },
  clientValue: {
    width: '80%',
  },
  summarySection: {
    marginTop: 20,
    padding: 15,
    backgroundColor: '#eff6ff',
    borderRadius: 4,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 4,
  },
  summaryLabel: {
    color: '#374151',
  },
  summaryValue: {
    fontWeight: 'bold',
    color: '#1e40af',
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: 10,
    marginTop: 10,
    borderTopWidth: 2,
    borderTopColor: '#1e40af',
  },
  totalLabel: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1f2937',
  },
  totalValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1e40af',
  },
  monthlySection: {
    marginTop: 15,
    paddingTop: 15,
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
  },
  monthlyTitle: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#6b7280',
    marginBottom: 8,
  },
  timelineSection: {
    marginTop: 20,
    padding: 15,
    backgroundColor: '#faf5ff',
    borderRadius: 4,
  },
  timelineTitle: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#7c3aed',
    marginBottom: 8,
  },
  timelineValue: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#5b21b6',
  },
  paymentSection: {
    marginTop: 20,
  },
  paymentTitle: {
    fontSize: 11,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#374151',
  },
  paymentItem: {
    flexDirection: 'row',
    marginBottom: 4,
  },
  paymentBullet: {
    width: 15,
    color: '#3b82f6',
  },
  paymentText: {
    flex: 1,
    color: '#4b5563',
  },
  footer: {
    position: 'absolute',
    bottom: 40,
    left: 40,
    right: 40,
    paddingTop: 15,
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
  },
  footerText: {
    fontSize: 8,
    color: '#9ca3af',
    textAlign: 'center',
  },
  validityText: {
    fontSize: 8,
    color: '#ef4444',
    textAlign: 'center',
    marginTop: 4,
  },
})

interface EstimatePDFProps {
  result: EstimateResult
}

export default function EstimatePDF({ result }: EstimatePDFProps) {
  const projectType = PROJECT_TYPES[result.input.projectType]
  const designTier = DESIGN_TIERS[result.input.designTier]
  const urgency = URGENCY_OPTIONS[result.input.urgency]
  const maintenance = MAINTENANCE_OPTIONS[result.input.maintenance]
  const hosting = HOSTING_OPTIONS[result.input.hosting]

  const hasMonthlyFees =
    result.breakdown.maintenanceMonthly > 0 || result.breakdown.hostingMonthly > 0
  const monthlyTotal =
    result.breakdown.maintenanceMonthly + result.breakdown.hostingMonthly

  return (
    <Document
      title={`견적서 ${result.estimateNumber}`}
      author="거북닷컴"
      subject="소프트웨어 개발 견적서"
      keywords="견적서, 소프트웨어 개발, 거북닷컴"
      creator="거북닷컴 견적 시스템"
      producer="@react-pdf/renderer"
    >
      <Page size="A4" style={styles.page}>
        {/* 헤더 */}
        <View style={styles.header}>
          <View>
            <Text style={styles.logo}>GEOBUK.COM</Text>
            <Text style={styles.companyInfo}>소프트웨어 개발 전문 회사</Text>
            <Text style={styles.companyInfo}>www.geobuk.com | contact@geobuk.com</Text>
          </View>
          <View style={styles.estimateInfo}>
            <Text style={styles.estimateNumber}>{result.estimateNumber}</Text>
            <Text style={styles.estimateDate}>
              작성일: {formatDate(result.createdAt)}
            </Text>
          </View>
        </View>

        {/* 제목 */}
        <Text style={styles.title}>견 적 서</Text>

        {/* 고객 정보 */}
        {result.input.clientInfo && (
          <View style={styles.clientSection}>
            <Text style={styles.sectionTitle}>수신</Text>
            {result.input.clientInfo.companyName && (
              <View style={styles.clientRow}>
                <Text style={styles.clientLabel}>회사명:</Text>
                <Text style={styles.clientValue}>
                  {result.input.clientInfo.companyName}
                </Text>
              </View>
            )}
            <View style={styles.clientRow}>
              <Text style={styles.clientLabel}>담당자:</Text>
              <Text style={styles.clientValue}>
                {result.input.clientInfo.contactName}
              </Text>
            </View>
            <View style={styles.clientRow}>
              <Text style={styles.clientLabel}>이메일:</Text>
              <Text style={styles.clientValue}>{result.input.clientInfo.email}</Text>
            </View>
            {result.input.clientInfo.phone && (
              <View style={styles.clientRow}>
                <Text style={styles.clientLabel}>연락처:</Text>
                <Text style={styles.clientValue}>{result.input.clientInfo.phone}</Text>
              </View>
            )}
            {result.input.clientInfo.projectName && (
              <View style={styles.clientRow}>
                <Text style={styles.clientLabel}>프로젝트:</Text>
                <Text style={styles.clientValue}>
                  {result.input.clientInfo.projectName}
                </Text>
              </View>
            )}
          </View>
        )}

        {/* 프로젝트 개요 */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>프로젝트 개요</Text>
          <View style={styles.row}>
            <Text style={styles.clientLabel}>프로젝트 유형:</Text>
            <Text style={styles.clientValue}>{projectType.name}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.clientLabel}>디자인 등급:</Text>
            <Text style={styles.clientValue}>
              {designTier.name} (x{designTier.multiplier})
            </Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.clientLabel}>긴급도:</Text>
            <Text style={styles.clientValue}>{urgency.label}</Text>
          </View>
        </View>

        {/* 견적 내역 테이블 */}
        <View style={styles.section}>
          <View style={styles.tableHeader}>
            <Text style={[styles.tableHeaderText, { width: '15%' }]}>구분</Text>
            <Text style={[styles.tableHeaderText, { width: '50%' }]}>항목</Text>
            <Text style={[styles.tableHeaderText, { width: '15%', textAlign: 'center' }]}>
              소요일
            </Text>
            <Text style={[styles.tableHeaderText, { width: '20%', textAlign: 'right' }]}>
              금액
            </Text>
          </View>

          {result.details.map((item, index) => (
            <View key={index} style={styles.row}>
              <Text style={styles.col1}>{item.category}</Text>
              <Text style={styles.col2}>{item.name}</Text>
              <Text style={styles.col3}>{item.days ? `${item.days}일` : '-'}</Text>
              <Text style={styles.col4}>
                {item.price > 0 ? `${formatPrice(item.price)}원` : '-'}
              </Text>
            </View>
          ))}
        </View>

        {/* 금액 요약 */}
        <View style={styles.summarySection}>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>공급가액</Text>
            <Text style={styles.summaryValue}>
              {formatPrice(result.breakdown.subtotal)}원
            </Text>
          </View>
          {result.breakdown.designMultiplier !== 1 && (
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>디자인 배수</Text>
              <Text style={styles.summaryValue}>x{result.breakdown.designMultiplier}</Text>
            </View>
          )}
          {result.breakdown.urgencyMultiplier !== 1 && (
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>긴급 배수</Text>
              <Text style={styles.summaryValue}>x{result.breakdown.urgencyMultiplier}</Text>
            </View>
          )}
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>부가세 (10%)</Text>
            <Text style={styles.summaryValue}>{formatPrice(result.breakdown.vat)}원</Text>
          </View>
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>총 견적 금액</Text>
            <Text style={styles.totalValue}>{formatPrice(result.breakdown.total)}원</Text>
          </View>

          {/* 월간 비용 */}
          {hasMonthlyFees && (
            <View style={styles.monthlySection}>
              <Text style={styles.monthlyTitle}>월간 비용 (선택)</Text>
              {result.breakdown.maintenanceMonthly > 0 && (
                <View style={styles.summaryRow}>
                  <Text style={styles.summaryLabel}>유지보수 ({maintenance.label})</Text>
                  <Text style={styles.summaryValue}>
                    {formatPrice(result.breakdown.maintenanceMonthly)}원/월
                  </Text>
                </View>
              )}
              {result.breakdown.hostingMonthly > 0 && (
                <View style={styles.summaryRow}>
                  <Text style={styles.summaryLabel}>호스팅 ({hosting.label})</Text>
                  <Text style={styles.summaryValue}>
                    {formatPrice(result.breakdown.hostingMonthly)}원/월
                  </Text>
                </View>
              )}
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>월간 합계</Text>
                <Text style={[styles.summaryValue, { color: '#7c3aed' }]}>
                  {formatPrice(monthlyTotal)}원/월
                </Text>
              </View>
            </View>
          )}
        </View>

        {/* 예상 일정 */}
        <View style={styles.timelineSection}>
          <Text style={styles.timelineTitle}>예상 일정</Text>
          <Text style={styles.timelineValue}>
            {result.timeline.totalDays}일
            {result.timeline.startDate && result.timeline.endDate && (
              ` (${formatDate(result.timeline.startDate)} ~ ${formatDate(result.timeline.endDate)})`
            )}
          </Text>
        </View>

        {/* 결제 조건 */}
        <View style={styles.paymentSection}>
          <Text style={styles.paymentTitle}>결제 조건</Text>
          <View style={styles.paymentItem}>
            <Text style={styles.paymentBullet}>•</Text>
            <Text style={styles.paymentText}>계약금: 30% (착수 시)</Text>
          </View>
          <View style={styles.paymentItem}>
            <Text style={styles.paymentBullet}>•</Text>
            <Text style={styles.paymentText}>중도금: 40% (중간 검수 후)</Text>
          </View>
          <View style={styles.paymentItem}>
            <Text style={styles.paymentBullet}>•</Text>
            <Text style={styles.paymentText}>잔금: 30% (최종 납품 후)</Text>
          </View>
        </View>

        {/* 푸터 */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>
            거북닷컴 | 사업자등록번호: 000-00-00000 | www.geobuk.com
          </Text>
          <Text style={styles.validityText}>
            * 본 견적서의 유효기간은 작성일로부터 30일입니다.
          </Text>
        </View>
      </Page>
    </Document>
  )
}
