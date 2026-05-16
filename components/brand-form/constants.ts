import type {
  BrandPersonality,
  BusinessFocus,
  BusinessProblem,
  BusinessType,
  CustomerType,
  Founder,
  Industry,
  OperatingArea,
  PreferredNamingStyle,
} from "@/types";

export const DEFAULT_FOUNDER: Founder = {
  id: "1",
  name: "",
  birthdate: "",
  birthTime: null,
  birthPlace: null,
};

export const BUSINESS_TYPE_OPTIONS: BusinessType[] = [
  "New Business",
  "Existing Business",
  "Personal Brand",
  // "Product Name",
];

export const INDUSTRY_OPTIONS: Industry[] = [
  "Technology",
  "Hospitality",
  "Healthcare",
  "Education",
  "Finance",
  "E-commerce",
  "Real Estate",
  "Food & Beverage",
  "Fashion & Apparel",
  "Beauty & Cosmetics",
  "Spiritual & Wellness",
  "Media & Entertainment",
  "Consulting & Services",
  "Travel & Tourism",
  "Construction & Infrastructure",
  "Legal Services",
  "Manufacturing",
  "Automotive",
  "Creator Brand",
  "Other",
];

export const SUBCATEGORY_MAP: Record<Industry, string[]> = {
  Technology: ["SaaS", "AI Tools", "Mobile Apps", "Cybersecurity", "Gaming"],
  Hospitality: ["Hotels", "Resorts", "Cafes", "Restaurants", "Cloud Kitchen"],
  Healthcare: [
    "Clinics",
    "Wellness",
    "Telemedicine",
    "Diagnostics",
    "Pharmacy",
  ],
  Education: ["EdTech", "Coaching", "Test Prep", "Tutoring", "E-learning"],
  Finance: ["Fintech", "Payments", "Lending", "Wealth", "Insurance"],
  "E-commerce": ["Marketplace", "D2C", "Subscriptions", "Retail", "Wholesale"],
  "Real Estate": [
    "Residential",
    "Commercial",
    "PropTech",
    "Rentals",
    "Brokerage",
  ],
  "Food & Beverage": ["QSR", "Cloud Kitchen", "Beverages", "Snacks", "Grocery"],
  "Fashion & Apparel": [
    "Apparel",
    "Footwear",
    "Luxury",
    "Accessories",
    "Streetwear",
  ],
  "Beauty & Cosmetics": ["Skincare", "Makeup", "Salon", "Cosmetics Brand"],
  "Spiritual & Wellness": [
    "Astrology",
    "Yoga",
    "Meditation",
    "Healing",
    "Vastu",
  ],
  "Media & Entertainment": [
    "YouTube Channel",
    "Production House",
    "Podcast",
    "Music Label",
  ],
  "Consulting & Services": [
    "Marketing Agency",
    "IT Services",
    "Business Consulting",
    "Freelance Services",
  ],
  "Travel & Tourism": [
    "Travel Agency",
    "Tour Operator",
    "Experiences",
    "Homestays",
  ],
  "Construction & Infrastructure": [
    "Construction",
    "Architecture",
    "Interior Design",
    "Infrastructure",
  ],
  "Legal Services": [
    "Law Firm",
    "Legal Advisory",
    "Compliance",
    "IP & Trademarks",
  ],
  Manufacturing: ["Textiles", "Electronics", "FMCG", "Industrial Goods"],
  Automotive: ["Auto Services", "EV", "Two-Wheeler", "Accessories"],
  "Creator Brand": ["Influencer", "Coach", "Educator", "Public Figure"],
  Other: [],
};

export const BUSINESS_FOCUS_OPTIONS: BusinessFocus[] = [
  "Growth",
  "Luxury",
  "Trust",
  "Fame",
  "Stability",
  "Creativity",
];

export const CUSTOMER_TYPE_OPTIONS: CustomerType[] = [
  "Students",
  "Families",
  "Businesses",
  "Professionals",
  "Luxury Buyers",
  "Everyone",
];

export const OPERATING_AREA_OPTIONS: OperatingArea[] = [
  "My City",
  "Across India",
  "International",
  "Online Worldwide",
];

export const PERSONALITY_OPTIONS: BrandPersonality[] = [
  "Bold",
  "Elegant",
  "Spiritual",
  "Techy",
  "Friendly",
  "Luxurious",
];

export const PREFERRED_NAMING_STYLE_OPTIONS: PreferredNamingStyle[] = [
  "English Modern Names",
  "Sanskrit-Inspired Names",
  "Indian Modern Names",
  "Global Brand-Style Names",
];

export const BUSINESS_PROBLEM_OPTIONS: BusinessProblem[] = [
  "Low Growth",
  "Instability",
  "Customer Trust Issues",
  "Financial Problems",
  "Lack of Visibility",
];


