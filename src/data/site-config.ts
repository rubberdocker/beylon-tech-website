export type RequestType = "datasheet" | "pilot" | "consult"
export type SystemKey = "node" | "other"
export type ApplicationKey =
  | "smart-city"
  | "industrial-perimeter"
  | "campus-research"
  | "indoor-microclimate"

export interface NodeSpec {
  name: string
  kind: string
  state: string
  body: string
  points: string[]
}

export interface PipelineStage {
  step: string
  title: string
  body: string
}

export interface PrincipleItem {
  title: string
  body: string
}

export const SITE_CONFIG = {
  brand: {
    name: "Beylon Technologies",
    wordmark: "BEYLON",
    domain: "beylontech.com",
    location: "Bengaluru, India",
  },
  // Web3Forms access key (https://web3forms.com). Until configured, the inquiry modal runs in preview mode.
  web3formsKey: "YOUR_WEB3FORMS_ACCESS_KEY",
  show: {
    daq: true,
  },
  analytics: {
    umami: {
      id: "",
      src: "https://cloud.umami.is/script.js",
      domains: "beylontech.com,www.beylontech.com",
    },
    leadfeeder: {
      id: "",
      hosts: ["beylontech.com", "www.beylontech.com"],
    },
  },
  contact: {
    sales: "sales@beylontech.com",
    support: "support@beylontech.com",
  },
  legal: {
    name: "Beylon Technologies (OPC) Private Limited",
    address: "Bengaluru, India",
    email: "privacy@beylontech.com",
    retention: "up to 24 months after our last contact with you",
    updated: "18 December 2026",
  },
} as const

export const NAV_ITEMS = [
  { label: "Platform", href: "#hardware" },
  { label: "Modular", href: "#modular" },
  { label: "How it works", href: "#architecture" },
  { label: "Pilot", href: "#pilot" },
  { label: "About", href: "#principles" },
] as const

export const HERO_COPY = {
  eyebrow: "Pilot program · January 2027",
  headingLead: "Environmental intelligence,",
  headingAccent: "measured at the edge.",
  tagline:
    "Beylon builds compact, connected monitoring nodes that measure air quality on the device, verify every reading, and deliver tamper-proof data to your phone and to the cloud.",
}

export const FACTS = [
  { k: "Measures", v: "Air quality & climate" },
  { k: "Operating range", v: "+20 °C to +50 °C" },
  { k: "Connectivity", v: "Bluetooth & cellular" },
  { k: "Data integrity", v: "Tamper-proof" },
] as const

export const SPEC_ROWS = [
  { k: "Measures", v: "Particulates, air quality index, temperature, humidity" },
  { k: "Operating temperature", v: "+20 °C to +50 °C" },
  { k: "Local link", v: "Bluetooth, with Android app" },
  { k: "Cloud link", v: "Cellular" },
  { k: "Data integrity", v: "Secure boot, safe local copy" },
  { k: "Casing", v: "Common across all versions" },
] as const

export const NODE: NodeSpec = {
  name: "Beylon Edge Node",
  kind: "Environmental monitoring node",
  state: "Pilot unit · In development",
  body: "A single compact unit that measures, verifies and reports environmental data. It pairs with a phone for setup and live readings, and reports to the cloud over cellular.",
  points: [
    "Air quality and climate readings from one compact unit",
    "Setup and live view through the Android app",
    "Tamper-proof data with a safe local copy, delivered over cellular",
  ],
}

export const CAPABILITIES = [
  {
    label: "Local first",
    detail: "Pair and read live values over Bluetooth, with no network needed.",
  },
  {
    label: "Tamper-proof data",
    detail: "Secure boot protects the firmware, and a safe copy of every reading is always kept on the node.",
  },
  {
    label: "Cellular reporting",
    detail: "Readings reach the cloud wherever there is mobile coverage.",
  },
] as const

export const MODULES = [
  {
    version: "V1",
    name: "Core air quality module",
    detail: "Particulates, air quality index, temperature and humidity.",
    status: "Pilot",
    active: true,
  },
  {
    version: "V2",
    name: "Formaldehyde module",
    detail: "Formaldehyde (HCHO) sensing in the same casing.",
    status: "Planned",
    active: false,
  },
  {
    version: "V2+",
    name: "Additional sensing modules",
    detail: "Further gases and parameters as the platform grows.",
    status: "Planned",
    active: false,
  },
] as const

export const MODULAR_COPY = {
  heading: "One casing. Every version.",
  body: "The casing introduced with the pilot unit is reused for every later version. New sensing capability arrives as a module that fits the same enclosure, so field installations, mounting and servicing stay familiar.",
  points: [
    "Formaldehyde sensing and other modules are planned for V2",
    "No change to the casing or mounting between versions",
    "Choose the sensing you need, keep the platform you know",
  ],
}

export const PIPELINE_STAGES: PipelineStage[] = [
  {
    step: "01",
    title: "Measure",
    body: "The node samples air quality and climate conditions continuously, right where it is installed.",
  },
  {
    step: "02",
    title: "Verify",
    body: "Each reading is checked on the device before it is used, and a safe copy is kept locally. Corrupted or tampered data is rejected.",
  },
  {
    step: "03",
    title: "Deliver",
    body: "Verified readings reach your phone over Bluetooth and the cloud over cellular.",
  },
]

export const PILOT_PHASES = [
  {
    label: "Phase 1",
    title: "Field pilot",
    when: "January 2027",
    status: "In progress",
    points: [
      "Complete node: sensing, processing and cellular reporting",
      "Android app for pairing, live readings and diagnostics",
      "Secure cloud ingest of tamper-proof data",
    ],
  },
  {
    label: "Phase 2",
    title: "More sensing, smarter insight",
    when: "Planned",
    status: "Planned",
    points: [
      "Formaldehyde and other sensing modules in the same casing",
      "Combine node measurements with open satellite and weather data",
      "Forecast air quality and flag local anomalies",
    ],
  },
] as const

export const PRINCIPLES: PrincipleItem[] = [
  {
    title: "Validate at the source",
    body: "Bad data is cheapest to catch where it is produced. The node verifies every reading before anything leaves the device.",
  },
  {
    title: "Work without a network",
    body: "A node should be useful on day one, in a place with poor coverage. Bluetooth setup and live readings need no internet.",
  },
  {
    title: "Keep data inspectable",
    body: "Telemetry is structured so researchers, partners and agencies can audit what a number means and where it came from.",
  },
  {
    title: "Built in Bengaluru",
    body: "Designed and tested for Indian conditions: dust, heat, monsoon humidity and patchy connectivity.",
  },
]

export const CONTACT_COPY = {
  heading: "Join the pilot, or talk to an engineer.",
  body: "Tell us where you want to measure and what you need to know. We read every request and reply personally.",
}

export const PRELIMINARY_NOTICE =
  "Specifications describe the pilot hardware and may change before release."

export const INQUIRY_OPTIONS = {
  types: [
    { v: "datasheet" as const, title: "Datasheet" },
    { v: "pilot" as const, title: "Pilot participation" },
    { v: "consult" as const, title: "Technical discussion" },
  ],
  systems: [
    { v: "node" as const, title: "Beylon Edge Node" },
    { v: "other" as const, title: "Other" },
  ],
  applications: [
    { v: "smart-city" as const, title: "Smart city & ambient" },
    { v: "industrial-perimeter" as const, title: "Industrial perimeter" },
    { v: "campus-research" as const, title: "Campus & research" },
    { v: "indoor-microclimate" as const, title: "Microclimate & transit" },
  ],
  timelines: [
    { value: "not-decided", label: "Not decided" },
    { value: "0-6m", label: "0 to 6 months" },
    { value: "6-12m", label: "6 to 12 months" },
    { value: "12m+", label: "More than 12 months" },
  ],
} as const

export type AirState = "polluted" | "clean"

export const AIR_LOOP_MS = 7000

export const AIR_SCENES = {
  polluted: {
    label: "Polluted",
    tag: "Heavy traffic and industry",
    aqi: 243,
    status: "Very unhealthy",
    bad: true,
    readings: [
      { label: "PM2.5", value: 168, unit: "µg/m³", decimals: 0 },
      { label: "PM10", value: 240, unit: "µg/m³", decimals: 0 },
      { label: "VOC index", value: 380, unit: "", decimals: 0 },
      { label: "NOx index", value: 240, unit: "", decimals: 0 },
      { label: "Temperature", value: 34.8, unit: "°C", decimals: 1 },
      { label: "Humidity", value: 38, unit: "% RH", decimals: 0 },
    ],
  },
  clean: {
    label: "Clean",
    tag: "Open green space",
    aqi: 33,
    status: "Good",
    bad: false,
    readings: [
      { label: "PM2.5", value: 6, unit: "µg/m³", decimals: 0 },
      { label: "PM10", value: 11, unit: "µg/m³", decimals: 0 },
      { label: "VOC index", value: 62, unit: "", decimals: 0 },
      { label: "NOx index", value: 1, unit: "", decimals: 0 },
      { label: "Temperature", value: 26.2, unit: "°C", decimals: 1 },
      { label: "Humidity", value: 58, unit: "% RH", decimals: 0 },
    ],
  },
} as const
