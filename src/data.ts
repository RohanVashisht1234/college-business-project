import { Supplier, ActiveBookingRequest, LocalRepresentative } from "./types";

export const DESTINATION_STATIONS = [
  { id: "delhi", name: "Delhi & Agra (Taj Corridor)", code: "DEL", region: "North India" },
  { id: "goa", name: "Goa Coastline (Sun & Heritage)", code: "GOI", region: "West India" },
  { id: "kerala", name: "Kerala backwaters (Kochi & Munnar)", code: "COK", region: "South India" },
  { id: "jaipur", name: "Jaipur (Pink City Corridor)", code: "JAI", region: "West India" },
  { id: "bengaluru", name: "Bengaluru & Mysore Hub", code: "BLR", region: "South India" }
];

export const CORRIDOR_PRESETS = [
  {
    title: "Golden Triangle (Delhi-Agra-Jaipur)",
    startCity: "Delhi",
    destination: "Delhi-Agra-Jaipur Corridor",
    durationDays: 3,
    pace: "balanced",
    budgetTier: "comfort",
    interests: ["historical Sights", "foodie tour", "local culture"],
    coTravelers: "couple"
  },
  {
    title: "Goa Beach & Portuguese Heritage",
    startCity: "Goa Airport",
    destination: "Goa Coastline Corridor",
    durationDays: 4,
    pace: "relaxed",
    budgetTier: "luxury",
    interests: ["beaches", "seafood", "heritage churches"],
    coTravelers: "friends"
  },
  {
    title: "Malabar Backwaters Experience",
    startCity: "Kochi",
    destination: "Kochi-Munnar-Alleppey Corridor",
    durationDays: 5,
    pace: "relaxed",
    budgetTier: "comfort",
    interests: ["tea plantations", "nature trails", "houseboats"],
    coTravelers: "family"
  }
];

export const MOCK_SUPPLIERS: Supplier[] = [
  { id: "sup-1", name: "Taj Coromandel Express Ground Taxi", type: "taxi", contactName: "Jagdish Singh", phone: "+91 97722 XX112", region: "North India", slaPercent: 99.1, baseRateInr: 3200, activeStatus: "active" },
  { id: "sup-2", name: "The Gateway Palace Inn (Agra)", type: "hotel", contactName: "Amitabh Sen", phone: "+91 562 233XX", region: "North India", slaPercent: 98.7, baseRateInr: 4500, activeStatus: "active" },
  { id: "sup-3", name: "Taj Guides Federation Licensed Guide", type: "guide", contactName: "Rajesh Kumar", phone: "+91 94140 XX718", region: "North India", slaPercent: 99.4, baseRateInr: 1500, activeStatus: "active" },
  { id: "sup-4", name: "Goa Coastal Cruiser Cabs", type: "taxi", contactName: "Danny D'Souza", phone: "+91 98221 XX889", region: "West India", slaPercent: 98.2, baseRateInr: 3500, activeStatus: "active" },
  { id: "sup-5", name: "Fort Goa Heritage Inn", type: "hotel", contactName: "Maria Gomes", phone: "+91 832 242XX", region: "West India", slaPercent: 99.6, baseRateInr: 6200, activeStatus: "active" },
  { id: "sup-6", name: "God's Own Country Houseboat Co.", type: "hotel", contactName: "Mani Pillai", phone: "+91 98461 XX233", region: "South India", slaPercent: 97.9, baseRateInr: 8500, activeStatus: "active" },
  { id: "sup-7", name: "Munnar Tea Hills Trekking Guides", type: "guide", contactName: "Karthik Raja", phone: "+91 94471 XX445", region: "South India", slaPercent: 98.8, baseRateInr: 1800, activeStatus: "active" }
];

export const INITIAL_BOOKING_REQUESTS: ActiveBookingRequest[] = [
  {
    id: "req-101",
    tripId: "trip-preview-1",
    travelerName: "Dr. Anirudh Sen",
    destination: "Delhi-Agra-Jaipur Corridor",
    serviceType: "taxi",
    serviceDetails: "Day 1 Sunrise Pick-up Delhi Airport to Agra, Swift Dzire",
    costInr: 3200,
    supplierId: "sup-1",
    supplierName: "Taj Coromandel Express Ground Taxi",
    timeLimitMin: 4,
    status: "pending"
  },
  {
    id: "req-102",
    tripId: "trip-preview-1",
    travelerName: "Dr. Anirudh Sen",
    destination: "Delhi-Agra-Jaipur Corridor",
    serviceType: "hotel",
    serviceDetails: "Heritage Premium Double Room, 2 Nights, breakfast inc.",
    costInr: 9000,
    supplierId: "sup-2",
    supplierName: "The Gateway Palace Inn (Agra)",
    timeLimitMin: 4,
    status: "pending"
  },
  {
    id: "req-103",
    tripId: "trip-preview-2",
    travelerName: "Clarissa Vance",
    destination: "Goa Coastline Corridor",
    serviceType: "hotel",
    serviceDetails: "Seaview Boutique Chalet, 3 Nights",
    costInr: 18600,
    supplierId: "sup-5",
    supplierName: "Fort Goa Heritage Inn",
    timeLimitMin: 4,
    status: "pending"
  },
  {
    id: "req-104",
    tripId: "trip-preview-3",
    travelerName: "The Gupta Family",
    destination: "Kochi-Munnar Corridor",
    serviceType: "guide",
    serviceDetails: "Full-Day Tea Estate Canopy Walk Experience",
    costInr: 1800,
    supplierId: "sup-7",
    supplierName: "Munnar Tea Hills Trekking Guides",
    timeLimitMin: 4,
    status: "pending"
  }
];

export const PITCH_SLIDES = [
  {
    id: "slide-exec",
    title: "1. Business Concept",
    subtitle: "Consolidating India's $30B Leisure Travel Corridor",
    points: [
      "AeroLocal acts as an escrow-like booking and logistics coordinator that fuses AI intake with guaranteed local-rep verification.",
      "Solves the 'last-mile blind spot' in South & Southeast Asia by pairing automated itineraries with active supplier pings.",
      "Local reps orchestrate taxi drivers, licensed tourist hosts, and heritage stays on one consolidated supply-mesh.",
      "Primary focus: Zero friction booking with instant live WhatsApp update handoff."
    ]
  },
  {
    id: "slide-market",
    title: "2. Global Market Adoption",
    subtitle: "Hyper-mobile travel spending is breaking records",
    points: [
      "According to **Sensor Tower**, mobile travel app downloads and user in-app interaction duration reached consecutive record-highs in 2024.",
      "**Business of Apps** validates that mobile travel aggregators generated over **$1 Trillion** in consumer transactional value.",
      "India's domestic and leisure corridor travel is expanding at a 14.8% CAGR, powered by mobile-first middle & premium spenders.",
      "Nontrivial TAM expansion: AeroLocal is ready to capture 1.2% of market value in launching corridors by Year 3."
    ]
  },
  {
    id: "slide-model",
    title: "3. Direct Revenue Model",
    subtitle: "Commission-commission fees plus premium concierge structures",
    points: [
      "**Pre-Negotiated Commissions**: 15% on boutique stays, 20% on licensed guides, 10% on regional long-haul cabs.",
      "**Concord Service Tier Fees**: Basic ($39 per trip), Premium ($75, live rep priority, WhatsApp integrations), White-Glove ($150, real-time reroutes & insurance).",
      "**B2B White-Label SaaS**: API access for regional luxury hotels to auto-generate verified package itineraries for high-net-worth guests."
    ]
  },
  {
    id: "slide-advantage",
    title: "4. The AeroLocal Advantage vs Competitors",
    subtitle: "Hybrid AI-Agent + Real Supply Mesh",
    points: [
      "*OTA Platforms*: Passive bookings only. No last-mile coordination. When a cab cancels, tourists are stranded.",
      "*Local Agencies*: Slow manual phone plans, zero tech scalability, opaque prices.",
      "*AeroLocal*: AI generates personalized hour-by-hour options instantly. Local reps manually accept or reroute supplies via WhatsApp API in minutes under a strict SLA system."
    ]
  }
];

export const VALUE_MATRIX = [
  { item: "Fragmented Experience", competitor: "Tourist must jump across 5 booking apps", solution: "One conversational prompt maps stay, guide, trains, and cabs." },
  { item: "Trust Deficit", competitor: "Local driver or guide fails to arrive at station", solution: "Escrow payment system; local rep immediately triggers backup driver." },
  { item: "Overwhelming Work", competitor: "Hours spent charting Indian rail tables or roads", solution: "AI models constraints. Restricts drives to daylight, builds comfort pace." }
];

export const CORE_RISKS = [
  {
    title: "Supplier No-Show/Reliability",
    rating: "High Impact - Mitigated",
    description: "Cab drivers or small guides might not honor a reservation, leaving travelers stranded.",
    mitigation: "AeroLocal escrow system releases funds only after GPS-confirmed arrival of taxi, paired with standard reserve drivers stationed at every metropolitan hub."
  },
  {
    title: "Regulatory & Payments Complexity",
    rating: "Medium Impact - Mitigated",
    description: "Diverse licenses required for transport providers and guiding teams across varying Indian state borders.",
    mitigation: "Contracts are streamlined with pre-vetted B2B transport aggregators. Unified UPI and international credit payout engine parses regional compliance dynamically."
  },
  {
    title: "Scalability with Human Backers",
    rating: "Medium Impact - Mitigated",
    description: "Requiring a customer representative per active trip could restrict exponential growth.",
    mitigation: "One city-rep monitors up to 50 active travelers using our central Hub Dashboard, resolving alerts via automated supplier-facing trigger requests."
  }
];

export const TEAM_PROFILE = [
  { name: "Rohini Deshmukh", role: "Co-Founder & CEO", origin: "Ex-Director of Strategy, MakeMyTrip", bio: "12 years scaling leisure and train-aggregation portfolios across South Asia." },
  { name: "Suresh Narayanan", role: "Head of Supplier Operations", origin: "Ex-Regional Lead, Ola Cabs Karnataka", bio: "Managed supply networks representing 12,000 partner drivers globally." },
  { name: "Tariq Mahmood", role: "Principal System Architect", origin: "IIT Delhi Alum", bio: "Pioneered real-time low-latency telemetry protocols inside regional transit grids." }
];
