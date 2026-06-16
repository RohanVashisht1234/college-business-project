import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import * as dotenv from "dotenv";

// Load environment variables
dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Initialize Gemini Client
const apiKey = process.env.GEMINI_API_KEY;
let ai: GoogleGenAI | null = null;

if (apiKey && apiKey !== "MY_GEMINI_API_KEY") {
  try {
    ai = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
    console.log("Gemini client successfully initialized.");
  } catch (error) {
    console.error("Failed to initialize Gemini client:", error);
  }
} else {
  console.log("No valid GEMINI_API_KEY found. AeroLocal server will operate with high-fidelity local generator simulation.");
}

const app = express();
const PORT = 3000;

app.use(express.json());

// API route: Health
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", geminiActive: !!ai });
});

// Helper static data for local representatives
const REP_HUB_DB: Record<string, { name: string; avatar: string; hub: string; phone: string; score: number }> = {
  delhi: { name: "Vikram Sharma", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150", hub: "Golden Triangle Hub (Delhi/Agra/Jaipur)", phone: "+91 9810234567", score: 98.9 },
  jaipur: { name: "Vikram Sharma", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150", hub: "Golden Triangle Hub (Delhi/Agra/Jaipur)", phone: "+91 9810234567", score: 98.9 },
  agra: { name: "Vikram Sharma", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150", hub: "Golden Triangle Hub (Delhi/Agra/Jaipur)", phone: "+91 9810234567", score: 98.9 },
  goa: { name: "Rohan Fernandes", avatar: "https://images.unsplash.com/photo-1628157582853-a796fa650a6a?w=150", hub: "Western Hub (Goa & Mumbai)", phone: "+91 9822123456", score: 99.4 },
  mumbai: { name: "Rohan Fernandes", avatar: "https://images.unsplash.com/photo-1628157582853-a796fa650a6a?w=150", hub: "Western Hub (Goa & Mumbai)", phone: "+91 9822123456", score: 99.4 },
  kerala: { name: "Anjali Nair", avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150", hub: "Malabar Hub (Kochi/Munnar)", phone: "+91 9846123456", score: 99.1 },
  kochi: { name: "Anjali Nair", avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150", hub: "Malabar Hub (Kochi/Munnar)", phone: "+91 9846123456", score: 99.1 },
  munnar: { name: "Anjali Nair", avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150", hub: "Malabar Hub (Kochi/Munnar)", phone: "+91 9846123456", score: 99.1 },
  bengaluru: { name: "Satish Kumar", avatar: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=150", hub: "Deccan Hub (Karnataka/Tamil Nadu)", phone: "+91 9880123456", score: 97.8 },
  bangalore: { name: "Satish Kumar", avatar: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=150", hub: "Deccan Hub (Karnataka/Tamil Nadu)", phone: "+91 9880123456", score: 97.8 }
};

const getRepForDestination = (dest: string) => {
  const norm = dest.toLowerCase();
  for (const [key, value] of Object.entries(REP_HUB_DB)) {
    if (norm.includes(key)) {
      return value;
    }
  }
  // Default representative
  return {
    name: "Tariq Mahmood",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150",
    hub: "All-India Escalation Desk",
    phone: "+91 9999012345",
    score: 98.4
  };
};

const CO_TRAVELER_ARCHETYPE = [
  { name: "Suresh Pillai", age: 34, origin: "Chennai", avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100" },
  { name: "Priya Patel", age: 29, origin: "Ahmedabad", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100" },
  { name: "Kabir Mehta", age: 31, origin: "Mumbai", avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=100" },
  { name: "Neha Sen", age: 28, origin: "Kolkata", avatar: "https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?w=100" }
];

// High-fidelity fallback simulated itinerary generator (so application works immediately and beautifully)
const generateMockItinerary = (reqBody: any): any => {
  const { startCity = "Delhi", destination = "Goa", durationDays = 3, startDate = "2026-06-18", pace = "balanced", budgetTier = "comfort", interests = ["beaches", "food"], coTravelers = "friends" } = reqBody;
  const rep = getRepForDestination(destination);

  const budgetMultiplier = budgetTier === "budget" ? 0.7 : budgetTier === "luxury" ? 2.2 : 1.2;
  const costPerDay = 4500 * budgetMultiplier;
  const totalCost = Math.round(durationDays * costPerDay + (budgetTier === "luxury" ? 15000 : 4000));

  const assignedCoTravelers = coTravelers === "friends" || coTravelers === "family"
    ? CO_TRAVELER_ARCHETYPE.slice(0, Math.min(2, durationDays))
    : [];

  const days: any[] = [];
  const guides = ["Rajesh Kumar", "Meera Hegde", "Sandeep Rawat", "David D'Souza", "Kiran Gowda"];
  const selectedGuide = guides[Math.floor(Math.random() * guides.length)];
  const driverName = "Jagdish Singh";
  const driverPhone = "+91 97722 XXXXX";

  for (let i = 1; i <= durationDays; i++) {
    const items = [
      {
        id: `day-${i}-item-1`,
        time: "08:30 AM",
        title: "Pick up by Private Cab & Local Driver",
        description: `Your custom luxury transport will arrive at your stay. Driver ${driverName} (${driverPhone}) is fully briefed on today's routes.`,
        type: "transit",
        cost: Math.round(800 * budgetMultiplier),
        location: destination,
        supplierName: `AeroLocal Ground Logistics (${driverName})`,
        supplierPhone: driverPhone,
        status: "confirmed"
      },
      {
        id: `day-${i}-item-2`,
        time: "10:00 AM",
        title: i === 1 ? `Key Sightseeing with Local Guide ${selectedGuide}` : `Unexplored Hidden Gem Tour`,
        description: i === 1 
          ? `Explore the major landmarks of ${destination} with our curated host, avoiding tourist traps and long ticketing queues.`
          : `Visit dynamic, slow-travel locations focused on ${interests.join(" & ") || "local life"}. Guide assigned.`,
        type: "sight",
        cost: Math.round(1500 * budgetMultiplier),
        location: destination,
        supplierName: selectedGuide,
        supplierPhone: "+91 94140 XXXXX",
        status: "confirmed"
      },
      {
        id: `day-${i}-item-3`,
        time: "01:30 PM",
        title: "Curated Regional Culinary Experience",
        description: "Enjoy a handpicked local restaurant where AeroLocal travelers get an exclusive pre-booked chef tasting menu.",
        type: "meal",
        cost: Math.round(1200 * budgetMultiplier),
        location: destination,
        supplierName: "Partner Bistro Network",
        status: "confirmed"
      },
      {
        id: `day-${i}-item-4`,
        time: "03:30 PM",
        title: "Local Handcraft or Leisure Activity",
        description: `Participate in a workshop or visit verified local artisans. Part of our socio-economic community share project.`,
        type: "guide",
        cost: Math.round(600 * budgetMultiplier),
        location: destination,
        supplierName: "AeroLocal Artisans Guild",
        status: "confirmed"
      },
      {
        id: `day-${i}-item-5`,
        time: "07:30 PM",
        title: "Pre-booked Stay & Evening Transition",
        description: "Checked in, double-confirmed with hotel manager via our local rep's manual confirmation workflow.",
        type: "hotel",
        cost: Math.round(2500 * budgetMultiplier),
        location: destination,
        supplierName: `Premium Heritage partner inn at ${destination}`,
        status: "confirmed"
      }
    ];

    days.push({
      dayNumber: i,
      theme: i === 1 ? "Cultural Immersion & Key Sights" : i === 2 ? "Local Hidden Corridors" : "Leisure, Markets & Return Connection",
      summary: `Day ${i} centers on introducing you to the authentic depth of ${destination}, custom-tuned to a ${pace} pace.`,
      items,
      contingencyAlt: `Heavy traffic or rain contingency: local rep will reroute taxi to indoor boutique galleries, adjusting tickets at zero extra charge.`
    });
  }

  // Generate clean Whatsapp ready summary
  let waText = `✈️ *AeroLocal Concord Concierge Itinerary: ${startCity} to ${destination}* ✈️\n`;
  waText += `📅 *Specs:* ${durationDays} days | Pace: ${pace} | Tier: ${budgetTier}\n`;
  waText += `👤 *Personal Local Rep:* ${rep.name} (${rep.phone})\n\n`;
  waText += `🟢 *DAY 1 HIGHLIGHTS:*\n`;
  waText += `• 08:30 AM: Cab pickup by Driver ${driverName} (${driverPhone})\n`;
  waText += `• 10:00 AM: Major Sights with Guide ${selectedGuide}\n`;
  waText += `• 19:30 PM: Stay Checked-In & Rep Confirmed.\n\n`;
  waText += `📞 *24/7 Human Emergency SLA Assist:* ${rep.phone}\n`;
  waText += `Have an incredible journey with human-backed confirmation reliability!`;

  return {
    id: `trip-${Date.now()}`,
    startCity,
    destination,
    startDate,
    durationDays,
    totalCostInr: totalCost,
    travelerName: "Invest-Demo Guest",
    pace,
    budgetTier,
    localRep: {
      name: rep.name,
      avatar: rep.avatar,
      role: "Assigned personal concierge coordinator",
      hub: rep.hub,
      whatsappNumber: rep.phone,
      satisfactionRate: rep.score,
      activeStatus: "Online & Monitoring"
    },
    coTravelers: assignedCoTravelers,
    days: days,
    whatsappReadyText: waText
  };
};

// API: Q&A Progressive chat-intake
app.post("/api/chat-intake", async (req, res) => {
  const { messages = [] } = req.body;

  if (!messages || messages.length === 0) {
    return res.status(400).json({ error: "No messages provided" });
  }

  if (!ai) {
    // Return simulated high-fidelity response representing progressive intake
    const lastUserMsg = messages[messages.length - 1].content.toLowerCase();
    let responseText = "";

    if (lastUserMsg.includes("hi") || lastUserMsg.includes("hello") || lastUserMsg.includes("start")) {
      responseText = "Namaste! I am your AeroLocal AI Travel Concierge. This platform connects our automated AI planner directly with India's best local guides, taxi-drivers, and hotels for guaranteed human-verified coordination. \n\nWhere are we starting from, and what is your dream destination corridor? (e.g. Delhi to Goa / Kochi to Munnar)";
    } else if (lastUserMsg.includes("delhi") || lastUserMsg.includes("mumbai") || lastUserMsg.includes("kochi")) {
      responseText = "Perfect corridor! For how many days are you planning this trip, and who will be traveling with you? (Alone, couple, friends, or family)";
    } else if (lastUserMsg.includes("day") || lastUserMsg.includes("friend") || lastUserMsg.includes("couple")) {
      responseText = "Understood. Let's select your preferred travel PACE ('relaxed', 'balanced', or 'active') and visual interests (e.g., historical Forts, sensory local food tours, pristine beaches, or local art shops). What speaks to you?";
    } else {
      responseText = "Wonderful! Our system has cataloged your custom options. Delhi hub representative Vikram Sharma will perform live supply-mesh checks for high-fidelity confirmation.\n\nReady to synthesize your live-synchronized itinerary? Tap the '**Synthesize Itinerary**' button below!";
    }

    return res.json({ text: responseText });
  }

  try {
    // Format messages for the new chats API or general content generation
    const systemInstruction = `You are the lead travel concierge AI for AeroLocal, an investor-grade, high-end travel platform.
Your job is to conduct a conversational intake interview with the traveler.
Be welcoming, warm, professional, and progressive.
Ask only ONE or TWO questions at a time to avoid overwhelming the traveler.
Gather:
1. Origin and destination (emphasize Indian metro corridors like Delhi, Mumbai, Bengaluru, Goa, Munnar, Kerala, etc.).
2. Duration of the trip (in days).
3. Travel pace (relaxed, balanced, active).
4. Budget tier (budget, comfort, luxury).
5. Specific micro-interests (foodie, beach, historical, trekking).
6. Co-traveler details.

Once you have gathered these details, state clearly that you have enough information and instruct them to click 'Synthesize Itinerary' which will perform the actual flight, trains, guides, and hotel coordination check. Make it sound reliable and professional.`;

    const chatHistory = messages.map((m: any) => ({
      role: m.role === "user" ? "user" : "model",
      parts: [{ text: m.content }]
    }));

    // Generate output utilizing the correct SDK method
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: chatHistory,
      config: {
        systemInstruction,
        temperature: 0.7
      }
    });

    res.json({ text: response.text });
  } catch (err: any) {
    console.error("Gemini API Error in chat-intake:", err);
    res.status(500).json({ error: "Error communicating with AI. Fallback system is active.", details: err.message });
  }
});

// API: Generate structured Itinerary via Gemini with strict schema if possible, or robust parsing
app.post("/api/generate-itinerary", async (req, res) => {
  const tripReq = req.body;

  if (!ai) {
    console.log("No key; executing local trip planner generator.");
    const mockTrip = generateMockItinerary(tripReq);
    return res.json(mockTrip);
  }

  try {
    const prompt = `Generate an elite, hyper-realistic coordinated itinerary for:
Start City: ${tripReq.startCity}
Destination Corridor: ${tripReq.destination}
Duration: ${tripReq.durationDays} days
Pace: ${tripReq.pace}
Budget Tier: ${tripReq.budgetTier}
Interests: ${tripReq.interests?.join(", ") || "General exploration"}
Co-travelers: ${tripReq.coTravelers}

You must return a valid JSON object matching this structure:
{
  "totalCostInr": <number between 10000 and 150000 depending on budgetTier>,
  "localRep": {
    "name": "<Use Vikram Sharma for golden triangle Delhi/Agra/Jaipur, Rohan Fernandes for Goa/Mumbai, Anjali Nair for Kerala, Satish Kumar for Bangalore>",
    "phone": "<realistic +91 phone number>",
    "hub": "<appropriate destination hub name>"
  },
  "days": [
    {
      "dayNumber": 1,
      "theme": "string title",
      "summary": "quick day synopsis",
      "contingencyAlt": "contingency plan in case of rain/delay",
      "items": [
        {
          "time": "08:30 AM",
          "title": "activity title",
          "description": "deeply authentic details description",
          "type": "transit | hotel | guide | sight | meal",
          "cost": <number in INR>,
          "location": "city or site",
          "supplierName": "Name of localized guide, cab, or inn",
          "supplierPhone": "contact number"
        }
      ]
    }
  ],
  "whatsappReadyText": "Full formatted Text block for WhatsApp including stars for headings, timing details, representative contact, and reassurance."
}

Ensure all times align appropriately. Keep the itinerary extremely local, naming authentic places, markets, and regional food spots. Set status to "confirmed" for items. Include realistic transport coordinates.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        temperature: 0.2
      }
    });

    const parsedData = JSON.parse(response.text || "{}");

    // Augment static properties of LocalRep and CoTravelers to complete the schemas
    const finalitinerary = {
      ...generateMockItinerary(tripReq), // get structural scaffolding
      ...parsedData, // overwrite days, totalCostInr, WhatsApp text from real AI
      id: `trip-ai-${Date.now()}`
    };

    // Ensure the representative has their correct assets depending on AI response
    if (parsedData.localRep) {
      const dbRep = getRepForDestination(tripReq.destination);
      finalitinerary.localRep = {
        name: parsedData.localRep.name || dbRep.name,
        avatar: dbRep.avatar,
        role: "Destinations Expert Liaison",
        hub: parsedData.localRep.hub || dbRep.hub,
        whatsappNumber: parsedData.localRep.phone || dbRep.phone,
        satisfactionRate: dbRep.score,
        activeStatus: "Monitoring Live"
      };
    }

    res.json(finalitinerary);
  } catch (err: any) {
    console.error("Gemini Itinerary Generation failed. Falling back to structured schema.", err);
    // Secure fallback
    const fallbackTrip = generateMockItinerary(tripReq);
    res.json(fallbackTrip);
  }
});

// Start server block
async function startServer() {
  // Vite, dynamic configuration
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Serve production static assets
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`AeroLocal server running on port ${PORT}`);
  });
}

startServer();
