/**
 * AeroLocal Concord Escrow - Main Entrypoint & View Orchestration
 */

import { useState } from "react";
import { TripItinerary } from "./types";
import PitchDeck from "./components/PitchDeck";
import IntakeChat from "./components/IntakeChat";
import PassengerView from "./components/PassengerView";
import HubDashboard from "./components/HubDashboard";
import { LineChart, Smartphone, ShieldCheck, Compass, HelpCircle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function App() {
  const [activeTab, setActiveTab] = useState<'investor' | 'traveler' | 'representative'>('investor');
  const [currentItinerary, setCurrentItinerary] = useState<TripItinerary | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  // Auto clean-up triggers for dynamic walkthrough
  const handleItineraryGenerated = (itinerary: TripItinerary) => {
    setCurrentItinerary(itinerary);
    // Auto switch traveler to passenger view sub-state is handled in IntakeChat props
  };

  return (
    <div className="min-h-screen bg-brand-dark text-[#E0E0E0] selection:bg-[#C5A059]/35 flex flex-col justify-between">
      {/* Top Professional Executive Header */}
      <header className="border-b border-brand-border bg-brand-dark/95 backdrop-blur-md sticky top-0 z-40 px-4 sm:px-8 py-3.5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          
          {/* Brand logo & Slogan */}
          <div className="flex items-center space-x-3 select-none">
            <div className="h-9 w-9 rounded-sm bg-brand-gold text-black flex items-center justify-center font-serif font-black text-xl border border-brand-gold tracking-tight">
              AL
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-sans font-light tracking-[0.2em] uppercase text-white">AeroLocal <span className="font-bold text-brand-gold">Concord</span></span>
                <span className="text-[9px] font-mono uppercase bg-[#1a1a1a] text-brand-gold border border-brand-border-light font-bold px-1.5 py-0.5 rounded tracking-wider">ESCROW SECURED</span>
              </div>
              <p className="text-[10px] text-[#555] uppercase font-mono font-bold tracking-wider">AI Intake + Supply Escrow Mesh</p>
            </div>
          </div>

          {/* Unified App Console Mode Switcher (Tab selection grid) */}
          <div className="flex bg-[#111] p-1 rounded-xl border border-[#222] self-start md:self-auto shrink-0 overflow-x-auto" style={{ scrollbarWidth: "none" }}>
            <button
              id="role-tab-investor"
              onClick={() => setActiveTab('investor')}
              className={`flex items-center space-x-1.5 px-4 py-2 text-xs font-semibold uppercase font-mono rounded-lg transition-all whitespace-nowrap cursor-pointer ${
                activeTab === 'investor'
                  ? "bg-brand-gold text-black shadow-lg"
                  : "text-[#888] hover:text-white"
              }`}
            >
              <LineChart className={`w-3.5 h-3.5 ${activeTab === 'investor' ? 'text-black' : 'text-brand-gold'}`} />
              <span>Investor Pitch & Deck</span>
            </button>

            <button
              id="role-tab-traveler"
              onClick={() => setActiveTab('traveler')}
              className={`flex items-center space-x-1.5 px-4 py-2 text-xs font-semibold uppercase font-mono rounded-lg transition-all whitespace-nowrap cursor-pointer ${
                activeTab === 'traveler'
                  ? "bg-brand-gold text-black shadow-lg relative"
                  : "text-[#888] hover:text-white"
              }`}
            >
              <Smartphone className={`w-3.5 h-3.5 ${activeTab === 'traveler' ? 'text-black' : 'text-brand-gold'}`} />
              <span>B2C Traveler Concierge</span>
              {currentItinerary && (
                <span className="absolute -top-1 -right-1 h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              )}
            </button>

            <button
              id="role-tab-representative"
              onClick={() => setActiveTab('representative')}
              className={`flex items-center space-x-1.5 px-4 py-2 text-xs font-semibold uppercase font-mono rounded-lg transition-all whitespace-nowrap cursor-pointer ${
                activeTab === 'representative'
                  ? "bg-brand-gold text-black shadow-lg"
                  : "text-[#888] hover:text-white"
              }`}
            >
              <ShieldCheck className={`w-3.5 h-3.5 ${activeTab === 'representative' ? 'text-black' : 'text-brand-gold'}`} />
              <span>B2B Rep Hub Operations</span>
            </button>
          </div>

        </div>
      </header>

      {/* Main Container Stage */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-8 py-8 md:py-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25 }}
          >
            {activeTab === 'investor' && (
              <PitchDeck />
            )}

            {activeTab === 'traveler' && (
              currentItinerary ? (
                <PassengerView
                  itinerary={currentItinerary}
                  onBackToPlanner={() => setCurrentItinerary(null)}
                />
              ) : (
                <IntakeChat
                  onItineraryGenerated={handleItineraryGenerated}
                  isLoading={isLoading}
                  setIsLoading={setIsLoading}
                />
              )
            )}

            {activeTab === 'representative' && (
              <HubDashboard />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Corporate Info Footer */}
      <footer className="border-t border-[#222] bg-[#050505] py-6 px-4 sm:px-8 text-[#555] font-mono text-center text-[11.5px] space-y-2 mt-12">
        <p className="font-semibold text-[#888]">
          AeroLocal Technologies Inc. © 2026. All ground operations secured via centralized India escrow smart-mediation.
        </p>
        <div className="flex justify-center space-x-4 text-[10px]">
          <span>• Escrow Ledger Synced</span>
          <span className="text-brand-gold">• 24/7 SLA dispatch active (+91 99990 12345)</span>
          <span>• Verified Partner Aggregation</span>
        </div>
      </footer>
    </div>
  );
}
