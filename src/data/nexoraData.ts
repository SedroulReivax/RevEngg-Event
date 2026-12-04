export type HardwareVisualKind =
  | "workstation"
  | "gpu"
  | "monitor"
  | "keyboard"
  | "audio"
  | "laptop";

export interface Product {
  id: string;
  name: string;
  brand: string;
  department: string;
  price: number;
  originalPrice?: number;
  badge?: string;
  isNew?: boolean;
  isEditPick?: boolean;
  rating: number;
  specs: string[];
  description: string;
  visual: HardwareVisualKind;
  accentHue: string;
}

export interface HeroSlide {
  id: string;
  title: string;
  subtitle: string;
  tag: string;
  price: string;
  visual: HardwareVisualKind;
  linkTo: string;
}

export interface TimedOption {
  id: string;
  label: string;
  headline: string;
  subline: string;
  metric: string;
  departmentFilter: string;
}

export interface MetricStat {
  id: string;
  value: number;
  suffix: string;
  prefix?: string;
  label: string;
}

export interface WhyNexoraStat {
  id: string;
  value: string;
  description: string;
}

export interface DepartmentTile {
  id: string;
  name: string;
  countLabel: string;
  tagline: string;
  featured?: boolean;
  visual: HardwareVisualKind;
  filterKey: string;
}

export interface PillarCard {
  id: string;
  code: string;
  title: string;
  detail: string;
}

export interface CustomerReview {
  id: string;
  name: string;
  role: string;
  quote: string;
  purchasedItem: string;
}

export interface OfferDeal {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  discountBadge: string;
  validNote: string;
  price: number;
  originalPrice: number;
  productId: string;
}

export interface PcPart {
  id: string;
  slot: "CPU" | "GPU" | "Motherboard" | "Memory" | "Storage" | "Power";
  name: string;
  brand: string;
  price: number;
  wattage: number;
  spec: string;
  socket?: "AM5" | "sTR5";
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: "hero-1",
    title: "N-Series Pro Studio Rig",
    subtitle: "Dual-chamber anodized chassis with PCIe 5.0 compute fabric.",
    tag: "Flagship Compute",
    price: "$2,890",
    visual: "workstation",
    linkTo: "/explore?department=Workstations",
  },
  {
    id: "hero-2",
    title: "Aether RTX 5090 Reference",
    subtitle: "Vapor-cooled 32GB GDDR7 architecture tuned for local AI.",
    tag: "Graphics",
    price: "$1,999",
    visual: "gpu",
    linkTo: "/explore?department=Graphics",
  },
  {
    id: "hero-3",
    title: "Lumen 32” 6K Tandem OLED",
    subtitle: "240Hz reference calibration with single-cable Thunderbolt 5.",
    tag: "Displays",
    price: "$1,540",
    visual: "monitor",
    linkTo: "/explore?department=Displays",
  },
  {
    id: "hero-4",
    title: "Tactile 75 Hall-Effect",
    subtitle: "CNC-milled 6063 aluminum with 0.1mm rapid-trigger switches.",
    tag: "Peripherals",
    price: "$280",
    visual: "keyboard",
    linkTo: "/explore?department=Peripherals",
  },
  {
    id: "hero-5",
    title: "Monolith Planar Reference",
    subtitle: "Open-back 106mm planar magnetic drivers with zero-jitter DAC.",
    tag: "Audio",
    price: "$640",
    visual: "audio",
    linkTo: "/explore?department=Audio",
  },
  {
    id: "hero-6",
    title: "Blade 16 Carbon Ultrabook",
    subtitle: "1.34kg magnesium unibody with 18-hour silicon endurance.",
    tag: "Laptops",
    price: "$2,190",
    visual: "laptop",
    linkTo: "/explore?department=Laptops",
  },
];

export const TIMED_OPTIONS: TimedOption[] = [
  {
    id: "opt-1",
    label: "Creator Workstations",
    headline: "Zero-throttle thermal envelopes built for 8K timelines",
    subline: "Pre-binned silicon tested under 72-hour continuous load.",
    metric: "99.4% sustained clock",
    departmentFilter: "Workstations",
  },
  {
    id: "opt-2",
    label: "Neural Compute GPUs",
    headline: "Local inference clusters without datacenter wait times",
    subline: "ECC-ready VRAM topologies with whisper-quiet blower curves.",
    metric: "32 GB GDDR7",
    departmentFilter: "Graphics",
  },
  {
    id: "opt-3",
    label: "Color-Critical OLED",
    headline: "True 10-bit contrast certified out of the shipping crate",
    subline: "Factory Delta-E < 0.8 calibration sheet inside every box.",
    metric: "240 Hz · 0.03 ms",
    departmentFilter: "Displays",
  },
  {
    id: "opt-4",
    label: "Precision Input",
    headline: "Gasket-mounted acoustics paired with sub-millisecond actuation",
    subline: "Hot-swappable Hall sensors with per-key curve tuning.",
    metric: "8,000 Hz polling",
    departmentFilter: "Peripherals",
  },
  {
    id: "opt-5",
    label: "Reference Acoustics",
    headline: "Studio transparency tuned for mixing and deep focus",
    subline: "Balanced XLR and USB-C lossless stage ready on desk.",
    metric: "126 dB SNR",
    departmentFilter: "Audio",
  },
  {
    id: "opt-6",
    label: "Modular PC Builder",
    headline: "Real-time wattage, clearance, and chipset verification",
    subline: "Shipped flat-packed or assembled by our Austin lab techs.",
    metric: "48 hr bench burn-in",
    departmentFilter: "Workstations",
  },
];

export const MARQUEE_ITEMS: string[] = [
  "No Cost EMI on Cards",
  "Ships in 24 Hours",
  "Sealed Manufacturer Warranty",
  "Free Express Delivery Over ₹5,000",
  "7-Day Replacement",
  "Genuine Serial Numbers",
];

export const WHY_NEXORA_HEADING = "— WHY NEXORA?";

export const WHY_NEXORA_STATEMENT =
  "We carry fewer devices than a marketplace — on purpose. Every one is sourced from the brand, checked against its serial, and shipped sealed with full warranty. Less scrolling. More certainty.";

export const WHY_NEXORA_STATS: WhyNexoraStat[] = [
  {
    id: "why-stat-1",
    value: "24",
    description: "Flagship devices in stock.",
  },
  {
    id: "why-stat-2",
    value: "6",
    description: "Curated categories.",
  },
  {
    id: "why-stat-3",
    value: "24H",
    description: "Dispatch window.",
  },
  {
    id: "why-stat-4",
    value: "7-DAY",
    description: "Replacement guarantee.",
  },
];

export const SCROLL_STATEMENT_WORDS: string[] = [
  "Hardware",
  "should",
  "feel",
  "as",
  "intentional",
  "as",
  "the",
  "work",
  "you",
  "ship",
  "on",
  "it",
  "—",
  "quiet,",
  "serviceable,",
  "and",
  "engineered",
  "without",
  "plastic",
  "compromise.",
];

export const METRIC_STATS: MetricStat[] = [
  { id: "stat-1", value: 420, suffix: "+", label: "Curated Hardware SKUs" },
  { id: "stat-2", value: 99, suffix: ".8%", label: "Bench QC Pass Rate" },
  { id: "stat-3", value: 48, suffix: "h", label: "Custom Build Turnaround" },
  { id: "stat-4", value: 18, suffix: "K+", label: "Workstations Deployed" },
];

export const DEPARTMENTS: DepartmentTile[] = [
  {
    id: "dept-workstations",
    name: "Workstations",
    countLabel: "24 Systems",
    tagline: "Turnkey towers & compact AI nodes",
    featured: true,
    visual: "workstation",
    filterKey: "Workstations",
  },
  {
    id: "dept-graphics",
    name: "Graphics & Compute",
    countLabel: "18 Cards",
    tagline: "Flagship GPUs & accelerators",
    visual: "gpu",
    filterKey: "Graphics",
  },
  {
    id: "dept-displays",
    name: "OLED Displays",
    countLabel: "14 Panels",
    tagline: "Reference monitors up to 6K",
    visual: "monitor",
    filterKey: "Displays",
  },
  {
    id: "dept-laptops",
    name: "Mobile Pro",
    countLabel: "16 Laptops",
    tagline: "Ultralight creator notebooks",
    visual: "laptop",
    filterKey: "Laptops",
  },
  {
    id: "dept-peripherals",
    name: "Tactile Input",
    countLabel: "32 Devices",
    tagline: "Hall-effect boards & mice",
    visual: "keyboard",
    filterKey: "Peripherals",
  },
  {
    id: "dept-audio",
    name: "Studio Audio",
    countLabel: "19 Units",
    tagline: "Planar cans & balanced DACs",
    visual: "audio",
    filterKey: "Audio",
  },
];

export const PRODUCTS: Product[] = [
  {
    id: "nx-studio-pro",
    name: "Nexora Studio Node X1",
    brand: "NVIDIA",
    department: "Workstations",
    price: 2890,
    originalPrice: 3190,
    badge: "Launch Pick",
    isNew: true,
    isEditPick: true,
    rating: 4.9,
    specs: ["Ryzen 9 9950X", "64GB DDR5-6400", "2TB PCIe 5.0 NVMe"],
    description:
      "Acoustic-damped aluminum tower calibrated for 3D rendering, local LLMs, and multi-stream editing.",
    visual: "workstation",
    accentHue: "#7C3AED",
  },
  {
    id: "aether-5090",
    name: "Aether RTX 5090 Founders",
    brand: "NVIDIA",
    department: "Graphics",
    price: 1999,
    badge: "New In",
    isNew: true,
    isEditPick: true,
    rating: 4.9,
    specs: ["32GB GDDR7", "PCIe 5.0 x16", "Dual Flow-Through"],
    description:
      "Flagship silicon with vapor-chamber cooling and ultra-low coil whine under sustained raytracing.",
    visual: "gpu",
    accentHue: "#8B5CF6",
  },
  {
    id: "lumen-6k-oled",
    name: "Lumen 32” 6K Tandem OLED",
    brand: "ASUS ProArt",
    department: "Displays",
    price: 1540,
    originalPrice: 1720,
    badge: "Editor Choice",
    isNew: true,
    isEditPick: true,
    rating: 4.8,
    specs: ["6016×3384 OLED", "240Hz Adaptive", "96W TB5 Dock"],
    description:
      "Anti-reflective micro-etched glass with hardware LUT memory and zero-fan passive heatsink.",
    visual: "monitor",
    accentHue: "#6D28D9",
  },
  {
    id: "tactile-75-he",
    name: "Krono 75 Hall-Effect CNC",
    brand: "Keychron",
    department: "Peripherals",
    price: 280,
    isNew: true,
    isEditPick: true,
    rating: 4.8,
    specs: ["0.1mm Rapid Trigger", "8000Hz USB-C", "Brass Weight"],
    description:
      "Gasket-mounted anodized frame with magnetic analog switches and zero-latency web configurator.",
    visual: "keyboard",
    accentHue: "#A78BFA",
  },
  {
    id: "monolith-planar",
    name: "Monolith Planar MK II",
    brand: "Sennheiser",
    department: "Audio",
    price: 640,
    isNew: false,
    isEditPick: false,
    rating: 4.9,
    specs: ["106mm Planar", "4.4mm Balanced", "310g Magnesium"],
    description:
      "Neutral studio imaging with replaceable lambskin earpads and detachable braided OFC cable.",
    visual: "audio",
    accentHue: "#7C3AED",
  },
  {
    id: "blade-16-carbon",
    name: "Carbon 16 Studio Book",
    brand: "AMD",
    department: "Laptops",
    price: 2190,
    originalPrice: 2390,
    badge: "Deal",
    isNew: true,
    isEditPick: false,
    rating: 4.7,
    specs: ["Ryzen AI Max+", "64GB Unified", "120Hz OLED"],
    description:
      "CNC carbon-magnesium notebook built for field grading, CAD assembly, and quiet café compiles.",
    visual: "laptop",
    accentHue: "#5B21B6",
  },
  {
    id: "corsair-dominator-kit",
    name: "Dominion 96GB DDR5 Kit",
    brand: "Corsair",
    department: "Workstations",
    price: 410,
    isNew: true,
    isEditPick: false,
    rating: 4.8,
    specs: ["2×48GB 6400MT/s", "CL32 XMP/EXPO", "Forged Aluminum"],
    description:
      "Tightly binned dual-rank DDR5 modules tested across flagship X870E and Z890 workstation boards.",
    visual: "workstation",
    accentHue: "#7C3AED",
  },
  {
    id: "amd-rx-pro",
    name: "Radeon Pro W8900 Studio",
    brand: "AMD",
    department: "Graphics",
    price: 1680,
    isNew: false,
    isEditPick: false,
    rating: 4.7,
    specs: ["48GB ECC GDDR6", "DisplayPort 2.1", "Single-Slot Blower"],
    description:
      "Certified CAD and multi-GPU Linux compute card engineered for dense dual-card racks.",
    visual: "gpu",
    accentHue: "#6D28D9",
  },
  {
    id: "logitech-mx-precision",
    name: "Vektor 8K Magnesium Mouse",
    brand: "Logitech",
    department: "Peripherals",
    price: 165,
    isNew: true,
    isEditPick: false,
    rating: 4.8,
    specs: ["49g Magnesium", "Optical Switches", "8K Wireless Dongle"],
    description:
      "Zero-flex skeletonized shell with crisp optical clicks and 90-hour low-latency battery life.",
    visual: "keyboard",
    accentHue: "#8B5CF6",
  },
  {
    id: "asus-mini-node",
    name: "ProArt Compact Mini AI",
    brand: "ASUS ProArt",
    department: "Laptops",
    price: 1420,
    isNew: false,
    isEditPick: false,
    rating: 4.6,
    specs: ["14” 3K OLED", "32GB LPDDR5x", "1.18kg Chassis"],
    description:
      "Featherweight travel companion with dual Thunderbolt 4 ports and full-size SD UHS-II reader.",
    visual: "laptop",
    accentHue: "#7C3AED",
  },
];

export const FOUR_PILLAR_CARDS: PillarCard[] = [
  {
    id: "pillar-1",
    code: "01 / BENCH TESTED",
    title: "Thermal & Acoustic QC",
    detail:
      "Every custom workstation completes a 48-hour stress loop with logged decibel and junction temperatures before dispatch.",
  },
  {
    id: "pillar-2",
    code: "02 / AUTHORISED",
    title: "Direct Silicon Sourcing",
    detail:
      "Zero grey-market stock. All GPUs, panels, and memory kits carry full manufacturer serial warranties.",
  },
  {
    id: "pillar-3",
    code: "03 / MODULAR",
    title: "Zero-Glue Serviceability",
    detail:
      "Standard fasteners, tool-less dust filters, and documented wiring harnesses so upgrades take five minutes.",
  },
  {
    id: "pillar-4",
    code: "04 / DISPATCH",
    title: "Foam-Cradled Transit",
    detail:
      "Expanding instapak GPU bracing and shock-monitored crates ensure flagship rigs arrive plug-and-play.",
  },
];

export const AUTHORISED_PARTNERS: string[] = [
  "NVIDIA",
  "AMD",
  "ASUS ProArt",
  "Corsair",
  "Keychron",
  "Sennheiser",
  "Logitech",
];

export const CUSTOMER_REVIEWS: CustomerReview[] = [
  {
    id: "rev-1",
    name: "Aarav Menon",
    role: "Principal Lookdev Artist",
    quote:
      "Our Lumen 6K OLEDs arrived with individual spectro reports inside the foam tray. Zero dead subpixels and the TB5 single-cable setup cleaned up four desks.",
    purchasedItem: "Lumen 32” 6K Tandem OLED",
  },
  {
    id: "rev-2",
    name: "Elena Rostova",
    role: "ML Systems Engineer",
    quote:
      "Ordered a dual-GPU Studio Node through the PC Builder. Cable routing looked like an aerospace harness and thermal throttling simply never happened.",
    purchasedItem: "Nexora Studio Node X1",
  },
  {
    id: "rev-3",
    name: "Marcus Vance",
    role: "Audio Mastering Lead",
    quote:
      "Fastest RMA-free hardware order I have placed this year. The Krono 75 feels milled out of a solid billet and shipped the same afternoon.",
    purchasedItem: "Krono 75 Hall-Effect CNC",
  },
];

export const ACTIVE_OFFERS: OfferDeal[] = [
  {
    id: "offer-1",
    code: "NEXORA-NODE300",
    title: "Studio Node X1 Launch Bundle",
    subtitle: "Save $300 on the pre-calibrated creator tower plus complimentary 48-hour burn-in report.",
    discountBadge: "SAVE $300",
    validNote: "Deal 1 of 2 · Launch Window",
    price: 2890,
    originalPrice: 3190,
    productId: "nx-studio-pro",
  },
  {
    id: "offer-2",
    code: "LUMEN-CALIBRATE",
    title: "Lumen 6K OLED + Calibration Kit",
    subtitle: "$180 instant markdown on our flagship 240Hz tandem OLED reference monitor.",
    discountBadge: "SAVE $180",
    validNote: "Deal 2 of 2 · Limited Batch",
    price: 1540,
    originalPrice: 1720,
    productId: "lumen-6k-oled",
  },
];

export const PC_BUILDER_PARTS: PcPart[] = [
  { id: "cpu-1", slot: "CPU", name: "AMD Ryzen 9 9950X", brand: "AMD", price: 649, wattage: 170, spec: "AM5 · 16C / 32T · 5.7GHz", socket: "AM5" },
  { id: "cpu-2", slot: "CPU", name: "AMD Threadripper 7960X", brand: "AMD", price: 1499, wattage: 350, spec: "sTR5 · 24C / 48T · Quad-Ch", socket: "sTR5" },
  { id: "gpu-1", slot: "GPU", name: "Aether RTX 5090 Founders", brand: "NVIDIA", price: 1999, wattage: 575, spec: "32GB GDDR7" },
  { id: "gpu-2", slot: "GPU", name: "Radeon Pro W8900 Studio", brand: "AMD", price: 1680, wattage: 320, spec: "48GB ECC GDDR6" },
  { id: "mb-1", slot: "Motherboard", name: "ProArt X870E-Creator WiFi", brand: "ASUS ProArt", price: 479, wattage: 45, spec: "AM5 · Dual 10GbE · USB4", socket: "AM5" },
  { id: "mb-2", slot: "Motherboard", name: "Pro WS TRX50-SAGE", brand: "ASUS ProArt", price: 899, wattage: 75, spec: "sTR5 · 3× PCIe 5.0 x16", socket: "sTR5" },
  { id: "ram-1", slot: "Memory", name: "Dominion 96GB DDR5-6400", brand: "Corsair", price: 410, wattage: 18, spec: "2×48GB CL32" },
  { id: "ram-2", slot: "Memory", name: "Dominion 192GB DDR5 Kit", brand: "Corsair", price: 790, wattage: 32, spec: "4×48GB EXPO" },
  { id: "ssd-1", slot: "Storage", name: "Neutron 2TB PCIe 5.0 NVMe", brand: "Corsair", price: 249, wattage: 11, spec: "14,000 MB/s Read" },
  { id: "ssd-2", slot: "Storage", name: "Neutron 4TB PCIe 5.0 NVMe", brand: "Corsair", price: 469, wattage: 12, spec: "14,200 MB/s Read" },
  { id: "psu-1", slot: "Power", name: "AX1200i Titanium Modular", brand: "Corsair", price: 329, wattage: 1200, spec: "ATX 3.1 · 12V-2x6" },
  { id: "psu-2", slot: "Power", name: "AX1600i Digital Titanium", brand: "Corsair", price: 499, wattage: 1600, spec: "GaN · 94% Eff." },
];

export type CatalogCategory =
  | "Accessories"
  | "Headphones"
  | "Laptops"
  | "Smartphones"
  | "Smartwatches"
  | "Tablets";

export const CATALOG_CATEGORIES: CatalogCategory[] = [
  "Accessories",
  "Headphones",
  "Laptops",
  "Smartphones",
  "Smartwatches",
  "Tablets",
];

export const CATALOG_BRANDS: string[] = [
  "Apple",
  "Bose",
  "Dell",
  "OnePlus",
  "Samsung",
];

export interface CatalogProduct {
  id: string;
  brand: string;
  name: string;
  searchAlias?: string;
  category: CatalogCategory;
  image: string;
  imageAlt: string;
  hoverImage?: string;
  hoverImageAlt?: string;
  imageBg?: string;
  imageFit?: "contain" | "cover";
  price?: number;
  originalPrice?: number;
  offerLabel?: string;
  rating?: number;
  reviewCount?: number;
  isNew?: boolean;
  pageGroup: 1 | 2;
  pageOrder: number;
  initialNewInOrder?: number;
  popularityScore: number;
  spotlight?: {
    order: number;
    image: string;
    imagePosition?: string;
    displayName?: string;
    price?: number;
    specs: [string, string, string];
  };
}

export function formatINR(value: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);
}

export const EDITOR_PICK_IDS = [
  "samsung-galaxy-z-fold6",
  "apple-iphone-16",
  "apple-ipad-pro-m4-12-9",
  "apple-watch-series-10",
] as const;

/** Base assortment for the storefront's existing merchandising sections. */
export const CATALOG_PRODUCTS: CatalogProduct[] = [
  // Page 1 — 12 products
  {
    id: "sony-ps5-dualsense",
    brand: "Sony",
    name: "Sony PlayStation 5 DualSense Controller",
    category: "Accessories",
    image: "/images/products/ps5-dualsense.jpg",
    imageAlt: "Sony PlayStation 5 DualSense Wireless Controller",
    imageFit: "cover",
    pageGroup: 1,
    pageOrder: 1,
    popularityScore: 86,
  },
  {
    id: "samsung-galaxy-z-fold6",
    brand: "Samsung",
    name: "Samsung Galaxy Z Fold6",
    category: "Smartphones",
    image: "/images/products/galaxy-z-fold6.png",
    imageAlt: "Samsung Galaxy Z Fold6 unfolded front and rear view",
    imageFit: "contain",
    price: 154999,
    originalPrice: 164999,
    offerLabel: "NEXORA OFFER · ₹10,000 OFF",
    pageGroup: 1,
    pageOrder: 2,
    popularityScore: 88,
  },
  {
    id: "apple-airtag-4pack",
    brand: "Apple",
    name: "Apple AirTag 4-Pack",
    category: "Accessories",
    image: "/images/products/airtag-4pack.png",
    imageAlt: "Apple AirTag tracker",
    imageFit: "contain",
    pageGroup: 1,
    pageOrder: 3,
    popularityScore: 84,
  },
  {
    id: "oneplus-buds-pro-2",
    brand: "OnePlus",
    name: "OnePlus Buds Pro 2",
    category: "Headphones",
    image: "/images/products/oneplus-buds-pro-2.png",
    imageAlt: "OnePlus Buds Pro 2 earbuds facing each other on red background",
    imageBg: "#DC2626",
    imageFit: "contain",
    price: 9999,
    originalPrice: 11999,
    offerLabel: "NEXORA OFFER · ₹2,000 OFF",
    rating: 4.5,
    pageGroup: 1,
    pageOrder: 4,
    initialNewInOrder: 1,
    popularityScore: 91,
  },
  {
    id: "samsung-970-evo-plus-2tb",
    brand: "Samsung",
    name: "Samsung 970 EVO Plus 2 TB SSD",
    category: "Accessories",
    image: "/images/products/samsung-970-evo-plus.png",
    imageAlt: "Samsung 970 EVO Plus NVMe M.2 SSD",
    imageFit: "contain",
    pageGroup: 1,
    pageOrder: 5,
    popularityScore: 82,
  },
  {
    id: "dell-ultrasharp-32-4k",
    brand: "Dell",
    name: "Dell UltraSharp 32-inch 4K Monitor",
    category: "Accessories",
    image: "/images/products/dell-ultrasharp-32.png",
    imageAlt: "Dell UltraSharp 32-inch 4K monitor",
    imageFit: "contain",
    pageGroup: 1,
    pageOrder: 6,
    popularityScore: 80,
  },
  {
    id: "sony-bravia-xr-a95k",
    brand: "Sony",
    name: "Sony 65-inch Bravia XR A95K OLED",
    category: "Accessories",
    image: "/images/products/sony-bravia-a95k.jpg",
    imageAlt: "Sony 65-inch Bravia XR A95K QD-OLED television",
    imageBg: "#FFFFFF",
    imageFit: "contain",
    pageGroup: 1,
    pageOrder: 7,
    popularityScore: 85,
  },
  {
    id: "apple-iphone-16",
    brand: "Apple",
    name: "Apple iPhone 16",
    category: "Smartphones",
    image: "/images/products/iphone-16-2.png",
    imageAlt: "Apple iPhone 16 Ultramarine rear camera angle",
    hoverImage: "/images/products/iphone-16-1.jpg",
    hoverImageAlt: "Apple iPhone 16 Ultramarine front and rear studio view",
    imageBg: "#FFFFFF",
    imageFit: "contain",
    price: 79900,
    originalPrice: 89900,
    rating: 4.7,
    reviewCount: 456,
    pageGroup: 1,
    pageOrder: 8,
    initialNewInOrder: 2,
    popularityScore: 99,
  },
  {
    id: "samsung-galaxy-s25-plus",
    brand: "Samsung",
    name: "Samsung Galaxy S25+",
    category: "Smartphones",
    image: "/images/products/galaxy-s25-plus-press.jpg",
    imageAlt: "Samsung Galaxy S25+ standard front and back view",
    hoverImage: "/images/products/galaxy-s25-plus-1.jpg",
    hoverImageAlt: "Samsung Galaxy S25+ alternate angled perspective",
    imageBg: "#FFFFFF",
    imageFit: "contain",
    price: 99999,
    originalPrice: 109999,
    rating: 4.7,
    reviewCount: 213,
    pageGroup: 1,
    pageOrder: 9,
    initialNewInOrder: 3,
    popularityScore: 95,
  },
  {
    id: "sony-wf-1000xm5",
    brand: "Sony",
    name: "Sony WF-1000XM5 TWS",
    category: "Headphones",
    image: "/images/products/sony-wf-1000xm5.png",
    imageAlt: "Sony WF-1000XM5 true wireless earbuds",
    imageFit: "contain",
    price: 22990,
    // Sony India lists an MRP of ₹29,990 and a 4/5 customer rating.
    originalPrice: 29990,
    offerLabel: "NEXORA OFFER · ₹7,000 OFF",
    rating: 4.0,
    pageGroup: 1,
    pageOrder: 10,
    popularityScore: 89,
  },
  {
    id: "samsung-65w-usbc-charger",
    brand: "Samsung",
    name: "Samsung 65W USB-C Charger",
    category: "Accessories",
    image: "/images/products/samsung-65w-charger.png",
    imageAlt: "Samsung 65W Power Adapter Trio USB-C Charger",
    imageFit: "contain",
    pageGroup: 1,
    pageOrder: 11,
    popularityScore: 76,
  },
  {
    id: "apple-magsafe-charger-15w",
    brand: "Apple",
    name: "Apple MagSafe Charger 15W",
    category: "Accessories",
    image: "/images/products/apple-magsafe-charger.jpg",
    imageAlt: "Apple MagSafe Charger 15W",
    imageBg: "#FFFFFF",
    imageFit: "contain",
    pageGroup: 1,
    pageOrder: 12,
    popularityScore: 81,
  },

  // Page 2 — 12 products
  {
    id: "samsung-galaxy-tab-s10-ultra",
    brand: "Samsung",
    name: "Samsung Galaxy Tab S10 Ultra",
    category: "Tablets",
    image: "/images/products/galaxy-tab-s10-ultra.jpg",
    imageAlt: "Samsung Galaxy Tab S10 Ultra",
    imageBg: "#000000",
    imageFit: "cover",
    pageGroup: 2,
    pageOrder: 1,
    popularityScore: 87,
  },
  {
    id: "apple-ipad-pro-m4-12-9",
    brand: "Apple",
    name: "iPad Pro 13-inch (M4)",
    searchAlias: "iPad Pro M4 12.9-inch",
    category: "Tablets",
    image: "/images/products/ipad-pro-m4.png",
    imageAlt: "Apple iPad Pro M4",
    imageFit: "contain",
    price: 109900,
    originalPrice: 129900,
    offerLabel: "NEXORA OFFER · ₹20,000 OFF",
    spotlight: {
      order: 3,
      image: "/images/spotlight/ipad-pro-m4.webp",
      specs: ["Apple M4", "13-inch Ultra Retina XDR OLED", "256GB / 512GB / 1TB / 2TB"],
    },
    pageGroup: 2,
    pageOrder: 2,
    popularityScore: 93,
  },
  {
    id: "samsung-galaxy-watch-7",
    brand: "Samsung",
    name: "Samsung Galaxy Watch 7",
    category: "Smartwatches",
    image: "/images/products/galaxy-watch-7.jpg",
    imageAlt: "Samsung Galaxy Watch 7",
    imageBg: "#FFFFFF",
    imageFit: "contain",
    pageGroup: 2,
    pageOrder: 3,
    popularityScore: 83,
  },
  {
    id: "apple-watch-series-10",
    brand: "Apple",
    name: "Apple Watch Series 10",
    category: "Smartwatches",
    image: "/images/products/apple-watch-series-10.png",
    imageAlt: "Apple Watch Series 10",
    imageFit: "contain",
    price: 45900,
    // Flipkart lists this MRP and rating for the 46 mm GPS + Cellular aluminium model.
    originalPrice: 59900,
    offerLabel: "NEXORA OFFER · ₹14,000 OFF",
    spotlight: {
      order: 6,
      image: "/images/spotlight/apple-watch-series-10.webp",
      specs: ["46mm GPS + Cellular · LTPO3 OLED Retina", "Apple S10", "Up to 18 hours"],
    },
    rating: 4.7,
    pageGroup: 2,
    pageOrder: 4,
    popularityScore: 92,
  },
  {
    id: "bose-quietcomfort-45",
    brand: "Bose",
    name: "Bose QuietComfort 45",
    category: "Headphones",
    image: "/images/products/bose-qc45.png",
    imageAlt: "Bose QuietComfort 45 wireless headphones",
    imageFit: "contain",
    price: 27900,
    originalPrice: 29900,
    offerLabel: "NEXORA OFFER · ₹2,000 OFF",
    pageGroup: 2,
    pageOrder: 5,
    popularityScore: 84,
  },
  {
    id: "apple-airpods-pro-2",
    brand: "Apple",
    name: "Apple AirPods Pro 2nd Generation",
    category: "Headphones",
    image: "/images/products/airpods-pro-2.png",
    imageAlt: "Apple AirPods Pro 2nd Generation in charging case",
    imageFit: "contain",
    pageGroup: 2,
    pageOrder: 6,
    popularityScore: 96,
  },
  {
    id: "sony-wh-1000xm6",
    brand: "Sony",
    name: "Sony WH-1000XM6",
    category: "Headphones",
    image: "/images/products/sony-wh-1000xm6.png",
    imageAlt: "Sony WH-1000XM6 wireless noise-canceling headphones",
    spotlight: {
      order: 5,
      price: 29990,
      image: "/images/spotlight/sony-wh-1000xm6.webp",
      specs: ["30mm driver", "4Hz – 40,000Hz (wired)", "Up to 30 hours ANC on"],
    },
    imageFit: "contain",
    pageGroup: 2,
    pageOrder: 7,
    popularityScore: 90,
  },
  {
    id: "dell-xps-15-2025",
    brand: "Dell",
    name: "Dell XPS 15 (2025)",
    category: "Laptops",
    image: "/images/products/dell-xps-15.png",
    imageAlt: "Dell XPS 15 laptop",
    imageFit: "contain",
    pageGroup: 2,
    pageOrder: 8,
    popularityScore: 85,
  },
  {
    id: "apple-macbook-pro-16-m4-max",
    brand: "Apple",
    name: "MacBook Pro 16-inch M4 Max",
    category: "Laptops",
    image: "/images/products/macbook-pro-16-m4.png",
    imageAlt: "Apple MacBook Pro 16-inch M4 Max",
    spotlight: {
      order: 2,
      price: 299900,
      image: "/images/spotlight/macbook-pro-m4-max.webp",
      specs: ["Apple M4 Max", "16.2-inch Liquid Retina XDR", "36GB / 48GB / 64GB"],
    },
    imageFit: "contain",
    pageGroup: 2,
    pageOrder: 9,
    popularityScore: 97,
  },
  {
    id: "oneplus-13",
    brand: "OnePlus",
    name: "OnePlus 13",
    category: "Smartphones",
    image: "/images/products/oneplus-13.jpg",
    imageAlt: "OnePlus 13 flagship smartphone",
    imageBg: "#FFFFFF",
    imageFit: "contain",
    price: 69999,
    originalPrice: 79999,
    rating: 4.7,
    reviewCount: 194,
    pageGroup: 2,
    pageOrder: 10,
    initialNewInOrder: 4,
    popularityScore: 94,
  },
  {
    id: "samsung-galaxy-s25-ultra",
    brand: "Samsung",
    name: "Samsung Galaxy S25 Ultra",
    category: "Smartphones",
    image: "/images/products/galaxy-s25-ultra.jpg",
    imageAlt: "Samsung Galaxy S25 Ultra Titanium Silverblue with S Pen",
    imageBg: "#09090B",
    imageFit: "cover",
    pageGroup: 2,
    pageOrder: 11,
    popularityScore: 96,
  },
  {
    id: "apple-iphone-16-pro-max",
    brand: "Apple",
    name: "Apple iPhone 16 Pro Max",
    category: "Smartphones",
    image: "/images/products/iphone-16-pro-max-2.jpg",
    imageAlt: "Apple iPhone 16 Pro Max front and rear titanium view",
    hoverImage: "/images/products/iphone-16-pro-max-1.png",
    hoverImageAlt: "Apple iPhone 16 Pro Max angled multi-finish profile",
    imageFit: "contain",
    price: 134900,
    spotlight: {
      order: 1,
      image: "/images/spotlight/iphone-16-pro-max.webp",
      displayName: "iPhone 16 Pro Max",
      specs: ["Apple A18 Pro", "6.9-inch Super Retina XDR OLED 120Hz", "8GB"],
    },
    originalPrice: 149900,
    rating: 4.9,
    reviewCount: 42,
    pageGroup: 2,
    pageOrder: 12,
    initialNewInOrder: 5,
    popularityScore: 98,
  },
];

// The X95K is an additional Spotlight SKU. Keep the existing A95K in the catalogue.
const spotlightTelevision: CatalogProduct = {
  id: "sony-bravia-xr-65x95k",
  brand: "Sony",
  name: "Sony 65-inch BRAVIA XR X95K Mini LED",
  category: "Accessories",
  image: "/images/spotlight/sony-x95k.webp",
  imageAlt: "Sony 65-inch BRAVIA XR X95K Mini LED television",
  imageFit: "cover",
  price: 299900,
  pageGroup: 2,
  pageOrder: 13,
  popularityScore: 0,
  spotlight: {
    order: 4,
    image: "/images/spotlight/sony-x95k.webp",
    imagePosition: "5% center",
    specs: ["Mini LED", "4K HDR 120Hz", "Cognitive Processor XR"],
  },
};

export const EXPLORE_PRODUCTS = [...CATALOG_PRODUCTS, spotlightTelevision].map((product) => {
  const feature = product.spotlight;
  if (!feature) return product;
  return {
    ...product,
    name: feature.displayName ?? product.name,
    searchAlias: feature.displayName ? product.name : product.searchAlias,
    price: feature.price ?? product.price,
    offerLabel: feature.price != null ? undefined : product.offerLabel,
  };
});

