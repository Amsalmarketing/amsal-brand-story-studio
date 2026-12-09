import {
  Gauge,
  ListChecks,
  Mail,
  Palette,
  Plug,
  Search,
  Share2,
  ShoppingBag,
  Video,
  type LucideIcon,
} from "lucide-react";

import skincareStore from "@/assets/store-skincare.jpg.asset.json";
import appliancesStore from "@/assets/store-appliances.jpg.asset.json";
import accessoriesStore from "@/assets/store-accessories.jpg.asset.json";
import clothingStore from "@/assets/store-clothing.jpg.asset.json";
import skincareShop from "@/assets/store-skincare-shop.jpg.asset.json";
import skincareCampaign from "@/assets/store-skincare-campaign.jpg.asset.json";
import clothingShop from "@/assets/store-clothing-shop.jpg.asset.json";
import clothingCampaign from "@/assets/store-clothing-campaign.jpg.asset.json";
import appliancesShop from "@/assets/store-appliances-shop.jpg.asset.json";
import appliancesCampaign from "@/assets/store-appliances-campaign.jpg.asset.json";
import outdoorShop from "@/assets/store-outdoor-shop.jpg.asset.json";
import outdoorCampaign from "@/assets/store-outdoor-campaign.jpg.asset.json";
import accessoriesShop from "@/assets/store-accessories-shop.jpg.asset.json";
import accessoriesCampaign from "@/assets/store-accessories-campaign.jpg.asset.json";
import outdoorStore from "@/assets/store-outdoor.jpg.asset.json";
import svcShopifyDevelopment from "@/assets/service-shopify-development.jpg.asset.json";
import svcEmailMarketing from "@/assets/service-email-marketing.jpg.asset.json";
import svcTiktokShop from "@/assets/service-tiktok-shop.jpg.asset.json";
import svcWebsiteDesign from "@/assets/service-website-design.jpg.asset.json";
import svcProductListingOptimization from "@/assets/service-product-listing-optimization.jpg.asset.json";
import svcSeo from "@/assets/service-seo.jpg.asset.json";
import svcWebsiteDesignOptimization from "@/assets/service-website-design-optimization.jpg.asset.json";
import svcPlatformIntegration from "@/assets/service-platform-integration.jpg.asset.json";
import svcSocialMediaMarketing from "@/assets/service-social-media-marketing.jpg.asset.json";

/**
 * All editable site content lives here: contact details, services, sample
 * projects and placeholder testimonials. Replace placeholders with real details.
 */
export const site = {
  name: "AMSAL Marketing",
  tagline: "We Build, Optimize, and Grow E-commerce Brands.",
  footerLine: "AMSAL Marketing — Building better digital experiences for growing brands.",
  email: "amsalmarketing01@gmail.com",
  // Placeholders until the owner supplies the real details.
  phone: "Phone number to be added",
  location: "Location to be added",
  hours: "Business hours to be added",
};

export const navLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/work", label: "Our Work" },
  { to: "/case-studies", label: "Case Studies" },
  { to: "/testimonials", label: "Testimonials" },
  { to: "/contact", label: "Contact" },
] as const;

export const expertise = [
  "Shopify Development",
  "E-commerce Strategy",
  "SEO",
  "TikTok Shop",
  "Email Marketing",
  "Website Optimization",
  "Social Media Marketing",
  "Platform Integration",
];

export type Service = {
  slug: string;
  name: string;
  icon: LucideIcon;
  /** Sample picture with a fictional brand, not client work. */
  image: string;
  imageAlt: string;
  short: string;
  overview: string;
  benefits: string[];
  deliverables: string[];
  ideal: string;
};

export const services: Service[] = [
  {
    slug: "shopify-development",
    image: svcShopifyDevelopment.url,
    imageAlt: "Sample online store for a fictional skincare brand on a laptop and a phone",
    name: "Shopify Development",
    icon: ShoppingBag,
    short:
      "Custom Shopify stores built around your brand and your customers. We handle setup, themes, apps, and speed.",
    overview:
      "Custom Shopify store setup, theme customization, store improvements, app integration, and performance optimization.",
    benefits: [
      "A store that reflects your brand, not a template",
      "Faster pages and a smoother path to checkout",
      "A setup your team can manage with confidence",
    ],
    deliverables: [
      "Store setup and configuration",
      "Theme customization",
      "App selection and integration",
      "Performance optimization",
      "Launch support",
    ],
    ideal: "Brands launching on Shopify or outgrowing their current store.",
  },
  {
    slug: "email-marketing",
    image: svcEmailMarketing.url,
    imageAlt: "Sample welcome email for a fictional coffee brand on a phone",
    name: "Email Marketing",
    icon: Mail,
    short:
      "Email programs that turn first-time buyers into returning customers. From welcome flows to retention automation.",
    overview:
      "Email strategy, welcome sequences, abandoned cart campaigns, promotional campaigns, newsletters, segmentation, and customer retention automation.",
    benefits: [
      "Revenue from customers you already have",
      "Timely messages that run automatically",
      "Clear segments instead of one-size-fits-all sends",
    ],
    deliverables: [
      "Email strategy and calendar",
      "Welcome and abandoned cart sequences",
      "Promotional campaigns and newsletters",
      "Audience segmentation",
      "Retention automation",
    ],
    ideal: "Stores with a customer list that is not yet working as a sales channel.",
  },
  {
    slug: "tiktok-shop",
    image: svcTiktokShop.url,
    imageAlt:
      "Sample shopping video for a fictional water bottle, filmed on a phone with a ring light",
    name: "TikTok Shop Management",
    icon: Video,
    short:
      "Sell where your audience already spends time. We set up, manage, and grow your TikTok Shop presence.",
    overview:
      "TikTok Shop setup, product catalog management, product optimization, campaign support, creator collaboration, and social commerce strategy.",
    benefits: [
      "A new sales channel set up correctly from day one",
      "Product listings tuned for discovery",
      "Creator partnerships that feel natural to the platform",
    ],
    deliverables: [
      "TikTok Shop setup",
      "Product catalog management",
      "Product optimization",
      "Campaign and creator collaboration support",
      "Social commerce strategy",
    ],
    ideal: "Product brands ready to add social commerce to their sales mix.",
  },
  {
    slug: "website-design",
    image: svcWebsiteDesign.url,
    imageAlt:
      "Sample website for a fictional interior design studio on a desktop screen and a tablet",
    name: "Website Design",
    icon: Palette,
    short:
      "Premium website design that makes a strong first impression. Built for clarity, trust, and action.",
    overview:
      "Premium website design for e-commerce brands, service businesses, and growing companies.",
    benefits: [
      "A distinctive look that matches your positioning",
      "Layouts planned around how visitors decide",
      "Consistent design across every page and device",
    ],
    deliverables: [
      "Design direction and style guide",
      "Page layouts for desktop, tablet, and mobile",
      "Reusable design components",
      "Design handover or build support",
    ],
    ideal:
      "E-commerce brands, service businesses, and growing companies that need a stronger web presence.",
  },
  {
    slug: "product-listing-optimization",
    image: svcProductListingOptimization.url,
    imageAlt:
      "Sample product page for a fictional running shoe on a laptop, beside the shoe and a camera",
    name: "Product Listing Optimization",
    icon: ListChecks,
    short:
      "Product pages that answer questions and remove doubt. Better titles, descriptions, images, and keywords.",
    overview:
      "Improve product titles, descriptions, images, specifications, SEO keywords, and conversion-focused product content.",
    benefits: [
      "Listings that are easier to find",
      "Clearer product information for shoppers",
      "Content written to support the buying decision",
    ],
    deliverables: [
      "Product title and description rewrites",
      "Image and specification review",
      "SEO keyword mapping",
      "Conversion-focused product content",
    ],
    ideal: "Stores with strong products whose listings undersell them.",
  },
  {
    slug: "seo",
    image: svcSeo.url,
    imageAlt: "Sample search results page with a fictional leather bag shop at the top",
    name: "SEO",
    icon: Search,
    short:
      "Search visibility built on solid technical foundations. We help the right customers find your products.",
    overview:
      "Technical SEO, on-page SEO, product SEO, keyword strategy, content optimization, and search visibility improvements.",
    benefits: [
      "A site search engines can read and rank",
      "Keywords chosen for buying intent",
      "Traffic that keeps working after campaigns end",
    ],
    deliverables: [
      "Technical SEO audit and fixes",
      "On-page and product SEO",
      "Keyword strategy",
      "Content optimization",
    ],
    ideal: "Brands that rely too heavily on paid traffic and want lasting organic visibility.",
  },
  {
    slug: "website-design-optimization",
    image: svcWebsiteDesignOptimization.url,
    imageAlt:
      "Sample before and after versions of a fictional candle shop's home page on two screens",
    name: "Website Design Optimization",
    icon: Gauge,
    short:
      "Find and fix what holds your current site back. Smoother navigation, faster pages, and a clearer path to purchase.",
    overview:
      "Improve user experience, navigation, page speed, mobile responsiveness, trust signals, conversion paths, and checkout performance.",
    benefits: [
      "Fewer points where visitors drop off",
      "A better experience on mobile",
      "More value from the traffic you already have",
    ],
    deliverables: [
      "User experience and navigation review",
      "Page speed and mobile improvements",
      "Trust signal and conversion path updates",
      "Checkout performance improvements",
    ],
    ideal: "Stores with steady traffic that are not converting as well as they should.",
  },
  {
    slug: "platform-integration",
    image: svcPlatformIntegration.url,
    imageAlt:
      "Sample order and stock screens for a fictional shop beside a card reader, label printer and parcels",
    name: "Platform Integration",
    icon: Plug,
    short:
      "Connect the tools your business runs on. Your store, email, payments, and analytics working together.",
    overview:
      "Connect websites and stores with email platforms, payment systems, CRMs, analytics tools, inventory systems, social commerce platforms, and other business software.",
    benefits: [
      "Less manual work between systems",
      "Accurate data in one place",
      "A setup that scales as you add channels",
    ],
    deliverables: [
      "Email platform and CRM connections",
      "Payment system setup",
      "Analytics and tracking setup",
      "Inventory and social commerce connections",
    ],
    ideal: "Growing businesses juggling tools that do not talk to each other.",
  },
  {
    slug: "social-media-marketing",
    image: svcSocialMediaMarketing.url,
    imageAlt: "Sample social media profile for a fictional plant shop on a phone",
    name: "Social Media Marketing",
    icon: Share2,
    short: "Social content and campaigns with a clear purpose. Grow an engaged audience that buys.",
    overview:
      "Content strategy, social media planning, campaign management, audience growth, engagement, and paid social advertising support.",
    benefits: [
      "A consistent, recognizable brand presence",
      "Content planned around business goals",
      "Paid and organic activity working together",
    ],
    deliverables: [
      "Content strategy and planning",
      "Campaign management",
      "Audience growth and engagement",
      "Paid social advertising support",
    ],
    ideal: "Brands that post regularly but lack a strategy tying social activity to sales.",
  },
];

export const workFilters = [
  "E-commerce",
  "Shopify",
  "Website Design",
  "SEO",
  "Product Optimization",
  "Social Commerce",
  "Marketing",
] as const;

export type Project = {
  slug: string;
  title: string;
  industry: string;
  brandType: string;
  filters: string[];
  summary: string;
  services: string[];
  image: string;
  imageAlt: string;
  challenge: string;
  strategy: string;
  improvements: string[];
  marketing: string;
  /** Extra sample pictures: another store page and a campaign visual. */
  gallery: { image: string; alt: string; caption: string }[];
  /** Example figures only, always shown with an "example" label. Replace with verified client figures. */
  metrics: { label: string; example: string }[];
};

/**
 * Sample concepts, not client work. Replace with genuine AMSAL Marketing
 * projects and verified results when available.
 */
export const projects: Project[] = [
  {
    slug: "beauty-skincare-store",
    title: "A Calmer Skincare Storefront",
    industry: "Beauty and cosmetics",
    brandType: "Skincare brand",
    filters: ["E-commerce", "Shopify", "Website Design"],
    summary:
      "A soft, editorial Shopify storefront concept that guides shoppers from routine-building to checkout.",
    services: ["Shopify Development", "Website Design", "Email Marketing"],
    image: skincareStore.url,
    imageAlt: "Sample online store for a fictional skincare brand, shown on a laptop and a phone",
    challenge:
      "A skincare range with many similar products can overwhelm shoppers who are unsure which items suit them.",
    strategy:
      "Organize the store around routines and skin concerns rather than a long product list, and follow up with helpful email flows.",
    improvements: [
      "Routine-based navigation and product bundles",
      "Clear ingredient and usage information on product pages",
      "Simplified cart and checkout steps",
    ],
    marketing:
      "A welcome sequence that introduces the range, plus replenishment reminders timed to product use.",
    gallery: [
      { image: skincareShop.url, alt: "Sample product page for a serum on a phone for a fictional skincare brand", caption: "Store page" },
      { image: skincareCampaign.url, alt: "Sample street poster for the serum launch for a fictional skincare brand", caption: "Campaign visual" },
    ],
    metrics: [
      { label: "Conversion rate", example: "+32%" },
      { label: "Email revenue", example: "+41%" },
      { label: "Website speed", example: "1.8s" },
    ],
  },
  {
    slug: "fitness-apparel-launch",
    title: "Performance Wear, Built to Launch",
    industry: "Fitness and apparel",
    brandType: "Activewear brand",
    filters: ["E-commerce", "Social Commerce", "Marketing"],
    summary:
      "A launch concept pairing a bold storefront with TikTok Shop and creator-led social campaigns.",
    services: ["TikTok Shop Management", "Social Media Marketing", "Shopify Development"],
    image: clothingStore.url,
    imageAlt: "Sample online store for a fictional activewear clothing brand, shown on a desktop screen and a phone",
    challenge:
      "Activewear is a crowded category, and new collections need attention quickly to build momentum.",
    strategy:
      "Treat each collection as a launch event, with social commerce and the main store working from one plan.",
    improvements: [
      "Collection landing pages designed for launch days",
      "Size and fit guidance on every product page",
      "Mobile-first product browsing",
    ],
    marketing:
      "Creator collaborations and short-form video supported by paid social, with products available directly in TikTok Shop.",
    gallery: [
      { image: clothingShop.url, alt: "Sample product page for leggings on a laptop for a fictional activewear brand", caption: "Store page" },
      { image: clothingCampaign.url, alt: "Sample social media story for the new collection on a phone for a fictional activewear brand", caption: "Campaign visual" },
    ],
    metrics: [
      { label: "Customer engagement", example: "+58%" },
      { label: "Product visibility", example: "+46%" },
      { label: "Conversion rate", example: "+24%" },
    ],
  },
  {
    slug: "dtc-home-goods-growth",
    title: "A Direct-to-Consumer Growth Plan",
    industry: "Home appliances",
    brandType: "Home appliances brand",
    filters: ["E-commerce", "Marketing", "Product Optimization"],
    summary:
      "A full-funnel concept covering product pages, email retention, and integrated reporting.",
    services: ["Email Marketing", "Product Listing Optimization", "Platform Integration"],
    image: appliancesStore.url,
    imageAlt: "Sample online store for a fictional home appliances brand, shown on a laptop and a phone",
    challenge:
      "Direct-to-consumer brands often grow first-time sales but struggle to bring customers back.",
    strategy:
      "Strengthen product pages, then build retention through email and a clear view of customer data.",
    improvements: [
      "Benefit-led product content and imagery",
      "Post-purchase experience and reorder prompts",
      "Unified reporting across store, email, and ads",
    ],
    marketing: "Post-purchase and win-back email flows, supported by a regular newsletter.",
    gallery: [
      { image: appliancesShop.url, alt: "Sample product page for a coffee machine on a tablet for a fictional home appliances brand", caption: "Store page" },
      { image: appliancesCampaign.url, alt: "Sample welcome email on a laptop and a phone for a fictional home appliances brand", caption: "Campaign visual" },
    ],
    metrics: [
      { label: "Email revenue", example: "+36%" },
      { label: "Conversion rate", example: "+19%" },
      { label: "Organic traffic", example: "+44%" },
    ],
  },
  {
    slug: "outdoor-gear-seo",
    title: "Outdoor Gear, Easier to Find",
    industry: "Outdoor and lifestyle",
    brandType: "Outdoor equipment retailer",
    filters: ["E-commerce", "SEO", "Product Optimization"],
    summary:
      "A search-led concept that restructures a large outdoor catalog so buyers find the right gear faster.",
    services: ["SEO", "Product Listing Optimization", "Website Design Optimization"],
    image: outdoorStore.url,
    imageAlt: "Sample online store for a fictional outdoor gear shop, shown on a laptop and a phone",
    challenge:
      "Large technical catalogs are hard to browse, and product pages often miss the terms shoppers search for.",
    strategy:
      "Rebuild categories around activities, then rewrite product content to match real search behavior.",
    improvements: [
      "Activity-based category structure",
      "Rewritten product titles, descriptions, and specifications",
      "Faster category and product pages",
    ],
    marketing:
      "Buying guides and seasonal content that answer common questions and link to products.",
    gallery: [
      { image: outdoorShop.url, alt: "Sample product page for a tent on a phone for a fictional outdoor gear shop", caption: "Store page" },
      { image: outdoorCampaign.url, alt: "Sample buying guide article on a laptop for a fictional outdoor gear shop", caption: "Campaign visual" },
    ],
    metrics: [
      { label: "Organic traffic", example: "+67%" },
      { label: "Product visibility", example: "+52%" },
      { label: "Website speed", example: "2.1s" },
    ],
  },
  {
    slug: "fashion-accessories-redesign",
    title: "Accessories with an Editorial Edge",
    industry: "Fashion and accessories",
    brandType: "Watch and accessories label",
    filters: ["E-commerce", "Website Design", "Shopify"],
    summary:
      "A refined redesign concept that lets product photography lead and keeps the buying journey short.",
    services: ["Website Design", "Shopify Development", "Platform Integration"],
    image: accessoriesStore.url,
    imageAlt: "Sample online store for a fictional watch and accessories label, shown on a tablet and a phone",
    challenge:
      "Premium accessories need a site that feels as considered as the product, without slowing shoppers down.",
    strategy:
      "Use an editorial layout with large imagery and restrained typography, backed by a streamlined checkout.",
    improvements: [
      "Image-led product and collection pages",
      "Gift-friendly navigation and bundles",
      "Connected email, payment, and analytics tools",
    ],
    marketing: "Seasonal gifting campaigns coordinated across email and social channels.",
    gallery: [
      { image: accessoriesShop.url, alt: "Sample product page for a wristwatch on a phone for a fictional watch and accessories label", caption: "Store page" },
      { image: accessoriesCampaign.url, alt: "Sample poster for the gifting collection in a shopping arcade for a fictional watch and accessories label", caption: "Campaign visual" },
    ],
    metrics: [
      { label: "Conversion rate", example: "+27%" },
      { label: "Customer engagement", example: "+45%" },
      { label: "Email revenue", example: "+33%" },
    ],
  },
];

export const testimonialSlots = [
  { category: "Beauty and cosmetics", topic: "their new Shopify store" },
  { category: "Fitness and apparel", topic: "their TikTok Shop launch" },
  { category: "Outdoor and lifestyle", topic: "their SEO results" },
  { category: "Fashion and accessories", topic: "their website redesign" },
  { category: "Direct-to-consumer", topic: "their email marketing" },
  { category: "Service business", topic: "working with the AMSAL team" },
];

export { serviceOptions } from "./site-data-options";

export const budgetOptions = [
  "Under $2,500",
  "$2,500 – $5,000",
  "$5,000 – $10,000",
  "$10,000+",
  "Not sure yet",
] as const;

export const timelineOptions = [
  "As soon as possible",
  "Within 1 – 3 months",
  "Within 3 – 6 months",
  "Flexible",
] as const;

export const contactMethods = ["Email", "Phone", "Either"] as const;
