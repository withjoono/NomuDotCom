"use client"
import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react"
export const NAV_ITEMS = [
 {label:"솔루션",children:[{label:"근태 인증 기술",href:"/attendance-tech"},{label:"노동법 컴플라이언스",href:"/compliance"},{label:"ERP·레거시 연동",href:"/integrations"},{label:"개발 가능 영역",href:"/case-studies"}]},
 {label:"서비스",children:[{label:"노무 AI",href:"/ai-services"},{label:"소프트웨어 개발",href:"/software-services"},{label:"가격 안내",href:"/pricing"},{label:"TCO 계산기",href:"/pricing/tco"},{label:"정부 지원사업",href:"/policy-fund"}]},
 {label:"회사 소개",children:[{label:"작업 방식",href:"/how-we-work-page"},{label:"우리의 강점",href:"/our-advantages"},{label:"AI 기술 스택",href:"/tech-stack"},{label:"소프트웨어 기술 스택",href:"/software-tech-stack"}]},
]
export default function Navigation(){
 const [mobile,setMobile]=useState(false)
 const [group,setGroup]=useState<string|null>(null)
 const pathname=usePathname()
 const header=useRef<HTMLElement>(null)
 const toggle=useRef<HTMLButtonElement>(null)
 useEffect(()=>{setMobile(false);setGroup(null)},[pathname])
 useEffect(()=>{const outside=(e:PointerEvent)=>{if(!header.current?.contains(e.target as Node)){setGroup(null);setMobile(false)}};document.addEventListener("pointerdown",outside);return()=>document.removeEventListener("pointerdown",outside)},[])
 return <header ref={header} className="studio-nav" onKeyDown={e=>{if(e.key==="Escape"){setGroup(null);setMobile(false);const trigger=header.current?.querySelector<HTMLButtonElement>('[aria-expanded="true"]');(trigger||toggle.current)?.focus()}}}>
  <div className="studio-wrap studio-nav-inner"><Link href="/" className="studio-logo" aria-label="노무닷컴 홈"><img src="/nomu-logo.svg" width={32} height={32} alt=""/><span>노무닷컴<small>WORK, CLEARLY.</small></span></Link>
   <button ref={toggle} className="studio-menu-toggle" aria-label={mobile?"메뉴 닫기":"메뉴 열기"} aria-expanded={mobile} aria-controls="studio-navigation" onClick={()=>setMobile(!mobile)}>{mobile?<X/>:<Menu/>}</button>
   <nav id="studio-navigation" aria-label="주 메뉴" className={`studio-nav-links ${mobile?"is-open":""}`}>
    {NAV_ITEMS.map((item,i)=><div className="studio-nav-group" key={item.label} onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget as Node))setGroup(current=>current===item.label?null:current)}}><button aria-expanded={group===item.label} aria-controls={`studio-subnav-${i}`} onClick={()=>setGroup(group===item.label?null:item.label)} className={item.children.some(c=>pathname===c.href)?"is-active":""}>{item.label}<ChevronDown size={13}/></button><div id={`studio-subnav-${i}`} className="studio-subnav" hidden={group!==item.label}>{item.children.map(c=><Link key={c.href} href={c.href} aria-current={pathname===c.href?"page":undefined} onClick={()=>{setMobile(false);setGroup(null)}}>{c.label}<ArrowUpRight size={13}/></Link>)}</div></div>)}
    <Link href="/blog" aria-current={pathname.startsWith('/blog')?"page":undefined} onClick={()=>setMobile(false)}>인사이트</Link>
    <Link href="/contact" className="studio-nav-cta" onClick={()=>setMobile(false)}>프로젝트 상담 <ArrowUpRight size={15}/></Link>
   </nav>
  </div>
 </header>
}
