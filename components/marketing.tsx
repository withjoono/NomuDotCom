import type { ReactNode } from "react"
import Link from "next/link"
import Navigation from "@/components/navigation"
import { COMPANY } from "@/lib/site"
import { AGREEMENT_ITEMS, PRICE_NOTE, SERVICES } from "@/lib/services"

export function Action({ href, children, secondary = false }: { href: string; children: ReactNode; secondary?: boolean }) {
  return <Link href={href} className={`inline-flex min-h-12 items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400 ${secondary ? "border border-white/25 text-white hover:bg-white/10" : "bg-blue-600 text-white hover:bg-blue-500"}`}>{children}<span aria-hidden="true" className="ml-3">↗</span></Link>
}

export function MarketingShell({ children }: { children: ReactNode }) {
  return <div className="min-h-screen bg-[#080b12] text-white selection:bg-blue-500/40"><Navigation /><main id="main-content" className="break-keep">{children}</main><footer className="border-t border-white/10 px-5 py-12"><div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-2"><div><p className="text-xl font-semibold">{COMPANY.brand}</p><p className="mt-3 text-sm leading-7 text-slate-400">인사·노무 업무를 이해하는 소프트웨어 개발사<br />{COMPANY.legalName} · 대표 {COMPANY.ceo}<br />사업자등록번호 {COMPANY.bizNumber}<br />{COMPANY.address.locality} {COMPANY.address.street}</p></div><div className="md:text-right"><nav aria-label="하단 메뉴" className="flex flex-wrap gap-5 md:justify-end"><Link href="/software-services">개발 서비스</Link><Link href="/services-page">비용·계약 안내</Link><Link href="/contact">프로젝트 상담</Link></nav><p className="mt-6 text-sm text-slate-400"><a href={`tel:${COMPANY.phone}`}>{COMPANY.phone}</a><br /><a className="inline-block pt-2" href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a></p></div></div></footer></div>
}

export function Hero({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  return <header className="border-b border-white/10 bg-gradient-to-br from-blue-950/40 via-transparent to-transparent px-5 pb-14 pt-32 md:pb-20 md:pt-40"><div className="mx-auto max-w-6xl"><p className="mb-5 text-sm font-medium tracking-widest text-blue-300">{eyebrow}</p><h1 className="max-w-4xl text-3xl font-semibold leading-tight tracking-tight md:text-5xl md:leading-tight">{title}</h1><p className="mt-6 max-w-3xl text-base leading-8 text-slate-300 md:text-lg">{description}</p></div></header>
}

export function Section({ title, description, children, id }: { title: string; description?: string; children: ReactNode; id?: string }) {
  return <section id={id} className="mx-auto max-w-6xl scroll-mt-24 px-5 py-14 md:py-20"><h2 className="text-2xl font-semibold tracking-tight md:text-3xl">{title}</h2>{description && <p className="mt-4 max-w-3xl leading-8 text-slate-400">{description}</p>}<div className="mt-8">{children}</div></section>
}

export function Card({ title, children, label }: { title: string; children: ReactNode; label?: string }) {
  return <article className="rounded-2xl border border-white/10 bg-white/[0.035] p-6 md:p-7">{label && <p className="mb-4 text-xs font-medium tracking-wide text-blue-300">{label}</p>}<h3 className="text-xl font-semibold">{title}</h3><div className="mt-4 text-sm leading-7 text-slate-300">{children}</div></article>
}

export function ServiceCards({ ids, prices = false }: { ids?: readonly string[]; prices?: boolean }) {
  const services = ids ? SERVICES.filter(service => ids.includes(service.id)) : SERVICES
  return <><div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">{services.map(service => <Card key={service.id} title={service.title} label={`맞춤 개발 가능 · ${service.category}`}><p>{service.description}</p><p className="mt-4 text-xs text-slate-400">추천 대상 · {service.audience}</p><ul className="my-5 space-y-1 border-t border-white/10 pt-4">{service.scope.map(scope => <li key={scope}>· {scope}</li>)}</ul>{prices && <><p className="font-semibold text-blue-200">{service.price}</p><p className="mt-2 text-xs text-slate-400">견적 변수 · {service.variable}</p></>}<Link className="mt-5 inline-block text-blue-300 underline underline-offset-4" href={`/contact?service=${service.id}`}>이 범위로 상담하기 →</Link></Card>)}</div>{prices && <p className="mt-6 text-sm leading-7 text-slate-400">{PRICE_NOTE}</p>}</>
}

export function Agreement() {
  return <div className="grid gap-4 md:grid-cols-2">{AGREEMENT_ITEMS.map(item => <details key={item.title} className="rounded-xl border border-white/10 bg-white/[0.025] p-5"><summary className="cursor-pointer font-medium focus-visible:outline focus-visible:outline-blue-400">{item.title}</summary><p className="mt-4 text-sm leading-7 text-slate-300">{item.text}</p></details>)}</div>
}

export function ContactCTA() {
  return <section className="mx-auto max-w-6xl px-5 pb-16"><div className="rounded-3xl border border-blue-400/20 bg-blue-950/40 p-8 md:p-12"><p className="text-sm text-blue-300">프로젝트의 첫 단계</p><h2 className="mt-4 text-2xl font-semibold md:text-3xl">지금 반복하고 있는 업무부터 이야기해 주세요.</h2><p className="mb-7 mt-4 max-w-2xl leading-7 text-slate-300">기획서가 없어도 괜찮습니다. 현재 사용하는 도구와 바꾸고 싶은 업무를 알려주시면 상담에서 개발 범위와 다음 단계를 정리합니다.</p><div className="flex flex-wrap gap-3"><Action href="/contact">담당자와 상담하기</Action><Action href="/estimate" secondary>AI로 요구사항 정리</Action></div></div></section>
}
