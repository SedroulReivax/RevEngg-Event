export interface ShowcaseCategory {
  id: string;
  indexLabel: string;
  indicatorLabel: string;
  name: string;
  headingBefore: string;
  headingItalic: string;
  headingAfter?: string;
  description: string;
  buttonText: string;
  imageSrc: string;
  menuImageSrc?: string;
  menuImagePosition?: string;
  imageAlt: string;
  menuDescription?: string;
  imageFit: "cover" | "contain";
  imagePosition?: string;
  panelBackdrop: string;
  /** Primary accent color (used on button arrow circle, active borders, glow) */
  accent: string;
  /** Brighter/softer tint for dark-background typography and active indicator */
  accentSoft: string;
  /** RGB triplet for dynamic alpha shadows/glares */
  accentRgb: string;
  shopHref: string;
}

export const SHOWCASE_CATEGORIES: ShowcaseCategory[] = [
  {
    id: "smartphones",
    indexLabel: "01",
    indicatorLabel: "01 SMARTPHONES",
    name: "Smartphones",
    headingBefore: "Pocket size ",
    headingItalic: "flagships",
    description: "Flagship cameras, titanium frames, all-day silicon.",
    menuDescription: "Flagship cameras, titanium frames, all-day silicon",
    buttonText: "Shop smartphones",
    imageSrc: "/images/categories/smartphones.png",
    menuImageSrc: "/images/categories/smartphones-menu.jpg",
    menuImagePosition: "50% 45%",
    imageAlt: "iPhone X smartphone",
    imageFit: "contain",
    panelBackdrop:
      "radial-gradient(circle at 50% 42%, rgba(147, 51, 234, 0.28) 0%, rgba(18, 12, 30, 0.96) 74%)",
    accent: "#9333EA",
    accentSoft: "#C084FC",
    accentRgb: "147, 51, 234",
    shopHref: "/explore?category=smartphones",
  },
  {
    id: "laptops",
    indexLabel: "02",
    indicatorLabel: "02 LAPTOPS",
    name: "Laptops",
    headingBefore: "Silicon that ",
    headingItalic: "thinks",
    headingAfter: " faster.",
    description: "Workstation power that still fits in a backpack.",
    menuDescription: "Workstation power that still fits in a backpack",
    buttonText: "Shop laptops",
    imageSrc: "/images/categories/laptops.jpg",
    imageAlt: "MacBook with backlit Apple logo",
    imageFit: "cover",
    imagePosition: "50% 46%",
    panelBackdrop:
      "radial-gradient(circle at 50% 45%, rgba(99, 102, 241, 0.24) 0%, rgba(11, 12, 24, 0.98) 76%)",
    accent: "#5B5FEF",
    accentSoft: "#93A3FF",
    accentRgb: "91, 95, 239",
    shopHref: "/explore?category=laptops",
  },
  {
    id: "headphones",
    indexLabel: "03",
    indicatorLabel: "03 HEADPHONES",
    name: "Headphones",
    headingBefore: "Silence ",
    headingItalic: "engineered.",
    description: "Quiet when you want it, detail when you need it.",
    menuDescription: "Quiet when you want it, detail when you need it",
    buttonText: "Shop headphones",
    imageSrc: "/images/categories/headphones.jpg",
    imageAlt: "Over-ear headphones against white and yellow background",
    imageFit: "cover",
    imagePosition: "50% 50%",
    panelBackdrop:
      "radial-gradient(circle at 50% 50%, rgba(234, 179, 8, 0.22) 0%, rgba(18, 16, 10, 0.96) 78%)",
    accent: "#EAB308",
    accentSoft: "#FDE047",
    accentRgb: "234, 179, 8",
    shopHref: "/explore?category=headphones",
  },
  {
    id: "smartwatches",
    indexLabel: "04",
    indicatorLabel: "04 SMARTWATCHES",
    name: "Smartwatches",
    headingBefore: "It's time, ",
    headingItalic: "reimagine.",
    description: "Health sensors and notifications on your wrist.",
    menuDescription: "Health sensors and notifications on your wrist",
    buttonText: "Shop smartwatches",
    imageSrc: "/images/categories/smartwatches.jpg",
    imageAlt: "Apple Watch smartwatch",
    imageFit: "cover",
    imagePosition: "50% 48%",
    panelBackdrop:
      "radial-gradient(circle at 50% 50%, rgba(20, 216, 160, 0.24) 0%, rgba(10, 20, 18, 0.96) 76%)",
    accent: "#10B981",
    accentSoft: "#5EEAD4",
    accentRgb: "16, 185, 129",
    shopHref: "/explore?category=smartwatches",
  },
  {
    id: "tablets",
    indexLabel: "05",
    indicatorLabel: "05 TABLETS",
    name: "Tablets",
    headingBefore: "Canvas meets ",
    headingItalic: "compute.",
    description: "A sketchbook, a studio, and second screen.",
    menuDescription: "A sketchbook, a studio, and a second screen",
    buttonText: "Shop tablets",
    imageSrc: "/images/categories/tablets.jpg",
    menuImageSrc: "/images/categories/tablets-menu.jpg",
    menuImagePosition: "50% 45%",
    imageAlt: "iPad Air tablet on studio desk",
    imageFit: "cover",
    imagePosition: "44% 66%",
    panelBackdrop:
      "radial-gradient(circle at 50% 50%, rgba(236, 72, 153, 0.24) 0%, rgba(22, 11, 18, 0.96) 76%)",
    accent: "#EC4899",
    accentSoft: "#F9A8D4",
    accentRgb: "236, 72, 153",
    shopHref: "/explore?category=tablets",
  },
  {
    id: "accessories",
    indexLabel: "06",
    indicatorLabel: "06 ACCESSORIES",
    name: "Accessories",
    headingBefore: "The ",
    headingItalic: "details",
    headingAfter: " that matter.",
    description: "Chargers, cables, and everything in between.",
    menuDescription: "Chargers, cables, and everything in between",
    buttonText: "Shop accessories",
    imageSrc: "/images/categories/accessories.jpg",
    imageAlt: "MagSafe wireless charging puck",
    imageFit: "cover",
    imagePosition: "50% 48%",
    panelBackdrop:
      "radial-gradient(circle at 50% 50%, rgba(56, 189, 248, 0.24) 0%, rgba(10, 17, 24, 0.96) 76%)",
    accent: "#38BDF8",
    accentSoft: "#7DD3FC",
    accentRgb: "56, 189, 248",
    shopHref: "/explore?category=accessories",
  },
];
