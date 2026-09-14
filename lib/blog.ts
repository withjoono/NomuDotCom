import fs from "node:fs"
import path from "node:path"
import matter from "gray-matter"
import { remark } from "remark"
import remarkGfm from "remark-gfm"
import remarkHtml from "remark-html"

const POSTS_DIR = path.join(process.cwd(), "content", "blog")

export const CATEGORIES = {
  law: "법 개정",
  system: "시스템 도입",
  tech: "기술 노트",
} as const

export type CategoryKey = keyof typeof CATEGORIES

export type PostMeta = {
  slug: string
  title: string
  description: string
  category: CategoryKey
  publishedAt: string
  updatedAt?: string
  /** 법령·요율처럼 시점이 중요한 글에 표시하는 기준 시점 */
  asOf?: string
  keywords?: string[]
}

export type Post = PostMeta & { html: string }

function readFiles(): string[] {
  if (!fs.existsSync(POSTS_DIR)) return []
  return fs.readdirSync(POSTS_DIR).filter((f) => f.endsWith(".md"))
}

function toMeta(file: string): PostMeta {
  const raw = fs.readFileSync(path.join(POSTS_DIR, file), "utf8")
  const { data } = matter(raw)
  const category = (data.category as CategoryKey) in CATEGORIES ? (data.category as CategoryKey) : "system"
  return {
    slug: file.replace(/\.md$/, ""),
    title: String(data.title ?? "제목 없음"),
    description: String(data.description ?? ""),
    category,
    publishedAt: String(data.publishedAt ?? ""),
    updatedAt: data.updatedAt ? String(data.updatedAt) : undefined,
    asOf: data.asOf ? String(data.asOf) : undefined,
    keywords: Array.isArray(data.keywords) ? data.keywords.map(String) : undefined,
  }
}

export function getAllPosts(): PostMeta[] {
  return readFiles()
    .map(toMeta)
    .sort((a, b) => (a.publishedAt < b.publishedAt ? 1 : -1))
}

export function getPostSlugs(): string[] {
  return readFiles().map((f) => f.replace(/\.md$/, ""))
}

export async function getPost(slug: string): Promise<Post | null> {
  const file = path.join(POSTS_DIR, `${slug}.md`)
  if (!fs.existsSync(file)) return null

  const raw = fs.readFileSync(file, "utf8")
  const { content } = matter(raw)
  const processed = await remark().use(remarkGfm).use(remarkHtml, { sanitize: false }).process(content)

  return { ...toMeta(`${slug}.md`), html: processed.toString() }
}

export function formatDate(value: string): string {
  if (!value) return ""
  const d = new Date(value)
  if (Number.isNaN(d.getTime())) return value
  return `${d.getFullYear()}. ${String(d.getMonth() + 1).padStart(2, "0")}. ${String(d.getDate()).padStart(2, "0")}`
}
