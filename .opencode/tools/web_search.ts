import { tool } from "@opencode-ai/plugin"

const ENDPOINT = "https://html.duckduckgo.com/html/"
const USER_AGENT =
  "Mozilla/5.0 (compatible; OpenCodeWebSearch/1.0; +https://opencode.ai)"

function decodeHtml(value: string): string {
  const named: Record<string, string> = {
    amp: "&",
    apos: "'",
    gt: ">",
    lt: "<",
    nbsp: " ",
    quot: '"',
  }

  return value
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
    .replace(/&#x([0-9a-f]+);/gi, (_, code) =>
      String.fromCodePoint(Number.parseInt(code, 16)),
    )
    .replace(/&([a-z]+);/gi, (entity, name) => named[name] ?? entity)
}

function textContent(value: string): string {
  return decodeHtml(value.replace(/<[^>]+>/g, " "))
    .replace(/\s+/g, " ")
    .trim()
}

function resultUrl(value: string): string | null {
  const decoded = decodeHtml(value)
  const absolute = decoded.startsWith("//") ? `https:${decoded}` : decoded

  try {
    const url = new URL(absolute, ENDPOINT)
    const redirected = url.searchParams.get("uddg")
    const target = redirected ? new URL(redirected) : url
    return ["http:", "https:"].includes(target.protocol) ? target.href : null
  } catch {
    return null
  }
}

export function parseResults(
  html: string,
  limit: number,
): Array<{ title: string; url: string; snippet: string }> {
  const results: Array<{ title: string; url: string; snippet: string }> = []
  const pattern =
    /<a[^>]*class="result__a"[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>[\s\S]*?<a[^>]*class="result__snippet"[^>]*>([\s\S]*?)<\/a>/gi

  for (const match of html.matchAll(pattern)) {
    const url = resultUrl(match[1])
    if (!url) continue

    results.push({
      title: textContent(match[2]),
      url,
      snippet: textContent(match[3]),
    })

    if (results.length >= limit) break
  }

  return results
}

export default tool({
  description:
    "Search the live web through DuckDuckGo without an API key. Returns titles, source URLs, and snippets.",
  args: {
    query: tool.schema.string().min(1).describe("Focused web search query"),
    count: tool.schema
      .number()
      .int()
      .min(1)
      .max(10)
      .optional()
      .describe("Number of results to return, from 1 to 10. Defaults to 5."),
    region: tool.schema
      .string()
      .optional()
      .describe("DuckDuckGo region code such as jp-jp or wt-wt."),
    time: tool.schema
      .enum(["d", "w", "m", "y"])
      .optional()
      .describe("Optional age filter: day, week, month, or year."),
  },
  async execute(args) {
    const count = args.count ?? 5
    const body = new URLSearchParams({
      q: args.query,
      kl: args.region ?? "wt-wt",
    })
    if (args.time) body.set("df", args.time)

    let response: Response
    try {
      response = await fetch(ENDPOINT, {
        method: "POST",
        headers: {
          Accept: "text/html,application/xhtml+xml",
          "Content-Type": "application/x-www-form-urlencoded",
          "User-Agent": USER_AGENT,
        },
        body,
        signal: AbortSignal.timeout(15_000),
      })
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error)
      throw new Error(`DuckDuckGo search request failed: ${message}`)
    }

    if (!response.ok) {
      throw new Error(
        `DuckDuckGo search returned HTTP ${response.status}. Try again later.`,
      )
    }

    const html = await response.text()
    const results = parseResults(html, count)
    if (results.length === 0) {
      const blocked = /captcha|anomaly|bots?|challenge/i.test(html)
      throw new Error(
        blocked
          ? "DuckDuckGo blocked the automated request. Wait before trying again."
          : "DuckDuckGo returned no parseable results. Its HTML may have changed.",
      )
    }

    return [
      `Search results for: ${args.query}`,
      "",
      ...results.flatMap((result) => [
        `- ${result.title}`,
        `  URL: ${result.url}`,
        `  Snippet: ${result.snippet}`,
      ]),
    ].join("\n")
  },
})
