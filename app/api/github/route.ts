import { links } from '@/lib/content'

export const revalidate = 3600

type GhRepo = {
  name: string
  description: string | null
  html_url: string
  language: string | null
  fork: boolean
  pushed_at: string
}

export async function GET() {
  const headers = { Accept: 'application/vnd.github+json', 'User-Agent': 'orange-archive-portfolio' }
  try {
    const res = await fetch(`https://api.github.com/users/${links.githubUser}/repos?sort=pushed&per_page=6&type=owner`, {
      headers,
      next: { revalidate: 3600 },
    })
    if (!res.ok) return Response.json({ ok: false, repos: [] }, { status: 200 })
    const data = (await res.json()) as GhRepo[]
    const repos = data
      .filter((r) => !r.fork)
      .map((r) => ({ name: r.name, description: r.description, url: r.html_url, language: r.language, pushedAt: r.pushed_at }))
    return Response.json({ ok: true, repos })
  } catch {
    return Response.json({ ok: false, repos: [] }, { status: 200 })
  }
}
