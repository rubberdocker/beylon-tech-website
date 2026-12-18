import { SITE_CONFIG } from "@/data/site-config"

export interface ConsentRecord {
  v: number
  analytics: boolean
  at: string
}

const STORAGE_KEY = "beylon.consent"
const CONSENT_VERSION = 1

export function hasGlobalPrivacyControl(): boolean {
  try {
    return (
      (navigator as Navigator & { globalPrivacyControl?: boolean })
        .globalPrivacyControl === true
    )
  } catch {
    return false
  }
}

export function readConsent(): ConsentRecord | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as Partial<ConsentRecord>
    if (
      parsed.v === CONSENT_VERSION &&
      typeof parsed.analytics === "boolean" &&
      typeof parsed.at === "string"
    ) {
      return parsed as ConsentRecord
    }
    return null
  } catch {
    return null
  }
}

export function saveConsent(analytics: boolean): ConsentRecord {
  const record: ConsentRecord = {
    v: CONSENT_VERSION,
    analytics,
    at: new Date().toISOString(),
  }
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(record))
  } catch {
    // Private browsing: decision holds for current session
  }
  return record
}

function loadUmami() {
  const u = SITE_CONFIG.analytics.umami
  if (!u.id || document.getElementById("beylon-umami")) return
  const script = document.createElement("script")
  script.id = "beylon-umami"
  script.defer = true
  script.src = u.src
  script.dataset.websiteId = u.id
  if (u.domains) script.dataset.domains = u.domains
  document.head.appendChild(script)
}

function loadLeadfeeder() {
  const lf = SITE_CONFIG.analytics.leadfeeder
  const win = window as Window & { ldfdr?: ((...args: unknown[]) => void) & { _q?: unknown[] } }
  if (!lf.id || win.ldfdr) return
  const hosts: readonly string[] = lf.hosts
  if (hosts.length && !hosts.includes(location.hostname)) return
  win.ldfdr = function (...args: unknown[]) {
    ;(win.ldfdr!._q = win.ldfdr!._q || []).push(args)
  }
  const script = document.createElement("script")
  script.async = true
  script.src = `https://sc.lfeeder.com/lftracker_v1_${encodeURIComponent(lf.id)}.js`
  document.head.appendChild(script)
}

export function loadConfiguredAnalytics() {
  loadUmami()
  loadLeadfeeder()
}

export function clearAnalyticsCookies() {
  const host = location.hostname
  const parts = host.split(".")
  const domains = [
    "",
    host,
    `.${host}`,
    parts.length > 1 ? `.${parts.slice(-2).join(".")}` : "",
  ]
  document.cookie
    .split(";")
    .map((c) => c.split("=")[0].trim())
    .filter((name) => name.startsWith("_lfa"))
    .forEach((name) => {
      domains.forEach((d) => {
        document.cookie = `${name}=; Max-Age=0; path=/${d ? `; domain=${d}` : ""}; SameSite=Lax`
      })
    })
}

export function formatConsentDate(iso: string): string {
  try {
    return new Intl.DateTimeFormat("en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(new Date(iso))
  } catch {
    return ""
  }
}
