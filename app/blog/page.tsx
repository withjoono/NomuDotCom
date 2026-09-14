import type { Metadata } from "next"
import Link from "next/link"
import Navigation from "@/components/navigation"
import { CATEGORIES, formatDate, getAllPosts, type CategoryKey } from "@/lib/blog"

export const metadata: Metadata = {
  title: "인사이트",
  description:
    "노무 시스템 도입을 검토하는 인사담당자를 위한 글. 법 개정 대응, 시스템 도입 판단, 기술 노트를 다룹니다.",
  alternates: { canonical: "/blog" },
}

const CATEGORY_STYLE: Record<CategoryKey, string> = {
  law: "bg-amber-500/15 text-amber-300",
  system: "bg-blue-500/15 text-blue-300",
  tech: "bg-purple-500/15 text-purple-300",
}

export default function BlogIndexPage() {
  const posts = getAllPosts()

  return (
    <div className="min-h-screen bg-[#000000] text-white">
      <Navigation />

      <section className="relative overflow-hidden pt-32 pb-12">
        <div className="absolute inset-0 z-0 overflow-hidden">
          <div
            className="absolute -top-[15%] left-[10%] w-[35%] h-[35%]"
            style={{
              background:
                "radial-gradient(circle at center, rgba(59, 130, 246, 0.4) 0%, rgba(124, 58, 237, 0.25) 50%, rgba(0, 0, 0, 0) 80%)",
              filter: "blur(40px)",
            }}
          />
        </div>
        <div className="container mx-auto px-4 z-10 relative">
          <p className="text-blue-400 mb-4 text-sm tracking-widest">INSIGHTS</p>
          <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-purple-500 text-transparent bg-clip-text">
            인사이트
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl leading-relaxed">
            노무 시스템을 도입할지 고민하는 인사담당자와 대표를 위해 씁니다. 법이 바뀌면 이전 글도 함께 고칩니다.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 pb-20">
        {posts.length === 0 ? (
          <div className="bg-white/5 border border-white/10 rounded-xl p-10 text-center max-w-2xl mx-auto">
            <p className="text-gray-300 mb-2">아직 발행된 글이 없습니다.</p>
            <p className="text-gray-500 text-sm">
              글은 <span className="text-gray-400">content/blog/</span> 폴더에 마크다운 파일로 추가하면 자동으로 여기에
              올라옵니다.
            </p>
          </div>
        ) : (
          <div className="flex flex-col gap-4 max-w-4xl">
            {posts.map((p) => (
              <Link
                key={p.slug}
                href={`/blog/${p.slug}`}
                className="group bg-white/5 backdrop-blur-md rounded-xl p-6 md:p-7 border border-white/10 hover:border-blue-500/50 transition-all duration-300"
              >
                <div className="flex flex-wrap items-center gap-3 mb-3">
                  <span className={`text-xs px-3 py-1 rounded-full ${CATEGORY_STYLE[p.category]}`}>
                    {CATEGORIES[p.category]}
                  </span>
                  <span className="text-xs text-gray-500 tabular-nums">{formatDate(p.publishedAt)}</span>
                  {p.updatedAt && (
                    <span className="text-xs text-gray-500 tabular-nums">
                      · {formatDate(p.updatedAt)} 갱신
                    </span>
                  )}
                </div>
                <h2 className="text-xl md:text-2xl font-semibold mb-2 group-hover:text-blue-400 transition-colors">
                  {p.title}
                </h2>
                <p className="text-gray-400 leading-relaxed">{p.description}</p>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
