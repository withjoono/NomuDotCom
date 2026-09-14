/**
 * TCO(총소유비용) 비교 계산
 *
 * 여기 들어있는 모든 기본값은 "참고용 가정"입니다. 실제 견적이 아닙니다.
 * 화면에서 사용자가 전부 수정할 수 있고, 어떤 값을 썼는지 그대로 노출합니다.
 */

export type TcoInput = {
  headcount: number
  sites: number
  shiftWork: boolean
  needsErp: boolean
  years: number
  /** 구독형: 1인당 월 계정 단가(원) */
  seatPrice: number
  /** 구독형: 초기 셋업 비용(원) */
  saasSetup: number
  /** 구축형: 연 유지보수 비율 (구축비 대비, 0~1) */
  maintenanceRate: number
  /** ERP 연동 개발비(원). 양쪽에 동일하게 더해집니다. */
  erpCost: number
}

export const DEFAULT_INPUT: TcoInput = {
  headcount: 80,
  sites: 2,
  shiftWork: false,
  needsErp: false,
  years: 5,
  seatPrice: 3_000,
  saasSetup: 1_000_000,
  maintenanceRate: 0.15,
  erpCost: 8_000_000,
}

export type BuildCostLine = { label: string; amount: number }

/** 자체 구축비 추정 — 계산 근거를 항목별로 드러냅니다. */
export function estimateBuildCost(input: TcoInput): { total: number; lines: BuildCostLine[] } {
  const lines: BuildCostLine[] = [{ label: "기본 구축 (근태·인사·권한)", amount: 20_000_000 }]

  const { headcount, sites, shiftWork } = input
  let scale = 0
  let scaleLabel = ""
  if (headcount >= 1000) {
    scale = 40_000_000
    scaleLabel = "1,000명 이상"
  } else if (headcount >= 300) {
    scale = 25_000_000
    scaleLabel = "300~999명"
  } else if (headcount >= 100) {
    scale = 12_000_000
    scaleLabel = "100~299명"
  } else if (headcount >= 50) {
    scale = 5_000_000
    scaleLabel = "50~99명"
  }
  if (scale > 0) lines.push({ label: `규모 가산 (${scaleLabel})`, amount: scale })

  if (sites > 1) {
    const siteCost = Math.min((sites - 1) * 1_500_000, 15_000_000)
    lines.push({ label: `다지점 관리 (${sites}개 사업장)`, amount: siteCost })
  }
  if (shiftWork) lines.push({ label: "교대제·변형근로 정산 로직", amount: 8_000_000 })
  if (input.needsErp) lines.push({ label: "ERP 연동 개발", amount: input.erpCost })

  return { total: lines.reduce((s, l) => s + l.amount, 0), lines }
}

export type Point = { month: number; saas: number; build: number }

export type TcoResult = {
  buildCost: number
  buildLines: BuildCostLine[]
  series: Point[]
  totalMonths: number
  saasTotal: number
  buildTotal: number
  /** 구축형이 구독형보다 싸지는 개월 수. 기간 내에 역전이 없으면 null */
  breakEvenMonth: number | null
  monthlySaas: number
  monthlyMaintenance: number
  recommendation: { key: "saas" | "hybrid" | "custom"; title: string; body: string }
}

export function calculateTco(input: TcoInput): TcoResult {
  const { total: buildCost, lines: buildLines } = estimateBuildCost(input)
  const totalMonths = Math.max(1, Math.round(input.years * 12))

  const monthlySaas = input.seatPrice * input.headcount
  const monthlyMaintenance = (buildCost * input.maintenanceRate) / 12

  const saasStart = input.saasSetup + (input.needsErp ? input.erpCost : 0)

  const series: Point[] = []
  let breakEvenMonth: number | null = null
  for (let m = 0; m <= totalMonths; m++) {
    const saas = saasStart + monthlySaas * m
    const build = buildCost + monthlyMaintenance * m
    series.push({ month: m, saas, build })
    if (breakEvenMonth === null && m > 0 && build <= saas) breakEvenMonth = m
  }

  const last = series[series.length - 1]

  let recommendation: TcoResult["recommendation"]
  if (breakEvenMonth === null) {
    recommendation = {
      key: "saas",
      title: "구독형이 유리한 구간입니다",
      body: "검토하신 기간 안에는 자체 구축 비용을 회수하지 못합니다. 기성 서비스를 쓰면서 정말 필요한 기능만 따로 붙이는 쪽이 합리적입니다.",
    }
  } else if (breakEvenMonth > totalMonths * 0.6) {
    recommendation = {
      key: "hybrid",
      title: "하이브리드(모듈형)를 검토할 구간입니다",
      body: "역전 시점이 검토 기간의 후반부에 걸칩니다. 전부 새로 만들기보다, 기성 서비스에 우리 회사에만 필요한 모듈을 얹는 방식이 초기 부담을 낮춥니다.",
    }
  } else {
    recommendation = {
      key: "custom",
      title: "자체 구축이 유리한 구간입니다",
      body: "인원과 요구사항 기준으로 구축 비용을 비교적 이른 시점에 회수합니다. 구독료가 인원에 비례해 계속 늘어나는 구조라면 격차는 더 벌어집니다.",
    }
  }

  return {
    buildCost,
    buildLines,
    series,
    totalMonths,
    saasTotal: last.saas,
    buildTotal: last.build,
    breakEvenMonth,
    monthlySaas,
    monthlyMaintenance,
    recommendation,
  }
}

/** 원 단위 금액을 '1억 2,340만원' 형태로 */
export function formatKrw(won: number): string {
  const man = Math.round(won / 10_000)
  if (man >= 10_000) {
    const eok = Math.floor(man / 10_000)
    const rest = man % 10_000
    return rest === 0 ? `${eok}억원` : `${eok}억 ${rest.toLocaleString("ko-KR")}만원`
  }
  return `${man.toLocaleString("ko-KR")}만원`
}

export function formatMonths(months: number): string {
  const y = Math.floor(months / 12)
  const m = months % 12
  if (y === 0) return `${m}개월`
  if (m === 0) return `${y}년`
  return `${y}년 ${m}개월`
}
