import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import Navigation from "@/components/navigation"
import { CATEGORIES, formatDate, getPost, getPostSlugs, type CategoryKey } from "@/lib/blog"
import { COMPANY, SITE_URL } from "@/lib/site"

const CATEGORY_STYLE: Record<CategoryKey, string> = {
  law: "bg-amber-500/15 text-amber-300",
  system: "bg-blue-500/15 text-blue-300",
  tech: "bg-purple-500/15 text-purple-300",
}

export function generateStaticParams() {
  return getPostSlugs().map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const post = await getPost(params.slug)
  if (!post) return { title: "글을 찾을 수 없습니다" }

  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `/blog/${post.slug}` },
    keywords: post.keywords,
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      publishedTime: post.publishedAt || undefined,
      modifiedTime: post.updatedAt || undefined,
    },
  }
}

export default async function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = await getPost(params.slug)
  if (!post) notFound()

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    datePublished: post.publishedAt || undefined,
    dateModified: post.updatedAt || post.publishedAt || undefined,
    author: { "@type": "Organization", name: COMPANY.brand },
    publisher: {
      "@type": "Organization",
      name: COMPANY.legalName,
      logo: { "@type": "ImageObject", url: `${SITE_URL}/nomu-logo.svg` },
    },
    mainEntityOfPage: { "@type": "WebPage", "@id": `${SITE_URL}/blog/${post.slug}` },
  }

  return (
    <div className="min-h-screen bg-[#000000] text-white">
      <Navigation />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <article className="container mx-auto px-4 pt-32 pb-20">
        <div className="max-w-3xl mx-auto">
          <Link href="/blog" className="text-sm text-gray-500 hover:text-blue-400 transition-colors">
            ← 인사이트 목록
          </Link>

          <header className="mt-6 mb-10 pb-8 border-b border-white/10">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className={`text-xs px-3 py-1 rounded-full ${CATEGORY_STYLE[post.category]}`}>
                {CATEGORIES[post.category]}
              </span>
              <span className="text-xs text-gray-500 tabular-nums">{formatDate(post.publishedAt)} 발행</span>
              {post.updatedAt && (
                <span className="text-xs text-gray-500 tabular-nums">{formatDate(post.updatedAt)} 갱신</span>
              )}
            </div>
            <h1 className="text-3xl md:text-4xl font-bold leading-snug mb-4">{post.title}</h1>
            <p className="text-lg text-gray-400 leading-relaxed">{post.description}</p>
            {post.asOf && (
              <p className="mt-6 text-sm text-amber-300/90 bg-amber-500/5 border border-amber-500/25 rounded-lg px-4 py-3">
                이 글의 법령·요율 내용은 <b>{post.asOf}</b> 기준입니다. 이후 개정될 수 있으니 실제 적용 시점의 법령을
                확인하세요.
              </p>
            )}
          </header>

          <div className="blog-prose" dangerouslySetInnerHTML={{ __html: post.html }} />

          <div className="mt-14 pt-8 border-t border-white/10">
            <p className="text-sm text-gray-500 leading-relaxed mb-6">
              이 글은 시스템 설계 관점에서 정리한 내용이며 법률 자문이 아닙니다. 개별 사안은 공인노무사나 변호사의
              검토가 필요합니다.
            </p>
            <div className="bg-white/5 border border-white/10 rounded-xl p-6">
              <h2 className="text-xl font-semibold mb-2">비슷한 고민을 하고 계신가요</h2>
              <p className="text-gray-400 mb-5 leading-relaxed">
                기획 문서 없이 지금 겪는 노무 업무 문제만 말씀해 주시면 범위와 예상 비용을 정리해 드립니다.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link
                  href="/estimate"
                  className="inline-block bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white rounded-full px-6 py-3 transition-all duration-300 text-center"
                >
                  AI 견적 상담
                </Link>
                <Link
                  href="/case-studies"
                  className="inline-block border border-white/20 hover:border-white/50 text-white rounded-full px-6 py-3 transition-all duration-300 text-center"
                >
                  구축 사례 보기
                </Link>
              </div>
            </div>
          </div>
        </div>
      </article>
    </div>
  )
}
