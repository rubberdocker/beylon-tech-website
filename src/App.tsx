import * as React from "react"
import { Toaster } from "@/components/ui/toast"
import { BrandMark, BrandWordmark } from "@/components/BrandMark"
import { ConsentBanner } from "@/components/ConsentBanner"
import { ContactSection } from "@/components/ContactSection"
import { Footer } from "@/components/Footer"
import { HeroSection } from "@/components/HeroSection"
import { InquiryDialog } from "@/components/InquiryDialog"
import { Navbar } from "@/components/Navbar"
import { ArchitectureSection } from "@/components/ArchitectureSection"
import { ModularSection } from "@/components/ModularSection"
import { PilotSection } from "@/components/PilotSection"
import { PrinciplesSection } from "@/components/PrinciplesSection"
import { PrivacyNoticeDialog } from "@/components/PrivacyNoticeDialog"
import { ProductsSection } from "@/components/ProductsSection"
import {
  HERO_COPY,
  type RequestType,
  type SystemKey,
} from "@/data/site-config"
import {
  clearAnalyticsCookies,
  hasGlobalPrivacyControl,
  loadConfiguredAnalytics,
  readConsent,
  saveConsent,
} from "@/lib/consent"
import {
  installCopyProtection,
  isAutomatedAgent,
} from "@/lib/guardrails"

export function App() {
  const [automated] = React.useState(() => isAutomatedAgent())

  const [inquiryOpen, setInquiryOpen] = React.useState(false)
  const [inquirySession, setInquirySession] = React.useState(0)
  const [inquiryType, setInquiryType] = React.useState<RequestType>("datasheet")
  const [inquirySystem, setInquirySystem] = React.useState<SystemKey>("node")

  const [privacyOpen, setPrivacyOpen] = React.useState(false)
  const [bannerOpen, setBannerOpen] = React.useState(() => {
    if (isAutomatedAgent()) return false
    if (readConsent()) return false
    return !hasGlobalPrivacyControl()
  })
  const [bannerFocus, setBannerFocus] = React.useState(false)

  React.useEffect(() => {
    if (automated) return
    return installCopyProtection()
  }, [automated])

  React.useEffect(() => {
    if (automated) return
    const existing = readConsent()
    if (existing?.analytics) {
      loadConfiguredAnalytics()
    }
  }, [automated])

  const openInquiry = React.useCallback(
    (type: RequestType, system: SystemKey = "node") => {
      setInquiryType(type)
      setInquirySystem(system)
      setInquirySession((s) => s + 1)
      setInquiryOpen(true)
    },
    []
  )

  const handleAcceptConsent = React.useCallback(() => {
    saveConsent(true)
    setBannerOpen(false)
    loadConfiguredAnalytics()
  }, [])

  const handleRejectConsent = React.useCallback(() => {
    const before = readConsent()
    saveConsent(false)
    setBannerOpen(false)
    clearAnalyticsCookies()
    if (before && before.analytics) {
      window.location.reload()
    }
  }, [])

  if (automated) {
    return (
      <div className="shell">
        <BrandMark width={84} />
        <BrandWordmark />
        <p>{HERO_COPY.tagline}</p>
      </div>
    )
  }

  return (
    <Toaster>
      <Navbar onOpenInquiry={(type) => openInquiry(type)} />
      <main id="main-mount">
        <HeroSection onOpenInquiry={(type) => openInquiry(type)} />
        <ProductsSection
          onOpenInquiry={(type, system) => openInquiry(type, system)}
        />
        <ModularSection />
        <ArchitectureSection />
        <PilotSection />
        <PrinciplesSection />
        <ContactSection onOpenInquiry={(type) => openInquiry(type)} />
      </main>
      <Footer
        onOpenInquiry={(type) => openInquiry(type)}
        onOpenPrivacyNotice={() => setPrivacyOpen(true)}
        onOpenPrivacySettings={() => {
          setBannerFocus(true)
          setBannerOpen(true)
        }}
      />
      <InquiryDialog
        open={inquiryOpen}
        onOpenChange={setInquiryOpen}
        initialType={inquiryType}
        initialSystem={inquirySystem}
        session={inquirySession}
      />
      <PrivacyNoticeDialog open={privacyOpen} onOpenChange={setPrivacyOpen} />
      <ConsentBanner
        open={bannerOpen}
        focusPrimary={bannerFocus}
        onAccept={handleAcceptConsent}
        onReject={handleRejectConsent}
        onOpenPrivacyNotice={() => setPrivacyOpen(true)}
      />
    </Toaster>
  )
}

export default App
