"use client"

import { useMemo, useRef, useState } from "react"
import { formatKrw, formatMonths, type Point } from "@/lib/tco"

/**
 * 누적 비용 비교 라인 차트.
 * 시리즈 색은 검증된 2색 조합(파랑/주황)이며 색 외에 직접 라벨로도 구분됩니다.
 */
const SERIES = {
  saas: { color: "#3987e5", label: "구독형" },
  build: { color: "#d95926", label: "자체 구축" },
}

const W = 720
const H = 320
const PAD = { top: 24, right: 92, bottom: 40, left: 76 }

export default function TcoChart({
  series,
  breakEvenMonth,
}: {
  series: Point[]
  breakEvenMonth: number | null
}) {
  const [hover, setHover] = useState<number | null>(null)
  const svgRef = useRef<SVGSVGElement>(null)

  const { xOf, yOf, ticks, maxY, totalMonths } = useMemo(() => {
    const totalMonths = series[series.length - 1]?.month ?? 1
    const maxRaw = Math.max(...series.map((p) => Math.max(p.saas, p.build)), 1)
    const step = Math.pow(10, Math.floor(Math.log10(maxRaw)))
    const maxY = Math.ceil(maxRaw / step) * step
    const plotW = W - PAD.left - PAD.right
    const plotH = H - PAD.top - PAD.bottom
    const xOf = (m: number) => PAD.left + (m / Math.max(totalMonths, 1)) * plotW
    const yOf = (v: number) => PAD.top + plotH - (v / maxY) * plotH
    const ticks = [0, 0.25, 0.5, 0.75, 1].map((r) => maxY * r)
    return { xOf, yOf, ticks, maxY, totalMonths }
  }, [series])

  const path = (key: "saas" | "build") =>
    series.map((p, i) => `${i === 0 ? "M" : "L"}${xOf(p.month).toFixed(1)},${yOf(p[key]).toFixed(1)}`).join(" ")

  const yearMarks = useMemo(() => {
    const out: number[] = []
    for (let m = 0; m <= totalMonths; m += 12) out.push(m)
    return out
  }, [totalMonths])

  const handleMove = (e: React.MouseEvent<SVGSVGElement>) => {
    const rect = svgRef.current?.getBoundingClientRect()
    if (!rect) return
    const x = ((e.clientX - rect.left) / rect.width) * W
    const plotW = W - PAD.left - PAD.right
    const ratio = (x - PAD.left) / plotW
    const m = Math.round(ratio * totalMonths)
    setHover(Math.min(Math.max(m, 0), totalMonths))
  }

  const hoverPoint = hover !== null ? series[hover] : null
  const last = series[series.length - 1]

  return (
    <figure className="m-0">
      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mb-4">
        {(["saas", "build"] as const).map((k) => (
          <span key={k} className="flex items-center gap-2 text-sm text-gray-300">
            <span
              className="inline-block w-3.5 h-[3px] rounded-sm"
              style={{ background: SERIES[k].color }}
              aria-hidden="true"
            />
            {SERIES[k].label}
          </span>
        ))}
        <span className="text-xs text-gray-500 ml-auto">누적 지출 · 세로축 단위 만원</span>
      </div>

      <div className="overflow-x-auto">
        <svg
          ref={svgRef}
          viewBox={`0 0 ${W} ${H}`}
          className="w-full min-w-[520px] h-auto"
          role="img"
          aria-label={`누적 비용 비교. ${formatMonths(totalMonths)} 시점 구독형 ${formatKrw(
            last.saas,
          )}, 자체 구축 ${formatKrw(last.build)}.`}
          onMouseMove={handleMove}
          onMouseLeave={() => setHover(null)}
        >
          {ticks.map((t) => (
            <g key={t}>
              <line
                x1={PAD.left}
                x2={W - PAD.right}
                y1={yOf(t)}
                y2={yOf(t)}
                stroke="rgba(255,255,255,0.08)"
                strokeWidth="1"
              />
              <text x={PAD.left - 10} y={yOf(t) + 4} textAnchor="end" fontSize="11" fill="#8b909a">
                {Math.round(t / 10000).toLocaleString("ko-KR")}
              </text>
            </g>
          ))}

          {yearMarks.map((m) => (
            <text key={m} x={xOf(m)} y={H - PAD.bottom + 20} textAnchor="middle" fontSize="11" fill="#8b909a">
              {m === 0 ? "도입" : `${m / 12}년`}
            </text>
          ))}

          {breakEvenMonth !== null && (
            <g>
              <line
                x1={xOf(breakEvenMonth)}
                x2={xOf(breakEvenMonth)}
                y1={PAD.top}
                y2={H - PAD.bottom}
                stroke="rgba(255,255,255,0.35)"
                strokeWidth="1"
                strokeDasharray="4 4"
              />
              <text
                x={xOf(breakEvenMonth) + 6}
                y={PAD.top + 12}
                fontSize="11"
                fill="#d6d8dc"
              >
                역전 {formatMonths(breakEvenMonth)}
              </text>
            </g>
          )}

          <path d={path("saas")} fill="none" stroke={SERIES.saas.color} strokeWidth="2" strokeLinecap="round" />
          <path d={path("build")} fill="none" stroke={SERIES.build.color} strokeWidth="2" strokeLinecap="round" />

          <g>
            <text x={W - PAD.right + 8} y={yOf(last.saas) + 4} fontSize="11.5" fill="#c9cdd4">
              구독형
            </text>
            <text x={W - PAD.right + 8} y={yOf(last.build) + 4} fontSize="11.5" fill="#c9cdd4">
              구축형
            </text>
          </g>

          {hoverPoint && (
            <g>
              <line
                x1={xOf(hoverPoint.month)}
                x2={xOf(hoverPoint.month)}
                y1={PAD.top}
                y2={H - PAD.bottom}
                stroke="rgba(255,255,255,0.25)"
                strokeWidth="1"
              />
              <circle cx={xOf(hoverPoint.month)} cy={yOf(hoverPoint.saas)} r="4.5" fill={SERIES.saas.color} stroke="#000" strokeWidth="2" />
              <circle cx={xOf(hoverPoint.month)} cy={yOf(hoverPoint.build)} r="4.5" fill={SERIES.build.color} stroke="#000" strokeWidth="2" />
            </g>
          )}
        </svg>
      </div>

      <figcaption className="mt-3 min-h-[48px]">
        {hoverPoint ? (
          <p className="text-sm text-gray-300">
            <span className="text-gray-500">{formatMonths(hoverPoint.month)} 시점 · </span>
            구독형 <b className="text-white">{formatKrw(hoverPoint.saas)}</b>
            <span className="text-gray-600"> / </span>
            자체 구축 <b className="text-white">{formatKrw(hoverPoint.build)}</b>
          </p>
        ) : (
          <p className="text-sm text-gray-500">그래프 위에 마우스를 올리면 해당 시점의 누적 금액이 표시됩니다.</p>
        )}
      </figcaption>
    </figure>
  )
}
