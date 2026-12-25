import { SITE_CONFIG } from '@/lib/site-config'
import { parseArchivePage } from '@/components/seo/crawl-links'
import { EditableTaskArchiveRoute, taskMetadata } from '@/editable/pages/TaskArchivePage'

export const revalidate = 3

export async function generateMetadata({ searchParams }: { searchParams?: Promise<{ page?: string }> }) {
  const page = parseArchivePage((await searchParams)?.page)
  const meta = await taskMetadata('article', '/article')
  if (page <= 1) return meta
  const canonical = `${SITE_CONFIG.baseUrl.replace(/\/$/, '')}/article?page=${page}`
  return {
    ...meta,
    title: `Articles - Page ${page}`,
    alternates: { ...(meta.alternates || {}), canonical, languages: { 'en-IN': canonical } },
    openGraph: { ...(meta.openGraph || {}), url: canonical },
  }
}

export async function ArticlePageTaskPage({
  searchParams,
  basePath = '/article',
}: {
  searchParams?: Promise<{ category?: string; page?: string }>
  basePath?: string
}) {
  return <EditableTaskArchiveRoute task="article" searchParams={searchParams} basePath={basePath} />
}

export default ArticlePageTaskPage

export const ArticleTaskPage = ArticlePageTaskPage
