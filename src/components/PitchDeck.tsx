import { useState } from "react";
import { PITCH_SLIDES, VALUE_MATRIX, CORE_RISKS, TEAM_PROFILE } from "../data";
import { TrendingUp, Users, DollarSign, Award, AlertTriangle, ShieldCheck, CheckCircle2 } from "lucide-react";
import { motion } from "motion/react";

export default function PitchDeck() {
  const [activeSlideIdx, setActiveSlideIdx] = useState(0);
  const [commissionTier, setCommissionTier] = useState(15); // average 15%
  const [commissionTripsPerMonth, setCommissionTripsPerMonth] = useState(5000);
  const [commissionAvgSpendInr, setCommissionAvgSpendInr] = useState(25000); // 25k INR average spend

  // Calculations for unit economics
  const rawRevenue = commissionTripsPerMonth * commissionAvgSpendInr;
  const commissionInvoiced = rawRevenue * (commissionTier / 100);
  const repOperatingCost = commissionTripsPerMonth * 1200; // Average cost to pay regional rep per trip
  const netEarnings = commissionInvoiced - repOperatingCost;

  return (
    <div id="investor-pitch-deck" className="grid grid-cols-1 lg:grid-cols-12 gap-8 font-sans">
      {/* Sidebar Navigation */}
      <div className="lg:col-span-4 flex flex-col justify-between space-y-6">
        <div>
          <div className="flex items-center space-x-2 mb-2">
            <span className="px-2.5 py-1 text-[10px] font-mono bg-[#1a1a1a] text-brand-gold border border-brand-border-light rounded font-bold uppercase tracking-wider">INVESTOR HUB</span>
            <span className="text-xs text-[#666] font-mono">SERIES PRE-SEED</span>
          </div>
          <h2 className="text-3xl font-serif font-semibold tracking-tight text-white italic">
            AeroLocal Concord
          </h2>
          <p className="text-sm text-[#888] mt-2">
            AI-agent trip synthesis fused with high-touch supplier escrow orchestration. Solving the last-mile safety trust gap.
          </p>
        </div>

        {/* Live slide menu */}
        <div className="space-y-1.5">
          <p className="text-[11px] font-mono tracking-widest text-[#555] font-semibold uppercase mb-2">PITCH NAVIGATION</p>
          {PITCH_SLIDES.map((slide, idx) => (
            <button
              id={`slide-btn-${idx}`}
              key={slide.id}
              onClick={() => setActiveSlideIdx(idx)}
              className={`w-full text-left p-3.5 rounded-xl border transition-all duration-200 cursor-pointer ${
                activeSlideIdx === idx
                  ? "bg-[#111] text-white border-brand-gold shadow-md transform translate-x-1"
                  : "bg-brand-dark hover:bg-[#111]/60 hover:border-[#333] text-[#999] border-brand-border"
              }`}
            >
              <div className="flex justify-between items-center">
                <span className="font-display font-semibold text-sm">{slide.title}</span>
                {activeSlideIdx === idx && (
                  <motion.div layoutId="activeDot" className="w-1.5 h-1.5 bg-brand-gold rounded-full" />
                )}
              </div>
              <span className={`text-xs block mt-1 line-clamp-1 ${activeSlideIdx === idx ? "text-[#bbb]" : "text-[#666]"}`}>
                {slide.subtitle}
              </span>
            </button>
          ))}
        </div>

        {/* Quick KPI indicators */}
        <div className="bg-[#111] border border-[#222] p-4 rounded-xl">
          <p className="text-[11px] font-mono tracking-widest text-[#555] font-semibold uppercase mb-3">KEY PILOT TARGETS</p>
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="p-2.5 bg-brand-dark border border-[#222] rounded-lg">
              <span className="text-[#666] block">SLA Time-To-ACK</span>
              <strong className="text-sm text-emerald-500">&lt; 4 Minutes</strong>
            </div>
            <div className="p-2.5 bg-brand-dark border border-[#222] rounded-lg">
              <span className="text-[#666] block">Supplier Network</span>
              <strong className="text-sm text-white">450+ Active</strong>
            </div>
          </div>
        </div>
      </div>

      {/* Main Slide & Calculator Display */}
      <div className="lg:col-span-8 space-y-8">
        {/* Dynamic Slidedeck Frame */}
        <div className="bg-[#111] border border-[#222] p-6 sm:p-8 rounded-2xl relative shadow-lg min-h-[360px] flex flex-col justify-between">
          <div className="absolute top-0 right-0 p-4 text-[10px] uppercase font-mono text-[#555] tracking-widest">
            Slide {activeSlideIdx + 1} of {PITCH_SLIDES.length}
          </div>

          <div>
            <span className="text-xs font-mono text-brand-gold font-semibold uppercase tracking-wider block mb-1">
              {PITCH_SLIDES[activeSlideIdx].subtitle}
            </span>
            <h3 className="text-2xl font-serif font-semibold text-white border-b border-[#222] pb-3 mb-5 italic">
              {PITCH_SLIDES[activeSlideIdx].title.split(". ")[1]}
            </h3>

            <div className="space-y-4">
              {PITCH_SLIDES[activeSlideIdx].points.map((p, i) => (
                <div key={i} className="flex items-start space-x-3">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-brand-gold shrink-0" />
                  <p className="text-sm sm:text-base text-[#ccc] leading-relaxed">
                    {p.startsWith("*") ? (
                      <span>
                        <strong className="text-white font-semibold">{p.split("*")[1]}</strong>
                        {p.split("*")[2]}
                      </span>
                    ) : (
                      p
                    )}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 pt-4 border-t border-[#222] flex items-center justify-between text-xs text-[#555] font-mono">
            <span>AEROLOCAL TECHNOLOGIES INC.</span>
            <div className="flex space-x-2">
              <button
                disabled={activeSlideIdx === 0}
                onClick={() => setActiveSlideIdx(p => p - 1)}
                className="px-3 py-1 bg-[#1a1a1a] hover:bg-[#252525] border border-[#333] disabled:opacity-20 text-white rounded transition cursor-pointer text-xs"
              >
                ← Prev
              </button>
              <button
                disabled={activeSlideIdx === PITCH_SLIDES.length - 1}
                onClick={() => setActiveSlideIdx(p => p + 1)}
                className="px-3 py-1 bg-[#1a1a1a] hover:bg-[#252525] border border-[#333] disabled:opacity-20 text-white rounded transition cursor-pointer text-xs"
              >
                Next →
              </button>
            </div>
          </div>
        </div>

        {/* Dynamic Interactive TAM and Revenue Calculator */}
        <div className="bg-[#111] text-[#E0E0E0] rounded-2xl border border-brand-gold/30 p-6 sm:p-8 space-y-6 shadow-xl shadow-black/60">
          <div>
            <div className="flex items-center space-x-2 mb-1">
              <DollarSign className="w-5 h-5 text-brand-gold" />
              <h4 className="text-lg font-serif font-bold text-white italic">Live Pilot Corridor Unit Economics Calculator</h4>
            </div>
            <p className="text-xs text-[#888] mt-1 font-mono">
              Based on Sensor Tower & Business of Apps mobile market trends. Fine-tune regional margins to simulate returns.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="text-xs font-mono text-[#888] block mb-2 uppercase tracking-wide">Avg Hub Commission</label>
              <div className="flex items-center space-x-2">
                <input
                  type="range"
                  min="5"
                  max="30"
                  value={commissionTier}
                  onChange={(e) => setCommissionTier(Number(e.target.value))}
                  className="w-full accent-brand-gold cursor-pointer"
                />
                <span className="font-mono text-sm bg-brand-dark border border-brand-border px-2 py-0.5 rounded text-brand-gold font-bold whitespace-nowrap">
                  {commissionTier}%
                </span>
              </div>
              <span className="text-[10px] text-[#555] block mt-1">Typical range: 10% stays - 20% guides</span>
            </div>

            <div>
              <label className="text-xs font-mono text-[#888] block mb-2 uppercase tracking-wide">Trips Booked/Month</label>
              <div className="flex items-center space-x-2">
                <input
                  type="range"
                  min="1000"
                  max="20000"
                  step="500"
                  value={commissionTripsPerMonth}
                  onChange={(e) => setCommissionTripsPerMonth(Number(e.target.value))}
                  className="w-full accent-brand-gold cursor-pointer"
                />
                <span className="font-mono text-sm bg-brand-dark border border-brand-border px-2 py-0.5 rounded text-brand-gold font-bold whitespace-nowrap">
                  {commissionTripsPerMonth.toLocaleString()}
                </span>
              </div>
              <span className="text-[10px] text-[#555] block mt-1">Pre-Series A launch target: 5k - 8k trips</span>
            </div>

            <div>
              <label className="text-xs font-mono text-[#888] block mb-2 uppercase tracking-wide">Avg Spend Per Trip</label>
              <div className="flex items-center space-x-2">
                <input
                  type="range"
                  min="10000"
                  max="80000"
                  step="2000"
                  value={commissionAvgSpendInr}
                  onChange={(e) => setCommissionAvgSpendInr(Number(e.target.value))}
                  className="w-full accent-brand-gold cursor-pointer"
                />
                <span className="font-mono text-sm bg-brand-dark border border-brand-border px-2 py-0.5 rounded text-brand-gold font-bold whitespace-nowrap">
                  ₹{(commissionAvgSpendInr / 1000).toFixed(0)}k
                </span>
              </div>
              <span className="text-[10px] text-[#555] block mt-1">Transport, Hotels, Tickets & Local Host package</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-[#222]">
            <div className="bg-brand-dark border border-[#222] p-4 rounded-xl">
              <span className="text-xs text-[#888] block font-mono">GROSS BOOKINGS (GBV)</span>
              <strong className="text-xl text-white block font-sans mt-1">₹{(rawRevenue / 100000).toFixed(1)} Lakhs</strong>
              <span className="text-[10px] text-[#555] font-mono">/ Month GMV</span>
            </div>

            <div className="bg-brand-dark border border-[#222] p-4 rounded-xl">
              <span className="text-xs text-[#888] block font-mono">COMMISSION REVENUE</span>
              <strong className="text-xl text-brand-gold block font-sans mt-1">₹{(commissionInvoiced / 100000).toFixed(1)} Lakhs</strong>
              <span className="text-[10px] text-[#555] font-mono font-medium">Hub escrow gross take</span>
            </div>

            <div className="bg-brand-dark border border-[#222] p-4 rounded-xl">
              <span className="text-xs text-[#888] block font-mono">ESTIMATED EBITDA MARGIN</span>
              <strong className={`text-xl block font-sans mt-1 ${netEarnings > 0 ? "text-emerald-400" : "text-rose-400"}`}>
                ₹{(netEarnings / 100000).toFixed(1)} Lakhs
              </strong>
              <span className="text-[10px] text-[#555] font-mono">Net of rep compensation</span>
            </div>
          </div>
        </div>

        {/* Competitor Value Matrix */}
        <div className="bg-[#111] border border-[#222] p-6 sm:p-7 rounded-2xl shadow-lg">
          <h4 className="text-md font-mono tracking-widest text-[#555] font-semibold uppercase mb-4">Value Proposition Comparison</h4>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#333] pb-2">
                  <th className="py-2 text-xs font-mono text-[#666] uppercase tracking-wider pr-4">Friction Vector</th>
                  <th className="py-2 text-xs font-mono text-[#666] uppercase tracking-wider pr-4">Competitor Baseline (OTA/Agency)</th>
                  <th className="py-2 text-xs font-mono text-[#666] uppercase tracking-wider">AeroLocal System</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#222]">
                {VALUE_MATRIX.map((item, idx) => (
                  <tr key={idx} className="text-xs sm:text-sm">
                    <td className="py-3 font-semibold text-white pr-4">{item.item}</td>
                    <td className="py-3 text-[#aaa] pr-4">{item.competitor}</td>
                    <td className="py-3 text-emerald-400 font-medium">
                      <span className="inline-flex items-center text-emerald-400 bg-emerald-950/40 px-2.5 py-0.5 rounded border border-emerald-900/40 font-semibold text-xs">
                        <CheckCircle2 className="w-3 h-3 text-emerald-400 mr-1.5" />
                        {item.solution}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Risks, Feasibility & Mitigations */}
        <div className="space-y-4">
          <h4 className="text-md font-mono tracking-widest text-[#555] font-semibold uppercase">Risk Mitigation Framework</h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {CORE_RISKS.map((risk, i) => (
              <div key={i} className="bg-[#111] border border-[#222] p-5 rounded-xl flex flex-col justify-between shadow-lg">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <AlertTriangle className="w-4 h-4 text-brand-gold" />
                    <span className="text-[10px] font-mono font-bold text-brand-gold bg-[#1c170f] px-2 py-0.5 rounded border border-brand-gold/20">
                      {risk.rating}
                    </span>
                  </div>
                  <h5 className="font-serif font-semibold text-white text-sm">{risk.title}</h5>
                  <p className="text-xs text-[#aaa] mt-1.5">{risk.description}</p>
                </div>
                <div className="mt-4 pt-3 border-t border-[#222] text-[11px] text-[#888] font-sans leading-relaxed">
                  <span className="font-mono text-[9px] uppercase tracking-wider font-bold text-brand-gold block mb-1">MITIGATION:</span>
                  {risk.mitigation}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Key Core Hires & Competency */}
        <div className="bg-[#111] border border-[#222] p-6 rounded-2xl shadow-lg">
          <div className="flex items-center space-x-2 mb-4">
            <Users className="w-4 h-4 text-brand-gold" />
            <h4 className="text-sm font-mono tracking-widest text-[#555] font-semibold uppercase">Founding Team & Execution DNA</h4>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {TEAM_PROFILE.map((person, id) => (
              <div key={id} className="bg-brand-dark/60 border border-[#222] p-4 rounded-xl shadow-inner">
                <span className="text-xs font-mono text-[#666] block uppercase tracking-wider">{person.role}</span>
                <strong className="text-white font-serif font-semibold block text-base mt-1">{person.name}</strong>
                <span className="text-[10px] font-medium text-emerald-400 bg-emerald-950/20 border border-emerald-900/30 px-1.5 py-0.5 rounded inline-block mt-1">
                  {person.origin}
                </span>
                <p className="text-xs text-[#aaa] mt-2.5 pt-2 border-t border-[#222] leading-relaxed">
                  {person.bio}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-5 text-center text-[11px] font-mono text-[#888] bg-brand-dark/40 p-3 rounded-lg border border-[#222]">
            🌱 <strong>Social Impact Target:</strong> Local guide employment programs, tier-3 regional community revenue share, and carbon offset travel nudges are baked directly into early metrics.
          </div>
        </div>
      </div>
    </div>
  );
}
