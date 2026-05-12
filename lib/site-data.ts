import {
  Cake,
  Gem,
  GraduationCap,
  HeartHandshake,
  Sparkles,
} from "lucide-react";

export const serviceAreas = [
  "Tampa",
  "Brandon",
  "Riverview",
  "Wesley Chapel",
  "Clearwater",
  "St. Petersburg",
];

export const navItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Packages", href: "/packages" },
  { label: "Gallery", href: "/gallery" },
  { label: "Get a Quote", href: "/contact" },
];

export const services = [
  {
    title: "Weddings",
    icon: HeartHandshake,
    description:
      "Romantic ceremonies and receptions styled with elevated florals, tablescapes, draping, and memorable guest moments.",
  },
  {
    title: "Birthdays",
    icon: Cake,
    description:
      "Chic birthday experiences with statement backdrops, balloon artistry, dessert displays, and curated details.",
  },
  {
    title: "Graduations",
    icon: GraduationCap,
    description:
      "Polished graduation celebrations with photo-ready installs, school-color styling, and family-focused flow.",
  },
  {
    title: "Proposals",
    icon: Gem,
    description:
      "Intimate proposal scenes designed for surprise, emotion, and timeless photos across Tampa Bay.",
  },
];

export const packages = [
  {
    category: "Wedding",
    name: "Silver",
    price: "Starting at $1,850",
    description:
      "An elegant foundation for intimate ceremonies, sweetheart tables, and refined reception details.",
    features: ["Design consultation", "Ceremony focal decor", "Tablescape styling", "Day-of setup"],
  },
  {
    category: "Wedding",
    name: "Gold",
    price: "Starting at $3,450",
    description:
      "A fuller wedding design experience with layered florals, premium linens, and cohesive guest spaces.",
    features: ["Full design board", "Floral-forward styling", "Reception focal areas", "Vendor coordination"],
    featured: true,
  },
  {
    category: "Wedding",
    name: "Platinum",
    price: "Custom quote",
    description:
      "A high-touch transformation for luxury weddings with immersive installations and complete event styling.",
    features: ["Luxury design concept", "Premium installations", "Multi-space styling", "Planning support"],
  },
  {
    category: "Birthday",
    name: "Signature Birthday",
    price: "Starting at $950",
    description:
      "A modern celebration package with a statement backdrop, balloons, and coordinated decor moments.",
    features: ["Theme styling", "Balloon installation", "Photo moment", "Dessert table styling"],
  },
  {
    category: "Graduation",
    name: "Graduation Soiree",
    price: "Starting at $875",
    description:
      "A polished setup for grads and families with school-color accents and elevated photo opportunities.",
    features: ["Color palette", "Backdrop styling", "Table accents", "Custom signage direction"],
  },
  {
    category: "Proposal",
    name: "Romantic Proposal",
    price: "Starting at $725",
    description:
      "A graceful proposal setup with romantic styling, candles, florals, and optional post-yes celebration decor.",
    features: ["Concept planning", "Romantic focal setup", "Floral accents", "Setup and strike"],
  },
];

export const galleryItems = [
  {
    title: "Champagne Wedding Tablescape",
    category: "Wedding",
    image:
      "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Blush Birthday Backdrop",
    category: "Birthday",
    image:
      "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Elegant Floral Ceremony",
    category: "Wedding",
    image:
      "https://images.unsplash.com/photo-1523438885200-e635ba2c371e?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Graduation Dinner Styling",
    category: "Graduation",
    image:
      "https://images.unsplash.com/photo-1527529482837-4698179dc6ce?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Candlelit Proposal Scene",
    category: "Proposal",
    image:
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Luxury Dessert Moment",
    category: "Birthday",
    image:
      "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?auto=format&fit=crop&w=1200&q=80",
  },
];

export const testimonials = [
  {
    quote:
      "Alamode Event made our reception feel like a magazine spread. Every table, candle, and floral detail felt intentional.",
    name: "Maya R.",
    event: "Tampa Wedding",
  },
  {
    quote:
      "The birthday setup was elegant, warm, and completely personalized. Our guests could not stop taking photos.",
    name: "Janelle T.",
    event: "Brandon Birthday",
  },
  {
    quote:
      "They handled the proposal decor with so much care. It felt private, romantic, and unforgettable.",
    name: "Andre L.",
    event: "Clearwater Proposal",
  },
];

export const processSteps = [
  {
    title: "Inquire",
    description: "Tell us your date, guest count, location, budget, and the feeling you want to create.",
  },
  {
    title: "Design",
    description: "We shape a refined concept with palette, decor priorities, package fit, and enhancements.",
  },
  {
    title: "Reserve",
    description: "Approve your quote and use the deposit placeholder flow when Stripe is connected.",
  },
  {
    title: "Celebrate",
    description: "Our team installs the decor, styles each detail, and returns for scheduled strike.",
  },
];

export const stats = [
  { value: "4", label: "Signature celebration types" },
  { value: "6+", label: "Tampa Bay service areas" },
  { value: "100%", label: "Custom design direction" },
];

export const heroBadges = [
  "Luxury event decor",
  "Planning support",
  "Tampa Bay celebrations",
];

export const brandPillars = [
  {
    title: "Romantic Detail",
    description: "Layered textures, soft lighting, and florals that make every angle feel considered.",
    icon: Sparkles,
  },
  {
    title: "Modern Luxury",
    description: "Clean layouts, premium materials, and refined palettes that avoid overdone themes.",
    icon: Gem,
  },
  {
    title: "Calm Planning",
    description: "A guided process that turns inspiration into a realistic, beautifully executed event plan.",
    icon: HeartHandshake,
  },
];
