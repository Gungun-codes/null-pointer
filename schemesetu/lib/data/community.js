export const SECTORS = [
  "E-commerce",
  "SaaS",
  "D2C",
  "Services",
  "Manufacturing",
  "Agritech",
  "Fashion",
  "Food & Beverage",
];

// Dummy data — replace with a real news API / Supabase table once this
// feature graduates from "dummy" to real, per the plan to keep these
// mocked until after scheme selection ships.
export const founderNews = [
  {
    id: "n1",
    title: "RBI eases collateral norms for MSME loans under Rs. 10 lakh",
    source: "Economic Times",
    sector: "Services",
    time: "3h ago",
    summary:
      "Small businesses can now access working capital loans without pledging collateral, under a revised RBI circular aimed at easing credit access.",
  },
  {
    id: "n2",
    title: "D2C brands see 40% YoY growth in tier-2 city orders",
    source: "YourStory",
    sector: "D2C",
    time: "6h ago",
    summary:
      "A new report shows tier-2 and tier-3 cities now account for a growing share of D2C order volume, led by fashion and personal care categories.",
  },
  {
    id: "n3",
    title: "New SaaS founders' fund opens applications for Q1 cohort",
    source: "Inc42",
    sector: "SaaS",
    time: "1d ago",
    summary:
      "An early-stage fund focused on B2B SaaS is opening applications, offering seed cheques between Rs. 25L–1Cr for product-market-fit stage startups.",
  },
  {
    id: "n4",
    title: "Govt extends ecommerce export incentive scheme to March",
    source: "Business Standard",
    sector: "E-commerce",
    time: "1d ago",
    summary:
      "The scheme, which reimburses part of logistics costs for cross-border ecommerce sellers, has been extended by two quarters after strong uptake.",
  },
  {
    id: "n5",
    title: "Agritech startups raised $180M this quarter, up 22%",
    source: "Mint",
    sector: "Agritech",
    time: "2d ago",
    summary:
      "Investor interest in farm-to-market platforms and supply chain tools continues to grow, with most rounds concentrated in seed and Series A.",
  },
];

// Dummy community members — same idea: real once accounts / matching ship.
export const communityMembers = [
  {
    id: "c1",
    name: "Rhea Kapoor",
    role: "Founder, ThreadLoop",
    sector: "D2C",
    bio: "Building a size-inclusive clothing brand. Looking to swap notes on returns/exchange logistics.",
  },
  {
    id: "c2",
    name: "Arjun Mehta",
    role: "Founder, StackFlow",
    sector: "SaaS",
    bio: "B2B workflow tool for logistics teams. Happy to talk pricing strategy or early enterprise sales.",
  },
  {
    id: "c3",
    name: "Fatima Sheikh",
    role: "Founder, KhetConnect",
    sector: "Agritech",
    bio: "Connecting small farmers directly to retail buyers. Interested in cold-chain partnerships.",
  },
  {
    id: "c4",
    name: "Devansh Rao",
    role: "Founder, CartNova",
    sector: "E-commerce",
    bio: "Multi-vendor marketplace for regional handicrafts. Keen to discuss GST compliance for sellers.",
  },
  {
    id: "c5",
    name: "Priya Nair",
    role: "Founder, LeafyBox",
    sector: "Food & Beverage",
    bio: "Subscription meal-kit service. Would love intros to cloud-kitchen operators.",
  },
];