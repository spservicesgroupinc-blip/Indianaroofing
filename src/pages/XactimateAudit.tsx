import { FileSearch, AlertCircle, DollarSign, Hammer, ArrowRight, ShieldAlert, BookOpen, Layers } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

export default function XactimateAudit() {
  return (
    <div className="flex flex-col w-full bg-slate-50">
      {/* HERO SECTION */}
      <section className="bg-slate-950 py-20 sm:py-32 text-center px-4 sm:px-6 lg:px-8 border-b border-orange-500/20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900 via-slate-950 to-slate-950"></div>
        <div className="max-w-4xl mx-auto relative z-10">
          <motion.div initial="hidden" animate="visible" variants={fadeIn}>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-orange-500/10 text-orange-400 border border-orange-500/20 text-sm font-bold uppercase tracking-widest mb-8">
              <FileSearch size={16} />
              The Xactimate Audit
            </div>
            <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-slate-100 tracking-tighter uppercase leading-[1.1] mb-6">
              Insurance Estimates Miss <br />
              <span className="text-orange-500">20% to 40%</span> Of Your Claim
            </h1>
            <p className="text-xl text-slate-400 font-medium max-w-3xl mx-auto leading-relaxed">
              An analysis of Indiana claims reveals that Xactimate estimates frequently contain systematic omissions. Because every distinct task must be explicitly coded, adjusters often "narrowly scope" jobs, leaving thousands of dollars off your settlement.
            </p>
          </motion.div>
        </div>
      </section>

      {/* CONTENT SECTIONS */}
      <section className="py-16 sm:py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* High-Frequency Roofing Omissions */}
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={fadeIn} className="bg-white p-8 rounded border border-slate-200 shadow-sm">
              <div className="w-12 h-12 bg-slate-100 rounded flex items-center justify-center mb-6">
                <Hammer className="text-slate-900" size={24} />
              </div>
              <h2 className="font-sans font-black text-xl uppercase tracking-tighter text-slate-900 mb-4">1. High-Frequency Roofing Omissions</h2>
              <p className="text-slate-600 mb-6 font-medium leading-relaxed">Adjusters often exclude peripheral components by incorrectly claiming they are "included in the waste factor" or part of the field shingle price.</p>
              <ul className="space-y-4">
                <li className="flex gap-3"><AlertCircle className="shrink-0 text-orange-500 mt-0.5" size={18} /> <div><strong className="text-slate-900">Starter Course Shingles (RFG ASTR):</strong> Required for wind warranties. They have distinct labor/material rates and should not be buried in waste.</div></li>
                <li className="flex gap-3"><AlertCircle className="shrink-0 text-orange-500 mt-0.5" size={18} /> <div><strong className="text-slate-900">Ridge & Hip Caps (RFG RIDGC):</strong> Modern architectural roofs require specialized, factory-made caps, not "cut 3-tab" shingles.</div></li>
                <li className="flex gap-3"><AlertCircle className="shrink-0 text-orange-500 mt-0.5" size={18} /> <div><strong className="text-slate-900">Drip Edge (RFG DRIP):</strong> Required by the 2020 Indiana Residential Code at both eaves and rake edges. It cannot be reused.</div></li>
                <li className="flex gap-3"><AlertCircle className="shrink-0 text-orange-500 mt-0.5" size={18} /> <div><strong className="text-slate-900">Valley Lining (RFG VMTL):</strong> Metal is required for open valleys and is destroyed during tear-off.</div></li>
                <li className="flex gap-3"><AlertCircle className="shrink-0 text-orange-500 mt-0.5" size={18} /> <div><strong className="text-slate-900">Painting (PNT):</strong> Labor and materials to prime and paint vents/pipes to match the new roof.</div></li>
              </ul>
            </motion.div>

            {/* Indiana-Specific Code Compliance */}
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={fadeIn} className="bg-white p-8 rounded border border-slate-200 shadow-sm">
              <div className="w-12 h-12 bg-slate-100 rounded flex items-center justify-center mb-6">
                <BookOpen className="text-slate-900" size={24} />
              </div>
              <h2 className="font-sans font-black text-xl uppercase tracking-tighter text-slate-900 mb-4">2. Indiana-Specific Code</h2>
              <p className="text-slate-600 mb-6 font-medium leading-relaxed">Standard policies restore a home to "pre-loss" condition, but Indiana law often triggers coverage for mandatory modern upgrades.</p>
              <ul className="space-y-4">
                <li className="flex gap-3"><AlertCircle className="shrink-0 text-orange-500 mt-0.5" size={18} /> <div><strong className="text-slate-900">"Double Roll" Ice & Water Shield:</strong> The IRC requires this barrier to reach a point 24 inches inside the exterior wall line. Because of soffit overhangs, a single 36-inch roll is often insufficient.</div></li>
                <li className="flex gap-3"><AlertCircle className="shrink-0 text-orange-500 mt-0.5" size={18} /> <div><strong className="text-slate-900">Kick-out Flashing:</strong> Required by current code at wall-roof intersections but rarely present in initial insurance estimates.</div></li>
              </ul>
            </motion.div>

            {/* Siding and Building Envelope */}
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={fadeIn} className="bg-white p-8 rounded border border-slate-200 shadow-sm">
              <div className="w-12 h-12 bg-slate-100 rounded flex items-center justify-center mb-6">
                <Layers className="text-slate-900" size={24} />
              </div>
              <h2 className="font-sans font-black text-xl uppercase tracking-tighter text-slate-900 mb-4">3. Siding & Building Envelope</h2>
              <p className="text-slate-600 mb-6 font-medium leading-relaxed">Siding estimates often use a general "catch-all" line item that misses labor-intensive trim work.</p>
              <ul className="space-y-4">
                <li className="flex gap-3"><AlertCircle className="shrink-0 text-orange-500 mt-0.5" size={18} /> <div><strong className="text-slate-900">Accessory Components:</strong> Overlooked corner posts, J-channel, and F-channel have unique labor requirements and are excluded from panel prices.</div></li>
                <li className="flex gap-3"><AlertCircle className="shrink-0 text-orange-500 mt-0.5" size={18} /> <div><strong className="text-slate-900">Window & Door Wrapping:</strong> Labor to wrap wood frames with aluminum coil is a distinct trade.</div></li>
                <li className="flex gap-3"><AlertCircle className="shrink-0 text-orange-500 mt-0.5" size={18} /> <div><strong className="text-slate-900">Grade Discrepancies:</strong> Xactimate defaults to standard grade. Premium siding needs ITEL testing for correct unit pricing.</div></li>
              </ul>
            </motion.div>

            {/* Indirect Costs */}
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={fadeIn} className="bg-white p-8 rounded border border-slate-200 shadow-sm">
              <div className="w-12 h-12 bg-slate-100 rounded flex items-center justify-center mb-6">
                <DollarSign className="text-slate-900" size={24} />
              </div>
              <h2 className="font-sans font-black text-xl uppercase tracking-tighter text-slate-900 mb-4">4. Indirect Costs & Logistics</h2>
              <p className="text-slate-600 mb-6 font-medium leading-relaxed">Adjusters often calculate the simplest path but ignore real-world logistics.</p>
              <ul className="space-y-4">
                <li className="flex gap-3"><AlertCircle className="shrink-0 text-orange-500 mt-0.5" size={18} /> <div><strong className="text-slate-900">GCOP (10 and 10):</strong> General Contractor Overhead & Profit. In Indiana, if multiple trades are needed, this 20% markup should be included.</div></li>
                <li className="flex gap-3"><AlertCircle className="shrink-0 text-orange-500 mt-0.5" size={18} /> <div><strong className="text-slate-900">Sales Tax:</strong> An unavoidable cost of repair that must be included to make the insured "whole."</div></li>
                <li className="flex gap-3"><AlertCircle className="shrink-0 text-orange-500 mt-0.5" size={18} /> <div><strong className="text-slate-900">Debris Management:</strong> Dumpster rental fees and tonnage overages are frequently missed.</div></li>
                <li className="flex gap-3"><AlertCircle className="shrink-0 text-orange-500 mt-0.5" size={18} /> <div><strong className="text-slate-900">Pitch & Height Modifiers:</strong> Misrecording pitch or missing a second story underfunds the labor component by 15% to 20%.</div></li>
              </ul>
            </motion.div>

            {/* Detach and Reset */}
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={fadeIn} className="bg-white p-8 rounded border border-slate-200 shadow-sm md:col-span-2 max-w-3xl mx-auto w-full">
              <div className="w-12 h-12 bg-slate-100 rounded flex items-center justify-center mb-6">
                <ShieldAlert className="text-slate-900" size={24} />
              </div>
              <h2 className="font-sans font-black text-xl uppercase tracking-tighter text-slate-900 mb-4">5. Detach and Reset (D&R) of Equipment</h2>
              <p className="text-slate-600 mb-6 font-medium leading-relaxed">Adjusters frequently miss the costs associated with manipulating rooftop or exterior items.</p>
              <ul className="grid sm:grid-cols-2 gap-4">
                <li className="flex gap-3"><AlertCircle className="shrink-0 text-orange-500 mt-0.5" size={18} /> <div><strong className="text-slate-900">Satellite Dishes:</strong> Requires detachment and professional recalibration.</div></li>
                <li className="flex gap-3"><AlertCircle className="shrink-0 text-orange-500 mt-0.5" size={18} /> <div><strong className="text-slate-900">Solar Panels:</strong> A significant expense often requiring a separate electrical trade.</div></li>
                <li className="flex gap-3"><AlertCircle className="shrink-0 text-orange-500 mt-0.5" size={18} /> <div><strong className="text-slate-900">Shutters:</strong> Brittle plastic clips often break during removal, necessitating replacement or specialized labor to handle carefully.</div></li>
              </ul>
            </motion.div>

          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="bg-orange-500 py-20 text-center px-4">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-sans font-black text-3xl sm:text-4xl text-slate-950 uppercase tracking-tighter mb-6">
            Get Your Free Xactimate Audit
          </h2>
          <p className="text-lg text-slate-900 mb-10 font-medium">
            Don't accept the initial insurance offer without a professional review. Our experts will identify missing items and ensure your claim is fully funded for a proper restoration.
          </p>
          <Link to="/contact" className="inline-flex items-center justify-center gap-2 bg-slate-950 hover:bg-slate-800 text-slate-100 px-8 py-4 rounded font-black uppercase tracking-tight transition-all shadow-xl hover:-translate-y-1">
            Request an Audit Now
            <ArrowRight size={20} />
          </Link>
        </div>
      </section>

    </div>
  );
}
