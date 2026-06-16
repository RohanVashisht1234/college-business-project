import { useState, useRef, useEffect } from "react";
import { TripItinerary, ItineraryItem, SupportMessage } from "../types";
import {
  Compass, Map, PhoneCall, Copy, Check, MessageSquare, AlertCircle, Share2,
  BellRing, Navigation, HelpCircle, FileText, ArrowLeft, Send, Users, ChevronRight, CheckCircle, Smartphone
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface PassengerViewProps {
  itinerary: TripItinerary;
  onBackToPlanner: () => void;
}

export default function PassengerView({ itinerary, onBackToPlanner }: PassengerViewProps) {
  const [activeDay, setActiveDay] = useState(1);
  const [notificationLog, setNotificationLog] = useState<{ id: string; msg: string; time: string }[]>([
    { id: "noti-init", msg: "AeroLocal automated flight/train sync is online.", time: "08:00 AM" }
  ]);
  const [activeNotification, setActiveNotification] = useState<string | null>(null);

  // Chat with Representative State
  const [supportChat, setSupportChat] = useState<SupportMessage[]>([
    { id: "msg-1", sender: "rep", senderName: itinerary.localRep.name, text: `Hello! I am your designated Delhi hub coordinator. I have personally phoned your driver ${itinerary.days[0].items[0].supplierName?.split("(").slice(-1)[0]?.replace(")", "") || "Jagdish"} and reviewed your hotel checklist. How can I facilitate your arrival?`, timestamp: "08:15 AM" }
  ]);
  const [supportInputText, setSupportInputText] = useState("");
  const [copysuccess, setCopysuccess] = useState(false);

  const notificationsEndRef = useRef<HTMLDivElement>(null);
  const chatScrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatScrollRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [supportChat]);

  // Copy WhatsApp Ready String
  const copyWhatsappText = () => {
    navigator.clipboard.writeText(itinerary.whatsappReadyText);
    setCopysuccess(true);
    setTimeout(() => setCopysuccess(false), 2000);
  };

  // Dispatch Simulated Incident Triggers
  const handleTriggerSimulatedNotification = (type: 'taxi' | 'guide' | 'contingency' | 'hotel') => {
    let msgText = "";
    if (type === 'taxi') {
      msgText = `Your designated private cab (driver: Jagdish Singh, Maruti Swift Silver) has registered GPS coordinate check-in at your origin. Live coordination confirmed.`;
    } else if (type === 'guide') {
      msgText = `Your certified curator guide ${itinerary.days[0].items[1].supplierName || "Rajesh Kumar"} has checked present at Agra Taj Gate 2. Tickets pre-vanned.`;
    } else if (type === 'hotel') {
      msgText = `Stay Manager Amit checked in. Room keys assigned. Local rep verified double-room AC configuration.`;
    } else if (type === 'contingency') {
      msgText = `Weather warning in destination district. AeroLocal automated redirection: adjusted outdoor strolls to private indoor gallery tea room. Drivers coordinated.`;
    }

    const t = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const newNoti = { id: `noti-${Date.now()}`, msg: msgText, time: t };

    setNotificationLog(prev => [newNoti, ...prev]);
    setActiveNotification(msgText);
    setTimeout(() => setActiveNotification(null), 6000);
  };

  // Support Chat reply generation
  const handleSendSupportMessage = () => {
    if (!supportInputText.trim()) return;

    const userMsg: SupportMessage = {
      id: `msg-u-${Date.now()}`,
      sender: "client",
      senderName: itinerary.travelerName,
      text: supportInputText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setSupportChat(prev => [...prev, userMsg]);
    const inputSnapshot = supportInputText.toLowerCase();
    setSupportInputText("");

    setTimeout(() => {
      let repReplyText = "";
      if (inputSnapshot.includes("train") || inputSnapshot.includes("pnr") || inputSnapshot.includes("ticket")) {
        repReplyText = `Evaluating PNR grid right now. I have escalated this with our rail aggregator desk. Connecting backup cab in case of delays. Tracking for you!`;
      } else if (inputSnapshot.includes("taxi") || inputSnapshot.includes("driver") || inputSnapshot.includes("cab")) {
        repReplyText = `Just spoke directly to driver Jagdish. He is currently 4 minutes away from your courtyard. Standard AC cabin setup confirmed.`;
      } else if (inputSnapshot.includes("hotel") || inputSnapshot.includes("check")) {
        repReplyText = `Hotel lobby reports rooms are ready. Checking for late check-out waiver permissions. I will override pricing adjustments.`;
      } else {
        repReplyText = `Received your note! I am actively coordinating on this with our on-the-ground local suppliers. Rest peaceful, I have full human backup locked.`;
      }

      setSupportChat(prev => [
        ...prev,
        {
          id: `msg-rep-${Date.now()}`,
          sender: "rep",
          senderName: itinerary.localRep.name,
          text: repReplyText,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    }, 1500);
  };

  return (
    <div id="passenger-active-trip" className="grid grid-cols-1 xl:grid-cols-12 gap-8 font-sans">
      {/* Top action row */}
      <div className="xl:col-span-12 flex flex-col sm:flex-row sm:items-center justify-between border-b border-[#222] pb-4 mb-4 gap-4">
        <div>
          <button
            id="back-to-planner-btn"
            onClick={onBackToPlanner}
            className="text-xs font-mono font-bold text-brand-gold hover:text-[#b08e4d] flex items-center space-x-1.5 cursor-pointer pb-2 sm:pb-0"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>PLAN ANOTHER ADVENTURE</span>
          </button>
          <h2 className="text-2xl sm:text-3xl font-serif font-black italic text-white mt-1">
            Trip to {itinerary.destination}
          </h2>
          <p className="text-xs text-[#888] font-mono mt-1 uppercase">
            Trip ID: {itinerary.id} | Traveler: <strong className="text-brand-gold">{itinerary.travelerName}</strong> | {itinerary.durationDays} Days | {itinerary.pace} Pace
          </p>
        </div>

        {/* Live notification triggers for test demo and valuation */}
        <div className="bg-[#1c170f] rounded-xl p-3 border border-brand-gold/25 flex flex-col sm:flex-row items-start sm:items-center gap-3">
          <div className="flex items-center space-x-2">
            <Smartphone className="w-4 h-4 text-brand-gold shrink-0" />
            <span className="text-xs font-mono font-bold text-brand-gold whitespace-nowrap">SIMULATE ACTIVE IN-TRIP NOTIFICATION</span>
          </div>
          <div className="flex flex-wrap gap-1.5 font-mono">
            <button
              id="trigger-taxi-btn"
              onClick={() => handleTriggerSimulatedNotification('taxi')}
              className="px-2 py-1 text-[10px] uppercase font-semibold bg-[#111] border border-[#333] rounded text-[#ccc] hover:bg-brand-gold hover:text-black transition cursor-pointer"
            >
              Cab Pickup
            </button>
            <button
              id="trigger-guide-btn"
              onClick={() => handleTriggerSimulatedNotification('guide')}
              className="px-2 py-1 text-[10px] uppercase font-semibold bg-[#111] border border-[#333] rounded text-[#ccc] hover:bg-brand-gold hover:text-black transition cursor-pointer"
            >
              Guide Checked
            </button>
            <button
              id="trigger-hotel-btn"
              onClick={() => handleTriggerSimulatedNotification('hotel')}
              className="px-2 py-1 text-[10px] uppercase font-semibold bg-[#111] border border-[#333] rounded text-[#ccc] hover:bg-brand-gold hover:text-black transition cursor-pointer"
            >
              Inn Room Keys
            </button>
            <button
              id="trigger-contingency-btn"
              onClick={() => handleTriggerSimulatedNotification('contingency')}
              className="px-2 py-1 text-[10px] uppercase font-semibold bg-red-950/40 border border-red-900 rounded text-red-400 hover:bg-red-950 transition cursor-pointer"
            >
              Rerout Plan
            </button>
          </div>
        </div>
      </div>

      {/* Floating Active simulated notification balloon */}
      <AnimatePresence>
        {activeNotification && (
          <motion.div
            initial={{ opacity: 0, y: -20, x: "-50%" }}
            animate={{ opacity: 1, y: 0, x: "-50%" }}
            exit={{ opacity: 0, y: -20, x: "-50%" }}
            className="fixed top-6 left-1/2 -translate-x-1/2 z-50 bg-[#16120e] text-white max-w-sm sm:max-w-md w-full border border-brand-gold/30 px-5 py-4 rounded-xl shadow-2xl flex items-start space-x-3"
          >
            <div className="p-2 bg-brand-gold rounded-lg shrink-0">
              <BellRing className="w-5 h-5 text-black animate-pulse" />
            </div>
            <div>
              <span className="text-[10px] font-mono uppercase text-brand-gold font-bold tracking-widest block">AeroLocal SLA Alert</span>
              <p className="text-xs text-[#eaeaea] mt-1 leading-relaxed">{activeNotification}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* COLUMN LEFT: Timeline, Day Cards, Offline Maps */}
      <div className="xl:col-span-8 space-y-6">
        {/* Dynamic Day selection bar */}
        <div className="flex space-x-1 bg-[#151515] p-1 rounded-xl border border-[#222]">
          {itinerary.days.map((day) => (
            <button
              id={`day-tab-${day.dayNumber}`}
              key={day.dayNumber}
              onClick={() => setActiveDay(day.dayNumber)}
              className={`flex-1 text-center py-2.5 rounded-lg font-mono text-xs font-bold uppercase transition cursor-pointer ${
                activeDay === day.dayNumber
                  ? "bg-brand-gold text-black shadow-lg"
                  : "text-[#888] hover:text-white"
              }`}
            >
              Day {day.dayNumber}
            </button>
          ))}
        </div>

        {/* Selected Day Info Card */}
        {itinerary.days
          .filter((d) => d.dayNumber === activeDay)
          .map((day) => (
            <div key={day.dayNumber} className="space-y-4">
              <div className="bg-[#111] border border-[#222] rounded-xl p-5 shadow-lg">
                <span className="text-[10px] font-mono text-brand-gold font-bold bg-[#1c170f] px-2.5 py-1 border border-brand-gold/20 rounded uppercase">
                  THEME: {day.theme}
                </span>
                <p className="text-sm text-[#ccc] mt-3.5 font-sans leading-relaxed">
                  {day.summary}
                </p>
              </div>

              {/* Day items lists - turn-by-turn timeline */}
              <div id={`timeline-day-${day.dayNumber}`} className="relative pl-6 border-l-2 border-[#222] ml-3 space-y-6 pt-3">
                {day.items.map((item, idx) => {
                  return (
                    <div key={item.id || idx} className="relative pb-1">
                      {/* Timeline dot */}
                      <span className="absolute -left-[31px] top-1.5 h-4 w-4 rounded-full border border-brand-gold bg-black flex items-center justify-center z-10">
                        <span className="h-1.5 w-1.5 rounded-full bg-brand-gold animate-pulse" />
                      </span>

                      <div className="bg-[#111] border border-[#222] p-4 rounded-xl shadow-lg transition hover:border-brand-gold/30">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 mb-2">
                          <div className="flex items-center space-x-2">
                            <span className="text-xs font-mono font-bold text-brand-gold bg-brand-dark px-2 py-0.5 rounded border border-[#333]">
                              {item.time}
                            </span>
                            <span className="text-[10.5px] uppercase font-mono tracking-wider text-[#666] font-bold">
                              {item.type}
                            </span>
                          </div>
                          {item.supplierName && (
                            <span className="text-[11px] font-mono text-emerald-400 bg-[#0c1c11] px-2 py-0.5 border border-emerald-950 rounded-sm font-semibold truncate max-w-[240px]">
                              ✓ {item.supplierName}
                            </span>
                          )}
                        </div>

                        <h4 className="font-serif font-bold italic text-white text-sm sm:text-base">
                          {item.title}
                        </h4>
                        <p className="text-xs sm:text-sm text-[#aaa] mt-1 sm:mt-1.5 leading-relaxed">
                          {item.description}
                        </p>

                        <div className="mt-3 pt-2.5 border-t border-[#222] flex flex-wrap items-center justify-between text-xs text-[#888] gap-2">
                          <span className="font-mono">Location: <strong className="text-white font-medium">{item.location}</strong></span>
                          <span>Est. Booking: <strong className="text-brand-gold font-bold font-mono">₹{item.cost?.toLocaleString("en-IN") || "Included"}</strong></span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Contingency card - Offline fallback */}
              <div className="bg-red-950/25 border border-red-900/40 rounded-xl p-5 flex items-start space-x-3.5">
                <AlertCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                <div>
                  <h5 className="text-red-400 font-semibold text-xs uppercase font-mono tracking-wider">AeroLocal Local Escrow Redundant Contingency Plan</h5>
                  <p className="text-xs text-red-200/90 mt-1 leading-relaxed">
                    {day.contingencyAlt}
                  </p>
                </div>
              </div>
            </div>
          ))}

        {/* Offline Map simulated visual widget */}
        <div className="bg-[#111] border border-[#222] rounded-2xl overflow-hidden shadow-2xl">
          <div className="bg-[#151515] p-4 text-white flex items-center justify-between border-b border-[#222]">
            <div className="flex items-center space-x-2">
              <Map className="w-4 h-4 text-brand-gold" />
              <h4 className="text-xs font-mono uppercase font-bold tracking-widest text-brand-gold">Offline Location Grid Map (Simulated Hub GPS)</h4>
            </div>
            <span className="px-2 py-0.5 bg-emerald-800 text-white rounded text-[9px] font-mono font-bold animate-pulse uppercase">
              GRID SYNCED
            </span>
          </div>

          {/* Styled Abstract Map Background via CSS Patterns */}
          <div className="h-48 bg-[#0b0b0b] flex items-center justify-center relative overflow-hidden" 
               style={{ 
                 backgroundImage: `radial-gradient(#1e1e1e 20%, transparent 20%), radial-gradient(#242424 20%, transparent 20%)`,
                 backgroundSize: '20px 20px',
                 backgroundPosition: '0 0, 10px 10px'
               }}>
            
            {/* SVG Abstract Roads network lines representing route path of traveler */}
            <svg className="absolute inset-0 w-full h-full opacity-35" xmlns="http://www.w3.org/2000/svg">
              <path d="M 0,20 Q 150,150 250,50 T 450,180 T 650,80 T 850,200" fill="none" stroke="#333" strokeWidth="3" strokeDasharray="5" />
              <path d="M 100,0 Q 220,180 320,100 T 550,60" fill="none" stroke="#C5A059" strokeWidth="2" />
            </svg>

            <div className="absolute top-4 left-4 bg-black/85 backdrop-blur-md text-white rounded px-2.5 py-1 text-[10px] font-mono border border-[#333]">
              Corridor Grid: {itinerary.destination} | Route Status: Green
            </div>

            {/* Simulated Live Points and cab driver avatar tracking */}
            <div className="relative text-center shrink-0 z-20 space-y-2">
              <div className="relative inline-block">
                <span className="absolute -top-1 -right-1 h-3 w-3 bg-emerald-400 rounded-full animate-ping" />
                <span className="absolute -top-1 -right-1 h-3 w-3 bg-emerald-500 rounded-full" />
                <div className="bg-brand-gold border-2 border-brand-dark text-black rounded-full h-11 w-11 flex items-center justify-center font-bold font-serif italic shadow-lg">
                  DELHI
                </div>
              </div>
              <div className="text-[11px] text-white font-mono bg-black/85 px-2.5 py-1 rounded border border-[#333] inline-block font-bold">
                Taxi (Jagdish) Active Tracking: Latitude Grid Match
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* COLUMN RIGHT: Local Rep Panel & Whatsapp dispatch copy tool */}
      <div className="xl:col-span-4 space-y-6">
        {/* Personal assigned Rep desk (Active live chat mockup) */}
        <div className="bg-[#111] border border-[#222] rounded-2xl overflow-hidden shadow-2xl">
          <div className="bg-brand-dark text-white p-4 flex items-center justify-between border-b border-[#222]">
            <div>
              <span className="text-[9px] font-mono uppercase text-[#888] tracking-wider block font-bold">YOUR REGIONAL LIAISON</span>
              <h3 className="font-serif font-bold italic text-white text-sm">{itinerary.localRep.name}</h3>
            </div>
            <span className="px-2.5 py-0.5 bg-[#0f2115] text-[#4ade80] border border-[#166534] rounded text-[10px] font-mono font-bold uppercase">
              {itinerary.localRep.activeStatus}
            </span>
          </div>

          <div className="p-4 flex items-center space-x-3.5 bg-[#151515] border-b border-[#222]">
            <img
              src={itinerary.localRep.avatar}
              alt={itinerary.localRep.name}
              className="w-12 h-12 rounded-full border border-[#333] object-cover"
              referrerPolicy="no-referrer"
            />
            <div>
              <span className="text-[10px] font-mono text-[#888] block">{itinerary.localRep.role}</span>
              <p className="text-xs font-serif font-semibold text-white italic">{itinerary.localRep.hub}</p>
              <span className="text-[11px] font-mono text-brand-gold bg-[#1c170f] px-2 py-0.5 border border-brand-gold/30 rounded font-bold">
                ★ {itinerary.localRep.satisfactionRate}% SLA Rating
              </span>
            </div>
          </div>

          {/* Interactive Chat messages wrapper - simulate customer rep */}
          <div className="p-4 bg-[#111]">
            <span className="text-[10px] font-mono text-[#888] block uppercase mb-2">LIVE MESSENGER HELP (SIMULATION)</span>
            <div className="space-y-3 h-48 overflow-y-auto pr-1 border border-[#222] p-2.5 rounded-lg bg-brand-dark/40" style={{ scrollbarWidth: "thin" }}>
              {supportChat.map((msg) => (
                <div key={msg.id} className={`flex flex-col ${msg.sender === "client" ? "items-end" : "items-start"}`}>
                  <div className="flex items-center space-x-1.5 mb-0.5">
                    <span className="text-[10px] font-mono text-[#555]">{msg.senderName}</span>
                    <span className="text-[9px] font-mono text-[#444]">{msg.timestamp}</span>
                  </div>
                  <div className={`p-2.5 text-xs rounded-xl max-w-[90%] ${
                    msg.sender === "client"
                      ? "bg-brand-gold text-black font-semibold rounded-tr-none shadow-md"
                      : "bg-[#181818] border border-[#2c2c2c] text-[#e0e0e0] rounded-tl-none shadow-sm"
                  }`}>
                    {msg.text}
                  </div>
                </div>
              ))}
              <div ref={chatScrollRef} />
            </div>

            {/* Support chat prompt interface */}
            <div className="mt-3 flex items-center space-x-1.5 pt-2 border-t border-[#222]">
              <input
                id="support-user-text"
                type="text"
                value={supportInputText}
                onChange={(e) => setSupportInputText(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSendSupportMessage()}
                placeholder="Ask rep: 'PNR status' or 'Taxi location'..."
                className="flex-1 bg-brand-dark border border-[#333] text-white placeholder-neutral-600 rounded-lg px-2.5 py-1.5 text-xs focus:outline-hidden focus:border-brand-gold/60 focus:ring-1 focus:ring-brand-gold/25"
              />
              <button
                id="support-submit-btn"
                onClick={handleSendSupportMessage}
                className="p-1.5 bg-brand-gold text-black rounded-lg hover:bg-[#b08e4d] transition cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* WhatsApp Deliverable Export Console */}
        <div className="bg-emerald-950/20 border border-emerald-900/60 rounded-2xl p-5 space-y-4">
          <div className="flex items-center space-x-2">
            <Smartphone className="w-5 h-5 text-[#4ade80]" />
            <h4 className="font-serif font-bold italic text-[#4ade80] text-sm">WhatsApp Deliverable Dispatch</h4>
          </div>
          <p className="text-xs text-zinc-300 leading-relaxed">
            Final plan delivery block configured with guide contact phone metrics, PNR codes, and accommodation coordinates formatted explicitly for direct sharing.
          </p>

          <div className="bg-[#0a0f0c] border border-emerald-900/60 p-3 rounded-xl font-mono text-[11px] leading-relaxed text-emerald-300 max-h-40 overflow-y-auto whitespace-pre-wrap">
            {itinerary.whatsappReadyText}
          </div>

          <div className="flex space-x-2">
            <button
              id="copy-whatsapp-btn"
              onClick={copyWhatsappText}
              className="flex-1 bg-emerald-700 text-white hover:bg-emerald-600 py-2.5 rounded-lg text-xs font-mono font-bold flex items-center justify-center space-x-1.5 border border-emerald-900 select-none cursor-pointer transition"
            >
              {copysuccess ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span>COPIED FOR SHARE!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>COPY DISPATCH BLOCK</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Co-travelers indicators if present */}
        {itinerary.coTravelers && itinerary.coTravelers.length > 0 && (
          <div className="bg-[#111] border border-[#222] rounded-2xl p-5 space-y-3 shadow-lg">
            <div className="flex items-center space-x-2">
              <Users className="w-4 h-4 text-brand-gold" />
              <h4 className="font-serif font-bold text-white text-xs uppercase italic font-mono tracking-wider">Synced Co-Travelers profiles</h4>
            </div>
            <div className="divide-y divide-[#222]">
              {itinerary.coTravelers.map((persona, i) => (
                <div key={i} className="flex items-center space-x-3 py-2.5 first:pt-0 last:pb-0">
                  <img
                    src={persona.avatar}
                    alt={persona.name}
                    className="w-8 h-8 rounded-full border border-[#222] object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <strong className="text-xs text-white block font-semibold">{persona.name}</strong>
                    <span className="text-[10px] text-[#888] font-mono font-medium">Age {persona.age} | Origin: {persona.origin}</span>
                  </div>
                  <span className="ml-auto text-[9px] font-mono text-[#4ade80] bg-[#102415] px-1.5 py-0.5 rounded border border-emerald-950/40 font-bold uppercase">
                    SYNDICATED PENDING
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Live Notification log list panel */}
        <div className="bg-[#111] border border-[#222] rounded-2xl p-5 space-y-3.5 shadow-lg">
          <div className="flex items-center space-x-1.5">
            <Compass className="w-4 h-4 text-brand-gold" />
            <h4 className="font-serif font-bold text-white text-xs uppercase italic font-mono tracking-wider">TIMELY NOTIFICATON LOG</h4>
          </div>
          <div className="space-y-2.5 max-h-[160px] overflow-y-auto pr-1" style={{ scrollbarWidth: "thin" }}>
            {notificationLog.map((noti) => (
              <div key={noti.id} className="p-2.5 bg-brand-dark/50 rounded-lg border border-[#222] flex items-start space-x-2 text-[11px] leading-relaxed">
                <span className="font-mono text-[9px] bg-brand-dark border border-[#333] px-1.5 py-0.5 rounded shrink-0 self-start text-brand-gold font-bold">{noti.time}</span>
                <span className="text-[#eaeaea]">{noti.msg}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
