const BOT_UA =
  /bot\b|crawl|spider|slurp|scrape|headlesschrome|phantomjs|puppeteer|playwright|selenium|GPTBot|ChatGPT-User|OAI-SearchBot|ClaudeBot|Claude-Web|Claude-User|Claude-SearchBot|anthropic-ai|CCBot|PerplexityBot|Perplexity-User|Bytespider|Amazonbot|Applebot|Google-Extended|GoogleOther|Googlebot|bingbot|meta-externalagent|meta-externalfetcher|FacebookBot|cohere-ai|Diffbot|YouBot|AI2Bot|Timpibot|ImagesiftBot|Omgilibot|PetalBot|DuckAssistBot|MistralAI-User|img2dataset|python-requests|python-urllib|aiohttp|httpx|curl\/|wget\/|node-fetch|axios\//i

export function isAutomatedAgent(): boolean {
  try {
    if (navigator.webdriver === true) return true
  } catch {
    // ignore
  }
  return BOT_UA.test(navigator.userAgent || "")
}

export function installCopyProtection(): () => void {
  const isCopyableTarget = (target: EventTarget | null) => {
    if (!(target instanceof Node)) return false
    const el = target instanceof Element ? target : target.parentElement
    return Boolean(
      el?.closest("input, textarea, select, [data-copyable]")
    )
  }

  const onContextMenu = (e: MouseEvent) => {
    if (!isCopyableTarget(e.target)) e.preventDefault()
  }
  const onSelectStart = (e: Event) => {
    if (!isCopyableTarget(e.target)) e.preventDefault()
  }
  const onDragStart = (e: DragEvent) => {
    e.preventDefault()
  }
  const onCopyCut = (e: ClipboardEvent) => {
    if (!isCopyableTarget(e.target)) e.preventDefault()
  }
  const onKeyDown = (e: KeyboardEvent) => {
    const key = (e.key || "").toLowerCase()
    const mod = e.metaKey || e.ctrlKey
    if (key === "printscreen") e.preventDefault()
    if (e.metaKey && e.shiftKey && ["3", "4", "5"].includes(e.key)) {
      e.preventDefault()
    }
    if (mod && ["s", "u", "p"].includes(key)) e.preventDefault()
    if (mod && key === "a" && !isCopyableTarget(e.target)) {
      e.preventDefault()
    }
  }
  const onKeyUp = (e: KeyboardEvent) => {
    if (e.key === "PrintScreen" && navigator.clipboard) {
      navigator.clipboard.writeText("").catch(() => {})
    }
  }

  document.addEventListener("contextmenu", onContextMenu)
  document.addEventListener("selectstart", onSelectStart)
  document.addEventListener("dragstart", onDragStart)
  document.addEventListener("copy", onCopyCut)
  document.addEventListener("cut", onCopyCut)
  document.addEventListener("keydown", onKeyDown)
  document.addEventListener("keyup", onKeyUp)

  return () => {
    document.removeEventListener("contextmenu", onContextMenu)
    document.removeEventListener("selectstart", onSelectStart)
    document.removeEventListener("dragstart", onDragStart)
    document.removeEventListener("copy", onCopyCut)
    document.removeEventListener("cut", onCopyCut)
    document.removeEventListener("keydown", onKeyDown)
    document.removeEventListener("keyup", onKeyUp)
  }
}
