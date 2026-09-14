"use client"

import { useMemo, useState, type FormEvent } from "react"
import Link from "next/link"
import TcoChart from "@/components/tco/tco-chart"
import { submitTcoLead } from "@/app/actions/lead-actions"
import { DEFAULT_INPUT, calculateTco, formatKrw, formatMonths, type TcoInput } from "@/lib/tco"

const YEAR_OPTIONS = [3, 5, 7]

function NumberField({
  id,
  label,
  suffix,
  value,
  min,
  max,
  step = 1,
  onChange,
  hint,
}: {
  id: string
  label: string
  suffix?: string
  value: number
  min: number
  max: number
  step?: number
  onChange: (v: number) => void
  hint?: string
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm text-gray-300 mb-2">
        {label}
      </label>
      <div className="flex items-center gap-2">
        <input
          id={id}
          type="number"
          inputMode="numeric"
          value={Number.isFinite(value) ? value : ""}
          min={min}
          max={max}
          step={step}
          onChange={(e) => {
            const n = Number(e.target.value)
            onChange(Number.isFinite(n) ? Math.min(Math.max(n, min), max) : min)
          }}
          className="w-full bg-white/5 border border-white/15 rounded-lg px-3 py-2 text-white tabular-nums focus:outline-none focus:border-blue-400 transition-colors"
        />
        {suffix && <span className="text-sm text-gray-400 whitespace-nowrap">{suffix}</span>}
      </div>
      {hint && <p className="text-xs text-gray-500 mt-1.5">{hint}</p>}
    </div>
  )
}

function Toggle({
  id,
  label,
  desc,
  checked,
  onChange,
}: {
  id: string
  label: string
  desc: string
  checked: boolean
  onChange: (v: boolean) => void
}) {
  return (
    <label
      htmlFor={id}
      className={`flex items-start gap-3 p-4 rounded-lg border cursor-pointer transition-colors ${
        checked ? "bg-blue-500/10 border-blue-500/50" : "bg-white/5 border-white/10 hover:border-white/25"
      }`}
    >
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="mt-1 accent-blue-500 w-4 h-4"
      />
      <span>
        <span className="block text-sm text-white font-medium">{label}</span>
        <span className="block text-xs text-gray-400 mt-1 leading-relaxed">{desc}</span>
      </span>
    </label>
  )
}

export default function TcoCalculator() {
  const [input, setInput] = useState<TcoInput>(DEFAULT_INPUT)
  const [showAssumptions, setShowAssumptions] = useState(false)
  const [lead, setLead] = useState({ name: "", email: "", company: "" })
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)
  const [error, setError] = useState("")

  const result = useMemo(() => calculateTco(input), [input])
  const set = <K extends keyof TcoInput>(k: K, v: TcoInput[K]) => setInput((p) => ({ ...p, [k]: v }))

  const summary = useMemo(() => {
    const lines = [
      `인원 ${input.headcount}명 · 사업장 ${input.sites}곳 · 교대제 ${input.shiftWork ? "있음" : "없음"} · ERP 연동 ${
        input.needsErp ? "필요" : "불필요"
      }`,
      `검토 기간 ${input.years}년`,
      `구독형 누적 ${formatKrw(result.saasTotal)} / 자체 구축 누적 ${formatKrw(result.buildTotal)}`,
      result.breakEvenMonth === null
        ? "기간 내 역전 없음"
        : `역전 시점 ${formatMonths(result.breakEvenMonth)}`,
      `권고: ${result.recommendation.title}`,
      `가정 — 계정단가 ${input.seatPrice.toLocaleString("ko-KR")}원/월·인, 구독 셋업 ${formatKrw(
        input.saasSetup,
      )}, 유지보수율 연 ${Math.round(input.maintenanceRate * 100)}%${
        input.needsErp ? `, 연동비 ${formatKrw(input.erpCost)}` : ""
      }`,
    ]
    return lines.join("\n")
  }, [input, result])

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSending(true)
    setError("")
    try {
      const res = await submitTcoLead({ ...lead, summary })
      if (!res.success) {
        setError(res.message ?? "접수 중 문제가 발생했습니다.")
        return
      }
      setSent(true)
    } catch {
      setError("접수 중 문제가 발생했습니다. 잠시 후 다시 시도해 주세요.")
    } finally {
      setSending(false)
    }
  }

  const diff = Math.abs(result.saasTotal - result.buildTotal)
  const cheaper = result.buildTotal < result.saasTotal ? "자체 구축" : "구독형"

  return (
    <div className="grid lg:grid-cols-[minmax(0,340px)_minmax(0,1fr)] gap-8 items-start">
      {/* 입력 */}
      <div className="bg-white/5 backdrop-blur-md rounded-xl p-6 border border-white/10 lg:sticky lg:top-24">
        <h2 className="text-xl font-semibold mb-5">우리 회사 조건</h2>

        <div className="flex flex-col gap-5">
          <NumberField
            id="headcount"
            label="상시 근로자 수"
            suffix="명"
            value={input.headcount}
            min={1}
            max={5000}
            onChange={(v) => set("headcount", v)}
          />
          <NumberField
            id="sites"
            label="사업장 수"
            suffix="곳"
            value={input.sites}
            min={1}
            max={50}
            onChange={(v) => set("sites", v)}
            hint="본사·지사·공장·매장을 모두 포함합니다."
          />

          <div className="flex flex-col gap-3">
            <Toggle
              id="shift"
              label="교대제 · 변형근로 있음"
              desc="교대 스케줄과 정산 로직이 들어가면 구축 난이도가 올라갑니다."
              checked={input.shiftWork}
              onChange={(v) => set("shiftWork", v)}
            />
            <Toggle
              id="erp"
              label="기존 ERP 연동 필요"
              desc="더존·SAP 등과 데이터를 주고받아야 하는 경우입니다."
              checked={input.needsErp}
              onChange={(v) => set("needsErp", v)}
            />
          </div>

          <div>
            <span className="block text-sm text-gray-300 mb-2">검토 기간</span>
            <div className="flex gap-2">
              {YEAR_OPTIONS.map((y) => (
                <button
                  key={y}
                  type="button"
                  onClick={() => set("years", y)}
                  className={`flex-1 py-2 rounded-lg border text-sm transition-colors ${
                    input.years === y
                      ? "bg-blue-500/15 border-blue-500/60 text-white"
                      : "bg-white/5 border-white/10 text-gray-400 hover:border-white/30"
                  }`}
                >
                  {y}년
                </button>
              ))}
            </div>
          </div>

          <div className="pt-2 border-t border-white/10">
            <button
              type="button"
              onClick={() => setShowAssumptions((s) => !s)}
              className="text-sm text-blue-400 hover:text-blue-300 transition-colors"
            >
              {showAssumptions ? "가정값 접기" : "계산 가정값 보기 · 수정"}
            </button>

            {showAssumptions && (
              <div className="flex flex-col gap-4 mt-4">
                <NumberField
                  id="seat"
                  label="구독 계정 단가"
                  suffix="원/월·인"
                  value={input.seatPrice}
                  min={0}
                  max={50_000}
                  step={500}
                  onChange={(v) => set("seatPrice", v)}
                />
                <NumberField
                  id="setup"
                  label="구독 초기 셋업"
                  suffix="원"
                  value={input.saasSetup}
                  min={0}
                  max={100_000_000}
                  step={500_000}
                  onChange={(v) => set("saasSetup", v)}
                />
                <NumberField
                  id="maint"
                  label="연 유지보수율"
                  suffix="%"
                  value={Math.round(input.maintenanceRate * 100)}
                  min={0}
                  max={40}
                  onChange={(v) => set("maintenanceRate", v / 100)}
                  hint="자체 구축비 대비 연간 유지보수 비용 비율입니다."
                />
                {input.needsErp && (
                  <NumberField
                    id="erpcost"
                    label="ERP 연동 개발비"
                    suffix="원"
                    value={input.erpCost}
                    min={0}
                    max={200_000_000}
                    step={1_000_000}
                    onChange={(v) => set("erpCost", v)}
                    hint="양쪽 모두에 동일하게 더해집니다."
                  />
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 결과 */}
      <div className="flex flex-col gap-8 min-w-0">
        <div className="bg-white/5 backdrop-blur-md rounded-xl p-6 md:p-8 border border-white/10">
          <div className="grid sm:grid-cols-3 gap-6 mb-8">
            <div>
              <p className="text-xs text-gray-500 mb-1.5">{input.years}년 누적 · 구독형</p>
              <p className="text-2xl font-bold tabular-nums" style={{ color: "#3987e5" }}>
                {formatKrw(result.saasTotal)}
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-500 mb-1.5">{input.years}년 누적 · 자체 구축</p>
              <p className="text-2xl font-bold tabular-nums" style={{ color: "#d95926" }}>
                {formatKrw(result.buildTotal)}
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-500 mb-1.5">역전 시점</p>
              <p className="text-2xl font-bold tabular-nums text-white">
                {result.breakEvenMonth === null ? "없음" : formatMonths(result.breakEvenMonth)}
              </p>
            </div>
          </div>

          <TcoChart series={result.series} breakEvenMonth={result.breakEvenMonth} />

          <p className="text-sm text-gray-400 mt-4 leading-relaxed">
            {input.years}년 시점에는 <b className="text-white">{cheaper}</b>이 {formatKrw(diff)} 저렴합니다. 구독형은
            인원에 비례해 매달 {formatKrw(result.monthlySaas)}씩, 구축형은 유지보수로 매달 약{" "}
            {formatKrw(result.monthlyMaintenance)}씩 늘어납니다.
          </p>
        </div>

        <div className="bg-white/5 backdrop-blur-md rounded-xl p-6 md:p-8 border border-white/10">
          <p className="text-xs text-blue-400 mb-2 tracking-wide">권고</p>
          <h3 className="text-2xl font-semibold mb-3">{result.recommendation.title}</h3>
          <p className="text-gray-300 leading-relaxed mb-6 max-w-2xl">{result.recommendation.body}</p>

          <p className="text-xs text-gray-500 mb-3 tracking-wide">자체 구축비 산출 내역</p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <tbody>
                {result.buildLines.map((l) => (
                  <tr key={l.label} className="border-b border-white/5">
                    <td className="py-2.5 pr-4 text-gray-300">{l.label}</td>
                    <td className="py-2.5 text-right text-gray-300 tabular-nums whitespace-nowrap">
                      {formatKrw(l.amount)}
                    </td>
                  </tr>
                ))}
                <tr>
                  <td className="py-3 pr-4 text-white font-medium">합계</td>
                  <td className="py-3 text-right text-white font-medium tabular-nums whitespace-nowrap">
                    {formatKrw(result.buildCost)}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* 리드 수집 */}
        <div className="bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-xl p-6 md:p-8 border border-blue-500/25">
          {sent ? (
            <div>
              <h3 className="text-2xl font-semibold mb-3">접수됐습니다</h3>
              <p className="text-gray-300 leading-relaxed mb-6">
                계산 조건과 결과를 함께 받았습니다. 영업일 기준 하루 안에 정리한 내용을 보내 드리겠습니다.
              </p>
              <Link
                href="/estimate"
                className="inline-block bg-white/10 hover:bg-white/20 text-white rounded-full px-6 py-3 transition-colors"
              >
                기다리는 동안 AI 견적 상담 해보기
              </Link>
            </div>
          ) : (
            <>
              <h3 className="text-2xl font-semibold mb-3">이 결과로 상담 요청하기</h3>
              <p className="text-gray-300 leading-relaxed mb-6 max-w-2xl">
                지금 입력한 조건과 계산 결과를 그대로 담아 보냅니다. 어디까지가 가정이고 어디가 실제 견적과 달라지는지
                짚어 드립니다.
              </p>
              <form onSubmit={handleSubmit} className="flex flex-col gap-4 max-w-xl">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="lead-name" className="block text-sm text-gray-300 mb-2">
                      이름 <span className="text-blue-400">*</span>
                    </label>
                    <input
                      id="lead-name"
                      required
                      value={lead.name}
                      onChange={(e) => setLead({ ...lead, name: e.target.value })}
                      className="w-full bg-white/5 border border-white/15 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-blue-400 transition-colors"
                    />
                  </div>
                  <div>
                    <label htmlFor="lead-company" className="block text-sm text-gray-300 mb-2">
                      회사명
                    </label>
                    <input
                      id="lead-company"
                      value={lead.company}
                      onChange={(e) => setLead({ ...lead, company: e.target.value })}
                      className="w-full bg-white/5 border border-white/15 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-blue-400 transition-colors"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="lead-email" className="block text-sm text-gray-300 mb-2">
                    이메일 <span className="text-blue-400">*</span>
                  </label>
                  <input
                    id="lead-email"
                    type="email"
                    required
                    value={lead.email}
                    onChange={(e) => setLead({ ...lead, email: e.target.value })}
                    className="w-full bg-white/5 border border-white/15 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-blue-400 transition-colors"
                  />
                </div>

                {error && <p className="text-sm text-red-400">{error}</p>}

                <button
                  type="submit"
                  disabled={sending}
                  className="self-start bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 disabled:opacity-60 text-white rounded-full px-8 py-3 transition-all duration-300"
                >
                  {sending ? "보내는 중…" : "결과 보내고 상담 요청"}
                </button>
                <p className="text-xs text-gray-500 leading-relaxed">
                  입력하신 정보는 상담 목적으로만 사용합니다.
                </p>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
