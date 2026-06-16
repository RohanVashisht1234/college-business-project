import { useState, FormEvent } from "react";
import { Supplier, ActiveBookingRequest, KPIOverview } from "../types";
import { MOCK_SUPPLIERS, INITIAL_BOOKING_REQUESTS } from "../data";
import {
  ShieldAlert, ShieldCheck, CheckCheck, XCircle, AlertTriangle, Users,
  Coins, Hourglass, BarChart3, MapPin, PlusCircle, Check, Trash2, ListFilter, ClipboardCheck
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function HubDashboard() {
  const [suppliers, setSuppliers] = useState<Supplier[]>(MOCK_SUPPLIERS);
  const [bookingRequests, setBookingRequests] = useState<ActiveBookingRequest[]>(INITIAL_BOOKING_REQUESTS);

  // SLA KPI dashboard state
  const [kpis, setKpis] = useState<KPIOverview>({
    totalTripsBooked: 2410,
    activeTravelers: 154,
    totalRevenueInr: 58450000,
    avgTimeForConfirmS: 134, // 2 mins 14 secs
    confirmationRatePercent: 99.2,
    travelerNps: 78
  });

  const [activeTab, setActiveTab] = useState<'mesh' | 'suppliers' | 'onboarding'>('mesh');

  // Supplier Onboarding Form State
  const [newName, setNewName] = useState("");
  const [newType, setNewType] = useState<'hotel' | 'train' | 'taxi' | 'guide'>('taxi');
  const [newContact, setNewContact] = useState("");
  const [newPhone, setNewPhone] = useState("");
  const [newRegion, setNewRegion] = useState("North India");
  const [newRate, setNewRate] = useState(2500);

  // Status check actions
  const handleAcceptRequest = (reqId: string) => {
    setBookingRequests(prev =>
      prev.map(r => r.id === reqId ? { ...r, status: 'accepted' as const } : r)
    );
    // Auto incremental KPI calculation when bookings settle
    setKpis(p => ({
      ...p,
      avgTimeForConfirmS: Math.max(90, p.avgTimeForConfirmS - 2),
      confirmationRatePercent: Math.min(100, p.confirmationRatePercent + 0.1)
    }));
  };

  const handleRejectRequest = (reqId: string) => {
    setBookingRequests(prev =>
      prev.map(r => r.id === reqId ? { ...r, status: 'rejected' as const } : r)
    );
  };

  // Simulate exception override & recovery
  const handleSimulateSupplierSlaFailure = (reqId: string) => {
    const parentReq = bookingRequests.find(r => r.id === reqId);
    if (!parentReq) return;

    // Mutate the request, show 'rejected' due to supplier issue
    setBookingRequests(prev =>
      prev.map(r => r.id === reqId ? { ...r, status: 'rejected' as const, serviceDetails: `⚠️ [SUPPLIER TIMEOUT FAIL] - ${r.serviceDetails}` } : r)
    );

    // Auto-create backup compensation request 1.5s later demonstrating the "Hybrid Auto-Recovery" logic
    setTimeout(() => {
      const backupId = `back-${Date.now()}`;
      const backupReq: ActiveBookingRequest = {
        id: backupId,
        tripId: parentReq.tripId,
        travelerName: parentReq.travelerName,
        destination: parentReq.destination,
        serviceType: parentReq.serviceType,
        serviceDetails: `🟢 [AUTO-REROUTE RECOVERY ACTIVE] Backup supplier allocated under secondary Escrow framework: ${
          parentReq.serviceType === "taxi" ? "AeroLocal Backup Private Carrier fleet" : "Partner Heritage reserve room"
        }`,
        costInr: Math.round(parentReq.costInr * 1.1),
        supplierId: "sup-fallback",
        supplierName: "AeroLocal Backup Dispatcher network",
        timeLimitMin: 4,
        status: "pending"
      };

      setBookingRequests(prev => [backupReq, ...prev]);
    }, 1500);
  };

  const handleAddNewSupplier = (e: FormEvent) => {
    e.preventDefault();
    if (!newName || !newContact || !newPhone) return;

    const added: Supplier = {
      id: `sup-${Date.now()}`,
      name: newName,
      type: newType,
      contactName: newContact,
      phone: newPhone,
      region: newRegion,
      slaPercent: 100.0,
      baseRateInr: newRate,
      activeStatus: "active"
    };

    setSuppliers(prev => [...prev, added]);

    // Reset Form
    setNewName("");
    setNewContact("");
    setNewPhone("");
    setNewRate(2500);
    setActiveTab('suppliers');
  };

  const handleDeleteSupplier = (id: string) => {
    setSuppliers(prev => prev.filter(s => s.id !== id));
  };

  return (
    <div id="representative-hub-console" className="space-y-8 font-sans">
      {/* Top operational summary metric cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4">
        <div className="bg-[#111] border border-[#222] p-4 rounded-xl shadow-lg">
          <div className="flex items-center justify-between text-xs text-[#666] font-mono mb-1">
            <span>ACTIVE VOLUMES</span>
            <Users className="w-3.5 h-3.5" />
          </div>
          <strong className="text-xl text-white font-serif font-bold italic block">{kpis.activeTravelers} Travelers</strong>
          <span className="text-[10px] text-[#555] font-mono">Monitored live on corridor</span>
        </div>

        <div className="bg-[#111] border border-[#222] p-4 rounded-xl shadow-lg">
          <div className="flex items-center justify-between text-xs text-[#666] font-mono mb-1">
            <span>AVERAGE TIME-TO-ACK</span>
            <Hourglass className="w-3.5 h-3.5 text-brand-gold" />
          </div>
          <strong className="text-xl text-brand-gold font-serif font-bold italic block">{Math.floor(kpis.avgTimeForConfirmS / 60)}m {kpis.avgTimeForConfirmS % 60}s</strong>
          <span className="text-[10px] text-[#555] font-mono">SLA check (Benchmark &lt; 4m)</span>
        </div>

        <div className="bg-[#111] border border-[#222] p-4 rounded-xl shadow-lg">
          <div className="flex items-center justify-between text-xs text-[#666] font-mono mb-1">
            <span>SUCCESS ACK RATE</span>
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
          </div>
          <strong className="text-xl text-emerald-400 font-serif font-bold italic block">{kpis.confirmationRatePercent}%</strong>
          <span className="text-[10px] text-[#555] font-mono">Supplier confirm guarantee</span>
        </div>

        <div className="bg-[#111] border border-[#222] p-4 rounded-xl shadow-lg col-span-1">
          <div className="flex items-center justify-between text-xs text-[#666] font-mono mb-1">
            <span>CLIENT NPS</span>
            <BarChart3 className="w-3.5 h-3.5 text-brand-gold" />
          </div>
          <strong className="text-xl text-white font-serif font-bold italic block">{kpis.travelerNps} Index</strong>
          <span className="text-[10px] text-[#555] font-mono">Post-arrival satisfaction score</span>
        </div>

        <div className="bg-[#111] border border-[#222] p-4 rounded-xl shadow-lg col-span-2">
          <div className="flex items-center justify-between text-xs text-[#666] font-mono mb-1">
            <span>ESCROW VALUE LOCKED</span>
            <Coins className="w-3.5 h-3.5 text-brand-gold" />
          </div>
          <strong className="text-xl text-brand-gold font-serif font-bold italic block">₹{(kpis.totalRevenueInr / 100000).toFixed(1)} Lakhs</strong>
          <span className="text-[10px] text-[#555] font-mono">Cumulated client GMV</span>
        </div>
      </div>

      {/* Selector Tabs and Menu bar dashboard */}
      <div className="flex items-center justify-between border-b border-[#222] pb-1.5 gap-2 flex-wrap">
        <div className="flex space-x-2 bg-[#151515] border border-[#222] p-1 rounded-lg">
          <button
            id="tab-mesh-btn"
            onClick={() => setActiveTab('mesh')}
            className={`px-3.5 py-1.5 rounded-md text-xs font-bold uppercase font-mono transition cursor-pointer ${
              activeTab === 'mesh' ? "bg-brand-gold text-black font-semibold shadow-md" : "text-[#888] hover:text-white"
            }`}
          >
            Orchestration mesh ({bookingRequests.filter(r => r.status === 'pending').length} pending)
          </button>
          <button
            id="tab-suppliers-btn"
            onClick={() => setActiveTab('suppliers')}
            className={`px-3.5 py-1.5 rounded-md text-xs font-bold uppercase font-mono transition cursor-pointer ${
              activeTab === 'suppliers' ? "bg-brand-gold text-black font-semibold shadow-md" : "text-[#888] hover:text-white"
            }`}
          >
            Registered Suppliers ({suppliers.length})
          </button>
          <button
            id="tab-onboarding-btn"
            onClick={() => setActiveTab('onboarding')}
            className={`px-3.5 py-1.5 rounded-md text-xs font-bold uppercase font-mono transition cursor-pointer ${
              activeTab === 'onboarding' ? "bg-brand-gold text-black font-semibold shadow-md" : "text-[#888] hover:text-white"
            }`}
          >
            Onboard new vendor
          </button>
        </div>

        <span className="text-[11px] font-mono bg-[#151515] text-brand-gold px-3 py-1 rounded border border-brand-gold/20 font-bold">
          HUB STATUS: <strong>Delhi & Mumbai hubs linked</strong>
        </span>
      </div>

      {/* Dynamic Content Panel displays */}
      <div>
        {activeTab === 'mesh' && (
          <div className="space-y-6">
            <div className="bg-[#1c170f] border border-brand-gold/20 rounded-xl p-4 flex items-start space-x-3 text-xs leading-relaxed text-zinc-300 shadow-md">
              <ShieldAlert className="w-5 h-5 text-brand-gold shrink-0 mt-0.5 animate-pulse" />
              <div>
                <strong>Investor Demo Simulation Note:</strong> Booking requests below mirror what AeroLocal representatives monitor on their tablets. System locks payments in customer escrow and automatically pings local registered cabs and inn managers. Reps verify exceptions via WhatsApp fallback coordinates. Click <strong>Trigger SLA Fault</strong> to test automated failsafe rerouting!
              </div>
            </div>

            {/* Influx pipeline list */}
            <div className="bg-[#111] border border-[#222] rounded-2xl overflow-hidden shadow-xl">
              <div className="bg-[#151515] p-4 text-white flex items-center justify-between border-b border-[#222]">
                <span className="font-mono text-xs uppercase font-bold tracking-widest text-brand-gold">Escrow verification queue (provisional checkoffs)</span>
                <span className="bg-brand-dark text-[10px] px-2 py-0.5 rounded font-mono font-bold border border-[#333]">Auto-ping active</span>
              </div>

              {bookingRequests.length === 0 ? (
                <div className="p-8 text-center text-[#555] font-mono text-sm">
                  ✓ Pipeline clear. All supplier confirmations locked under current SLA.
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left font-sans text-xs sm:text-sm">
                    <thead>
                      <tr className="bg-[#151515]/80 border-b border-[#222] font-mono text-[11px] uppercase text-[#666] font-semibold">
                        <th className="py-2.5 px-4 font-normal">Trip Details</th>
                        <th className="py-2.5 px-4 font-normal">Service Required</th>
                        <th className="py-2.5 px-4 font-normal">Escrow Value</th>
                        <th className="py-2.5 px-4 font-normal">Target Supplier</th>
                        <th className="py-2.5 px-4 font-normal">Settle Status</th>
                        <th className="py-2.5 px-4 text-right font-normal">Escrow Action Control</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#222]">
                      {bookingRequests.map((req) => (
                        <tr key={req.id} className="hover:bg-brand-dark/40 transition">
                          <td className="py-3.5 px-4">
                            <strong className="text-white font-serif font-bold italic block">{req.travelerName}</strong>
                            <span className="text-[10px] font-mono text-[#888] uppercase">{req.destination} | ID: {req.tripId}</span>
                          </td>
                           <td className="py-3.5 px-4">
                            <span className="inline-block px-1.5 py-0.5 font-mono text-[9px] uppercase font-bold bg-brand-dark border border-[#333] text-brand-gold rounded mb-1">
                              {req.serviceType}
                            </span>
                            <p className="text-xs text-[#aaa] leading-relaxed max-w-[280px]">
                              {req.serviceDetails}
                            </p>
                          </td>
                          <td className="py-3.5 px-4 font-mono text-white font-bold">
                            ₹{req.costInr?.toLocaleString("en-IN")}
                          </td>
                          <td className="py-3.5 px-4">
                            <strong className="text-xs text-white font-serif font-bold italic block">{req.supplierName}</strong>
                            <span className="text-[10px] text-[#888] font-mono">Limit: {req.timeLimitMin}m ACK window</span>
                          </td>
                          <td className="py-3.5 px-4">
                            <span className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase border ${
                              req.status === 'accepted'
                                ? "bg-[#0f2115] text-[#4ade80] border border-[#166534]"
                                : req.status === 'rejected'
                                ? "bg-rose-950/20 text-rose-400 border border-rose-900"
                                : "bg-[#1c170f] text-brand-gold border border-brand-gold/30 animate-pulse"
                            }`}>
                              {req.status}
                            </span>
                          </td>
                          <td className="py-3.5 px-4 text-right">
                            {req.status === 'pending' ? (
                              <div className="flex justify-end gap-1.5 font-mono">
                                <button
                                  id={`req-ok-${req.id}`}
                                  onClick={() => handleAcceptRequest(req.id)}
                                  className="px-2 py-1 bg-emerald-700 hover:bg-emerald-600 text-white font-bold rounded text-[10px] uppercase transition cursor-pointer"
                                >
                                  Confirm ACK
                                </button>
                                <button
                                  id={`req-no-${req.id}`}
                                  onClick={() => handleRejectRequest(req.id)}
                                  className="px-2 py-1 bg-[#1c1c1c] border border-[#333] hover:bg-[#282828] text-white rounded text-[10px] uppercase transition cursor-pointer"
                                >
                                  Reject
                                </button>
                                <button
                                  id={`req-sla-fail-${req.id}`}
                                  onClick={() => handleSimulateSupplierSlaFailure(req.id)}
                                  className="px-2 py-1 bg-rose-950/40 text-rose-450 border border-rose-900/60 hover:bg-rose-950 rounded text-[10px] uppercase font-bold transition cursor-pointer animate-pulse"
                                  title="Simulate supplier timeout to trigger automated fallback redundancy orchestration"
                                >
                                  Trigger SLA Fault
                                </button>
                              </div>
                            ) : (
                              <span className="text-xs font-mono text-[#888] flex items-center justify-end">
                                <CheckCheck className="w-3.5 h-3.5 text-emerald-400 mr-1" />
                                Escalated Settle Complete
                              </span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {/* Regional hub grid cards performance statistics */}
            <div className="space-y-3">
              <span className="text-[11px] font-mono tracking-widest text-[#666] font-semibold uppercase block">
                REGIONAL CORRIDOR OPERATIONAL GRID & TELEMETRY SPEED
              </span>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 pb-4">
                {[
                  { corridor: "Delhi & Agra Corridor", travelers: 54, avgConfirm: "1m 45s", success: "99.4%", color: "border-brand-gold" },
                  { corridor: "Goa Beach Corridor", travelers: 42, avgConfirm: "2m 14s", success: "98.9%", color: "border-brand-gold" },
                  { corridor: "Kochi-Munnar Corridor", travelers: 38, avgConfirm: "2m 35s", success: "99.1%", color: "border-brand-gold" },
                  { corridor: "Jaipur Corridor", travelers: 20, avgConfirm: "1m 58s", success: "98.4%", color: "border-brand-gold" }
                ].map((hubDetails, i) => (
                  <div key={i} className={`bg-[#111] border-b-4 ${hubDetails.color} border border-[#222] p-4 rounded-xl`}>
                    <span className="text-[10px] font-bold text-[#555] font-mono block uppercase">HUB OPERATIONAL INDEX</span>
                    <strong className="text-white font-serif font-bold italic block text-sm mt-0.5 truncate">{hubDetails.corridor}</strong>
                    <div className="grid grid-cols-3 gap-2 mt-4 pt-3 border-t border-[#222] text-[10.5px] text-[#888]">
                      <div>
                        <span>Travelers</span>
                        <strong className="block text-white text-xs mt-0.5">{hubDetails.travelers}</strong>
                      </div>
                      <div>
                        <span>Avg Speed</span>
                        <strong className="block text-white text-xs mt-0.5">{hubDetails.avgConfirm}</strong>
                      </div>
                      <div>
                        <span>SLA Rate</span>
                        <strong className="block text-emerald-400 text-xs mt-0.5">{hubDetails.success}</strong>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'suppliers' && (
          <div className="bg-[#111] border border-[#222] rounded-2xl overflow-hidden shadow-xl animate-fadeIn">
            <div className="bg-[#151515] p-4 text-white flex items-center justify-between border-b border-[#222]">
              <span className="font-mono text-xs uppercase font-bold tracking-widest text-brand-gold">
                AeroLocal Supplier Network - Escrow Registry
              </span>
              <span className="bg-brand-dark text-[10px] px-2.5 py-0.5 rounded font-mono font-bold border border-[#333]">Vetted Licences Lock</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left font-sans text-xs sm:text-sm">
                <thead>
                  <tr className="bg-[#151515]/80 border-b border-[#222] font-mono text-[11px] uppercase text-[#666] font-semibold">
                    <th className="py-2.5 px-4 font-normal">Provider / Fleet Name</th>
                    <th className="py-2.5 px-4 font-normal">Supply Node Type</th>
                    <th className="py-2.5 px-4 font-normal">Operations Region</th>
                    <th className="py-2.5 px-4 font-normal">Contact Person</th>
                    <th className="py-2.5 px-4 font-normal">SLA Score</th>
                    <th className="py-2.5 px-4 text-right font-normal">Registry Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#222]">
                  {suppliers.map((sup) => (
                    <tr key={sup.id} className="hover:bg-brand-dark/40 transition">
                      <td className="py-3.5 px-4 font-serif font-bold italic text-white">
                        {sup.name}
                      </td>
                      <td className="py-3.5 px-4">
                        <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase border bg-brand-dark border-[#333] text-brand-gold">
                          {sup.type}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 font-mono text-[#888]">
                        {sup.region}
                      </td>
                      <td className="py-3.5 px-4">
                        <strong className="text-white text-xs block font-medium font-serif italic">{sup.contactName}</strong>
                        <span className="text-[10px] text-[#666] font-mono">{sup.phone}</span>
                      </td>
                      <td className="py-3.5 px-4 font-mono text-[#4ade80] font-bold">
                        ★ {sup.slaPercent}%
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        <button
                          id={`del-sup-${sup.id}`}
                          onClick={() => handleDeleteSupplier(sup.id)}
                          className="p-1 px-1.5 bg-brand-dark hover:bg-red-950/40 text-[#666] hover:text-rose-400 border border-[#222] rounded transition cursor-pointer"
                          title="Revoke supplier operational license"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'onboarding' && (
          <div className="max-w-xl mx-auto bg-[#111] border border-[#222] rounded-2xl p-6 sm:p-8 shadow-2xl">
            <h3 className="font-serif font-bold italic text-white text-lg border-b border-[#222] pb-3 mb-6">
              Supplier Fleet Licensing Portal
            </h3>

            <form onSubmit={handleAddNewSupplier} className="space-y-4 text-xs sm:text-sm">
              <div>
                <label className="text-[11px] font-mono font-semibold text-[#888] block uppercase mb-1">Company or Provider Name</label>
                <input
                  id="form-sup-name"
                  type="text"
                  required
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="e.g. Rajputana Heritage Guided Walkers"
                  className="w-full bg-brand-dark border border-[#333] rounded-lg px-3 py-2 text-white placeholder-neutral-600 focus:outline-hidden focus:border-brand-gold focus:ring-1 focus:ring-brand-gold/30"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-mono font-semibold text-[#888] block uppercase mb-1">Service Node Type</label>
                  <select
                    id="form-sup-type"
                    value={newType}
                    onChange={(e) => setNewType(e.target.value as any)}
                    className="w-full bg-brand-dark border border-[#333] rounded-lg px-3 py-2 text-white focus:outline-hidden focus:border-brand-gold focus:ring-1 focus:ring-brand-gold/30"
                  >
                    <option value="taxi" className="bg-[#111]">Taxi Driver fleet</option>
                    <option value="hotel" className="bg-[#111]">Standard Boutique Hotel</option>
                    <option value="guide" className="bg-[#111]">Licensed Professional Guide</option>
                    <option value="train" className="bg-[#111]">Train Booking Escorter</option>
                  </select>
                </div>

                <div>
                  <label className="text-[11px] font-mono font-semibold text-[#888] block uppercase mb-1">SLA District Hub Zone</label>
                  <select
                    id="form-sup-region"
                    value={newRegion}
                    onChange={(e) => setNewRegion(e.target.value)}
                    className="w-full bg-brand-dark border border-[#333] rounded-lg px-3 py-2 text-white focus:outline-hidden focus:border-brand-gold focus:ring-1 focus:ring-brand-gold/30"
                  >
                    <option value="North India" className="bg-[#111]">North India Hub (Delhi / Jaipur / Agra)</option>
                    <option value="West India" className="bg-[#111]">West India Hub (Goa / Mumbai)</option>
                    <option value="South India" className="bg-[#111]">South India Hub (Kochi / Munnar / Bangalore)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-mono font-semibold text-[#888] block uppercase mb-1">Onsite Contract Liaison</label>
                  <input
                    id="form-sup-contact"
                    type="text"
                    required
                    value={newContact}
                    onChange={(e) => setNewContact(e.target.value)}
                    placeholder="Liaison Manager"
                    className="w-full bg-brand-dark border border-[#333] rounded-lg px-3 py-2 text-white placeholder-neutral-600 focus:outline-hidden focus:border-brand-gold focus:ring-1 focus:ring-brand-gold/30"
                  />
                </div>

                <div>
                  <label className="text-[11px] font-mono font-semibold text-[#888] block uppercase mb-1">Operational Phone Coordinate</label>
                  <input
                    id="form-sup-phone"
                    type="text"
                    required
                    value={newPhone}
                    onChange={(e) => setNewPhone(e.target.value)}
                    placeholder="+91 XXXXX XXXXX"
                    className="w-full bg-brand-dark border border-[#333] rounded-lg px-3 py-2 text-white placeholder-neutral-600 focus:outline-hidden focus:border-brand-gold focus:ring-1 focus:ring-brand-gold/30"
                  />
                </div>
              </div>

              <div>
                <label className="text-[11px] font-mono font-semibold text-[#888] block uppercase mb-1">Minimum Contract Base Rate (INR per day/event)</label>
                <input
                  id="form-sup-rate"
                  type="number"
                  step="100"
                  value={newRate}
                  onChange={(e) => setNewRate(Number(e.target.value))}
                  className="w-full bg-brand-dark border border-[#333] rounded-lg px-3 py-2 text-white focus:outline-hidden focus:border-brand-gold focus:ring-1 focus:ring-brand-gold/30"
                />
              </div>

              <div className="pt-2">
                <button
                  id="form-sup-submit-btn"
                  type="submit"
                  className="w-full bg-brand-gold text-black font-bold py-3 rounded-lg border border-brand-gold hover:bg-[#b08e4d] transition flex items-center justify-center space-x-1.5 cursor-pointer"
                >
                  <PlusCircle className="w-4 h-4 text-black" />
                  <span>Verify Contractor & Lock Encrypted SLA</span>
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
