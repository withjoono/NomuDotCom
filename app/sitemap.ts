import type { MetadataRoute } from "next"
import { ROUTES, SITE_URL } from "@/lib/site"
import { getAllPosts } from "@/lib/blog"

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date()

  const pages = ROUTES.map((route) => ({
    url: `${SITE_URL}${route.path}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }))

  const posts = getAllPosts().map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    lastModified: new Date(post.updatedAt || post.publishedAt || lastModified),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }))

  return [...pages, ...posts]
}
