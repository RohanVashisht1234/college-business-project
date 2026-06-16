import { useState, useRef, useEffect } from "react";
import { TripRequest, TripItinerary } from "../types";
import { DESTINATION_STATIONS, CORRIDOR_PRESETS } from "../data";
import { Compass, Send, Sparkles, Check, HelpCircle, ArrowRight, RefreshCw, Calendar, Users, Briefcase } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface IntakeChatProps {
  onItineraryGenerated: (itinerary: TripItinerary) => void;
  isLoading: boolean;
  setIsLoading: (val: boolean) => void;
}

export default function IntakeChat({ onItineraryGenerated, isLoading, setIsLoading }: IntakeChatProps) {
  const [messages, setMessages] = useState<{ id: string; sender: "user" | "assistant"; text: string }[]>([
    {
      id: "welcome",
      sender: "assistant",
      text: "Namaste! I am your AeroLocal AI Travel Concierge. We coordinate with local rep layers, train bookings, licensed regional guides, and heritage private stay suppliers to secure guaranteed travel itineraries. Where are we starting from, and where do you wish to travel?"
    }
  ]);
  const [inputText, setInputText] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  // Manual variables state
  const [startCity, setStartCity] = useState("Delhi");
  const [destination, setDestination] = useState("Delhi-Agra-Jaipur Corridor");
  const [durationDays, setDurationDays] = useState(3);
  const [startDate, setStartDate] = useState("2026-06-18");
  const [pace, setPace] = useState("balanced");
  const [budgetTier, setBudgetTier] = useState("comfort");
  const [interests, setInterests] = useState<string[]>(["historical Sights", "foodie tour"]);
  const [coTravelers, setCoTravelers] = useState("couple");
  const [travelerName, setTravelerName] = useState("Enter Username");

  const [simulationStep, setSimulationStep] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  // Apply one of the ready corridor shortcuts
  const selectPreset = (preset: typeof CORRIDOR_PRESETS[0]) => {
    setStartCity(preset.startCity);
    setDestination(preset.destination);
    setDurationDays(preset.durationDays);
    setPace(preset.pace);
    setBudgetTier(preset.budgetTier);
    setInterests(preset.interests);
    setCoTravelers(preset.coTravelers);

    setMessages(prev => [
      ...prev,
      {
        id: `preset-select-${Date.now()}`,
        sender: "user",
        text: `Apply preset corridor: ${preset.title}`
      },
      {
        id: `preset-ack-${Date.now()}`,
        sender: "assistant",
        text: `Excellent choice! Selected the ${preset.title}. All parameters have been mapped into the reservation panel. Click the '**Synthesize Coordinated Itinerary**' button to build your live-vetted itinerary immediately!`
      }
    ]);
  };

  // Chat Submission to API
  const handleSendMessage = async () => {
    if (!inputText.trim()) return;
    const userText = inputText;
    setInputText("");

    const newMsgs = [
      ...messages,
      { id: `user-${Date.now()}`, sender: "user" as const, text: userText }
    ];
    setMessages(newMsgs);
    setIsTyping(true);

    try {
      const response = await fetch("/api/chat-intake", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: newMsgs.map(m => ({
            role: m.sender === "user" ? "user" : "model",
            content: m.text
          }))
        })
      });

      const data = await response.json();
      if (response.ok) {
        setMessages(prev => [
          ...prev,
          { id: `assist-${Date.now()}`, sender: "assistant" as const, text: data.text }
        ]);

        // Attempt basic heuristic mapping from AI chats to manual parameters if matching keywords
        const lower = userText.toLowerCase();
        if (lower.includes("goa")) setDestination("Goa Coastline Corridor");
        if (lower.includes("kerala") || lower.includes("kochi") || lower.includes("munnar")) setDestination("Kochi-Munnar Corridor");
        if (lower.includes("jaipur")) setDestination("Jaipur Corridor");
        if (lower.includes("delhi")) setStartCity("Delhi");
        if (lower.includes("mumbai")) setStartCity("Mumbai");
        if (lower.includes("budget")) setBudgetTier("budget");
        if (lower.includes("luxury")) setBudgetTier("luxury");
        if (lower.includes("relaxed") || lower.includes("slow")) setPace("relaxed");
        if (lower.includes("active") || lower.includes("fast")) setPace("active");
        if (lower.includes("alone") || lower.includes("solo")) setCoTravelers("alone");
        if (lower.includes("family")) setCoTravelers("family");
        if (lower.includes("friend")) setCoTravelers("friends");
      } else {
        setMessages(prev => [
          ...prev,
          { id: `assist-err-${Date.now()}`, sender: "assistant" as const, text: "I apologize, our localized server is undergoing routing tests. Please proceed using the parameters configuration board to generate your verified tour!" }
        ]);
      }
    } catch (err) {
      setMessages(prev => [
        ...prev,
        { id: `assist-err-${Date.now()}`, sender: "assistant" as const, text: "Connectivity hiccup. I am active locally. Please utilize the Reservation Controls below to synthesize your travel corridor." }
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  // Core Orchestration Engine Trigger (Intake State API)
  const triggerSynthesis = async () => {
    setIsLoading(true);
    setSimulationStep(1);

    // Simulated status updates representing the backend pings to suppliers
    const intervals = [
      { msg: "Connecting to regional Hub rep, mapping local escrow rails...", duration: 1500 },
      { msg: "Pinging certified local taxi operators in destination corridor...", duration: 1600 },
      { msg: "Checking room availability with manual-manager hotels...", duration: 1800 },
      { msg: "Vetting licensed regional tourist guides for assigned calendar spots...", duration: 1500 },
      { msg: "Synthesizing localized 24/7 emergency dispatch routes...", duration: 1400 }
    ];

    let currentStep = 1;
    const runSimulationSteps = (index: number) => {
      if (index >= intervals.length) {
        completeAllVetting();
        return;
      }
      setTimeout(() => {
        setSimulationStep(index + 2);
        runSimulationSteps(index + 1);
      }, intervals[index].duration);
    };

    runSimulationSteps(0);
  };

  const completeAllVetting = async () => {
    try {
      const payload: TripRequest & { travelerName: string } = {
        startCity,
        destination,
        durationDays,
        startDate,
        pace,
        budgetTier,
        interests,
        coTravelers,
        travelerName
      };

      const res = await fetch("/api/generate-itinerary", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      if (res.ok) {
        const fullItinerary: TripItinerary = await res.json();
        // Force traveler name to match user input
        fullItinerary.travelerName = travelerName;
        onItineraryGenerated(fullItinerary);
      } else {
        throw new Error("Failed server synthesis call");
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
      setSimulationStep(0);
    }
  };

  const handleInterestToggle = (interest: string) => {
    setInterests(prev =>
      prev.includes(interest) ? prev.filter(i => i !== interest) : [...prev, interest]
    );
  };

  return (
    <div id="traveler-app-view" className="grid grid-cols-1 xl:grid-cols-12 gap-8 font-sans">
      {/* LEFT: Live Interactive conversational intake */}
      <div className="xl:col-span-7 flex flex-col space-y-6">
        <div className="bg-[#111] border border-[#222] rounded-2xl p-4 sm:p-6 flex flex-col justify-between min-h-[480px] shadow-lg">
          <div>
            <div className="flex items-center space-x-2 border-b border-[#222] pb-3 mb-4">
              <Sparkles className="w-5 h-5 text-brand-gold animate-pulse" />
              <h3 className="font-serif font-bold text-white text-base italic">AeroLocal Concord AI Agent</h3>
              <span className="text-[10px] font-mono uppercase bg-[#1a1a1a] text-brand-gold border border-brand-border-light font-bold px-2 py-0.5 rounded ml-auto">
                24/7 ESCROW COORD
              </span>
            </div>

            {/* Chat Display */}
            <div className="space-y-4 max-h-[300px] overflow-y-auto pr-2" style={{ scrollbarWidth: "thin" }}>
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"} items-end space-x-2`}
                >
                  {msg.sender === "assistant" && (
                    <div className="w-6 h-6 rounded-full bg-black border border-brand-border-light text-brand-gold flex items-center justify-center text-[10px] font-serif font-bold shrink-0">
                      AL
                    </div>
                  )}
                  <div
                    className={`max-w-[85%] text-xs sm:text-sm p-3.5 rounded-2xl ${
                      msg.sender === "user"
                        ? "bg-brand-gold text-black font-semibold rounded-br-none shadow-md"
                        : "bg-[#181818] border border-[#262626] text-[#e0e0e0] rounded-bl-none shadow-sm"
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex justify-start items-center space-x-2">
                  <div className="w-6 h-6 rounded-full bg-black border border-brand-border-light text-brand-gold flex items-center justify-center text-[10px] font-serif font-bold">
                    AL
                  </div>
                  <div className="bg-[#151515] border border-[#222] px-4 py-2.5 rounded-2xl rounded-bl-none shadow-sm text-xs text-[#888] font-mono flex items-center space-x-2">
                    <span className="animate-bounce">●</span>
                    <span className="animate-bounce" style={{ animationDelay: "0.2s" }}>●</span>
                    <span className="animate-bounce" style={{ animationDelay: "0.4s" }}>●</span>
                    <span className="text-[10px]">AeroLocal matches local supplies...</span>
                  </div>
                </div>
              )}
              <div ref={scrollRef} />
            </div>
          </div>

          {/* Chat interaction input */}
          <div className="mt-5 pt-4 border-t border-[#222]">
            <div className="flex items-center space-x-2">
              <input
                id="chat-user-input"
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
                placeholder="Reply with start city, destination, dates or interests..."
                className="flex-1 bg-brand-dark border border-[#333] text-white placeholder-neutral-600 rounded-xl px-4 py-3 text-sm focus:outline-hidden focus:border-brand-gold/60 focus:ring-1 focus:ring-brand-gold/25"
              />
              <button
                id="chat-send-btn"
                onClick={handleSendMessage}
                className="p-3 bg-brand-gold text-black hover:bg-[#b08e4d] font-bold rounded-xl transition cursor-pointer"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Quick Corridor Presets shortcuts */}
        <div className="space-y-3">
          <span className="text-[11px] font-mono tracking-widest text-[#555] font-semibold uppercase block">
            PRE-VENTILATED CORRIDOR SHORTCUTS (ONE-TAP FLUID SYNTHESIS)
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {CORRIDOR_PRESETS.map((preset, idx) => (
              <button
                id={`preset-btn-${idx}`}
                key={idx}
                onClick={() => selectPreset(preset)}
                className="p-4 bg-[#111] hover:bg-[#161616] border border-[#222] text-left rounded-xl transition shadow-md hover:border-[#333] cursor-pointer"
              >
                <div className="flex items-center space-x-1.5 mb-1.5">
                  <Compass className="w-4 h-4 text-brand-gold" />
                  <span className="text-xs font-mono text-[#666] uppercase font-semibold">PRESET {idx + 1}</span>
                </div>
                <strong className="text-sm font-semibold text-white block font-serif italic line-clamp-1">{preset.title}</strong>
                <span className="text-xs text-[#888] block mt-1">Ready for supply-ack checklist routing</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* RIGHT: Manual Travel Reservation Control Panel */}
      <div className="xl:col-span-5 space-y-6">
        <div className="bg-[#111] border border-[#222] p-6 rounded-2xl shadow-xl">
          <div className="flex items-center space-x-2 border-b border-[#222] pb-3 mb-4">
            <Briefcase className="w-5 h-5 text-brand-gold" />
            <h4 className="font-serif font-bold text-white text-base italic">Travel Reservation Panel</h4>
          </div>

          <div className="space-y-4 text-xs sm:text-sm">
            {/* Traveler Name & Start Date Grid */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-[11px] font-mono font-semibold text-[#888] block uppercase mb-1">Traveler Name</label>
                <input
                  id="param-traveler-name"
                  type="text"
                  value={travelerName}
                  onChange={(e) => setTravelerName(e.target.value)}
                  placeholder="Enter Username"
                  className="w-full bg-brand-dark border border-[#333] rounded-lg px-3 py-2 text-white font-sans focus:outline-hidden focus:border-brand-gold/60 focus:ring-1 focus:ring-brand-gold/25"
                />
              </div>
              <div>
                <label className="text-[11px] font-mono font-semibold text-[#888] block uppercase mb-1">Start Date</label>
                <input
                  id="param-start-date"
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="w-full bg-brand-dark border border-[#333] rounded-lg px-3 py-2 text-white text-xs font-mono focus:outline-hidden focus:border-brand-gold/60 focus:ring-1 focus:ring-brand-gold/25"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {/* Start Location */}
              <div>
                <label className="text-[11px] font-mono font-semibold text-[#888] block uppercase mb-1">Starting point</label>
                <input
                  id="param-start-city"
                  type="text"
                  value={startCity}
                  onChange={(e) => setStartCity(e.target.value)}
                  placeholder="e.g. Delhi"
                  className="w-full bg-brand-dark border border-[#333] rounded-lg px-3 py-2 text-white focus:outline-hidden focus:border-brand-gold/60 focus:ring-1 focus:ring-brand-gold/25"
                />
              </div>

              {/* Destination Station */}
              <div>
                <label className="text-[11px] font-mono font-semibold text-[#888] block uppercase mb-1">Destination corridor</label>
                <select
                  id="param-destination"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  className="w-full bg-brand-dark border border-[#333] rounded-lg px-3 py-2 text-white text-xs focus:outline-hidden focus:border-brand-gold/60 focus:ring-1 focus:ring-brand-gold/25"
                >
                  {DESTINATION_STATIONS.map((st) => (
                    <option key={st.id} value={st.name} className="bg-[#111] text-white">
                      {st.name} ({st.code}) - {st.region}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {/* Duration Days */}
              <div>
                <label className="text-[11px] font-mono font-semibold text-[#888] block uppercase mb-1">Duration Days</label>
                <input
                  id="param-duration"
                  type="number"
                  min="2"
                  max="14"
                  value={durationDays}
                  onChange={(e) => setDurationDays(Number(e.target.value))}
                  className="w-full bg-brand-dark border border-[#333] rounded-lg px-3 py-2 text-white focus:outline-hidden focus:border-brand-gold/60 focus:ring-1 focus:ring-brand-gold/25"
                />
              </div>

              {/* Budget tier */}
              <div>
                <label className="text-[11px] font-mono font-semibold text-[#888] block uppercase mb-1">Comfort Tier</label>
                <select
                  id="param-budget"
                  value={budgetTier}
                  onChange={(e) => setBudgetTier(e.target.value)}
                  className="w-full bg-brand-dark border border-[#333] rounded-lg px-3 py-2 text-white text-xs focus:outline-hidden focus:border-brand-gold/60 focus:ring-1 focus:ring-brand-gold/25"
                >
                  <option value="budget" className="bg-[#111] text-white">Budget (Backpacker Escorts)</option>
                  <option value="comfort" className="bg-[#111] text-white">Comfort (Standard Deluxe AC Cabs)</option>
                  <option value="luxury" className="bg-[#111] text-white">Luxury (Heritage Hotels & Escrows)</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {/* Pace Selection */}
              <div>
                <label className="text-[11px] font-mono font-semibold text-[#888] block uppercase mb-1">Touring Pace</label>
                <div className="flex space-x-1 bg-brand-dark border border-[#333] p-1 rounded-lg">
                  {["relaxed", "balanced", "active"].map((p) => (
                    <button
                      id={`pace-tab-${p}`}
                      key={p}
                      type="button"
                      onClick={() => setPace(p)}
                      className={`flex-1 text-center py-1 text-[11px] font-bold uppercase font-mono rounded-md transition cursor-pointer ${
                        pace === p ? "bg-brand-gold text-black shadow-xs" : "text-[#888] hover:text-white"
                      }`}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>

              {/* Passenger layout */}
              <div>
                <label className="text-[11px] font-mono font-semibold text-[#888] block uppercase mb-1">Group Setup</label>
                <select
                  id="param-travelers"
                  value={coTravelers}
                  onChange={(e) => setCoTravelers(e.target.value)}
                  className="w-full bg-brand-dark border border-[#333] rounded-lg px-3 py-2 text-white text-xs focus:outline-hidden focus:border-brand-gold/60 focus:ring-1 focus:ring-brand-gold/25"
                >
                  <option value="alone" className="bg-[#111] text-white">Going Solo</option>
                  <option value="couple" className="bg-[#111] text-white">Travelling Couple</option>
                  <option value="friends" className="bg-[#111] text-white">Friends Squad</option>
                  <option value="family" className="bg-[#111] text-white">Family Circle</option>
                </select>
              </div>
            </div>

            {/* Interest categories checklist */}
            <div>
              <label className="text-[11px] font-mono font-semibold text-[#888] block uppercase mb-1.5">Micro Interests</label>
              <div className="flex flex-wrap gap-1.5 font-sans">
                {["historical Sights", "foodie tour", "beaches", "tea plantations", "nature trails", "handicrafts", "adventure"].map((interest) => {
                  const active = interests.includes(interest);
                  return (
                    <button
                      id={`interest-tag-${interest.replace(" ", "-")}`}
                      key={interest}
                      type="button"
                      onClick={() => handleInterestToggle(interest)}
                      className={`px-3 py-1 text-[11px] font-bold border rounded-full transition cursor-pointer ${
                        active
                          ? "bg-[#252016] border-brand-gold text-brand-gold"
                          : "bg-brand-dark text-[#ccc] border-[#222] hover:border-[#333]"
                      }`}
                    >
                      {interest}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Action dispatch button */}
            <div className="pt-3 font-sans">
              <button
                id="synthesize-itinerary-btn"
                onClick={triggerSynthesis}
                disabled={isLoading}
                className="w-full bg-brand-gold text-black font-display font-black flex items-center justify-center space-x-2 py-3.5 rounded-xl text-base transition hover:bg-[#b08e4d] border border-brand-gold disabled:opacity-20 select-none cursor-pointer"
              >
                {isLoading ? (
                  <>
                    <RefreshCw className="w-5 h-5 animate-spin text-black shrink-0" />
                    <span>Rerouting Supplier Escrows...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5 text-black shrink-0" />
                    <span>Synthesize Coordinated Itinerary</span>
                    <ArrowRight className="w-4 h-4 ml-1 text-black" />
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Dynamic routing loading indicators for escrow verification */}
        <AnimatePresence>
          {simulationStep > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="bg-[#111] text-white rounded-xl p-5 space-y-4 border border-brand-gold/30 shadow-2xl"
            >
              <div className="flex items-center space-x-2">
                <RefreshCw className="w-4 h-4 text-brand-gold animate-spin" />
                <span className="text-xs font-mono text-[#888] uppercase tracking-widest font-bold">SUPPLIER VERIFICATION ACTIVE</span>
              </div>

              <div className="space-y-2">
                {[
                  "Hub mapped & secure escrow channels allocated...",
                  "Licensed private transport partners querying availability...",
                  "Partner Heritage Guesthouses verifying double room ACK...",
                  "Local Regional Specialist guide booked on scheduled calendar...",
                  "Readying personal support rep link & WhatsApp template output..."
                ].map((txt, index) => {
                  const stepNum = index + 1;
                  const isDone = simulationStep > stepNum;
                  const isActive = simulationStep === stepNum;
                  return (
                    <div
                      key={index}
                      className={`text-xs flex items-center justify-between p-2 rounded ${
                        isDone
                          ? "bg-[#0f2115] text-[#4ade80] border border-[#166534]"
                          : isActive
                          ? "bg-brand-dark border border-[#333] text-white animate-pulse"
                          : "text-[#555] opacity-45"
                      }`}
                    >
                      <span>{txt}</span>
                      {isDone ? (
                        <Check className="w-3.5 h-3.5 text-[#4ade80] shrink-0" />
                      ) : isActive ? (
                        <span className="text-[10px] text-brand-gold font-mono font-semibold animate-pulse">Pinging...</span>
                      ) : null}
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
