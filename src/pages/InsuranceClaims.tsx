import { Shield, FileWarning, Search, Gavel, ArrowRight, CheckCircle, AlertTriangle, Scale } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

export default function InsuranceClaims() {
  return (
    <div className="flex flex-col w-full bg-slate-50">
      {/* HEADER SECTION */}
      <section className="bg-navy py-16 sm:py-24 text-center px-4 sm:px-6 lg:px-8 border-b border-white/10">
        <div className="max-w-4xl mx-auto">
          <motion.div initial="hidden" animate="visible" variants={fadeIn}>
            <div className="w-16 h-16 bg-accent/20 rounded-2xl flex items-center justify-center mx-auto mb-6 text-accent">
              <Shield size={32} />
            </div>
            <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight mb-6">
              The Homeowner's Guide to <span className="text-accent">Indiana Storm Claims</span>
            </h1>
            <p className="text-xl text-slate-300 leading-relaxed font-medium max-w-3xl mx-auto">
              Under Indiana law, insurance policies are contracts of adhesion, meaning any ambiguity must be interpreted in your favor. 
              Here is everything you need to know to navigate the process and get the code-compliant restoration you deserve.
            </p>
          </motion.div>
        </div>
      </section>

      {/* CONTENT SECTIONS */}
      <section className="py-16 sm:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
          
          {/* Section 1 */}
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeIn} className="scroll-mt-32">
            <div className="flex items-center gap-4 mb-8 border-b border-slate-200 pb-4">
              <div className="w-12 h-12 rounded-full bg-navy text-white flex items-center justify-center flex-shrink-0">
                <Search size={24} />
              </div>
              <h2 className="font-heading text-3xl font-bold text-navy">1. Determining if a Claim Exists</h2>
            </div>
            <p className="text-lg text-slate-600 mb-6">
              The first step is identifying "direct physical loss." This is not limited to functional damage like a leaking roof. It also includes:
            </p>
            <div className="grid gap-6 sm:grid-cols-2">
              <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                <h3 className="font-bold text-navy text-lg flex items-center gap-2 mb-2">
                  <AlertTriangle size={18} className="text-orange-500" /> Sudden & Accidental Perils
                </h3>
                <p className="text-slate-600 leading-relaxed">
                  Damage originating directly from hail, driving wind, fire, or severe water events.
                </p>
              </div>
              <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                <h3 className="font-bold text-navy text-lg flex items-center gap-2 mb-2">
                  <AlertTriangle size={18} className="text-orange-500" /> Aesthetic Deficit
                </h3>
                <p className="text-slate-600 leading-relaxed">
                  In Indiana, if a repair results in a "conspicuous aesthetic deficit" (like mismatched shingles or siding) within a single field of vision, the building as a whole may be considered "damaged."
                </p>
              </div>
              <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm sm:col-span-2">
                <h3 className="font-bold text-navy text-lg flex items-center gap-2 mb-2">
                  <AlertTriangle size={18} className="text-orange-500" /> Code Non-Compliance
                </h3>
                <p className="text-slate-600 leading-relaxed">
                  A claim is often worth making if the current roof does not meet the 2020 Indiana Residential Code, as many standard insurance estimates fail to account for mandatory upgrades like a second course of Ice & Water Shield (IWS).
                </p>
              </div>
            </div>
          </motion.div>

          {/* Section 2 */}
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeIn}>
            <div className="flex items-center gap-4 mb-8 border-b border-slate-200 pb-4">
              <div className="w-12 h-12 rounded-full bg-navy text-white flex items-center justify-center flex-shrink-0">
                <FileWarning size={24} />
              </div>
              <h2 className="font-heading text-3xl font-bold text-navy">2. Navigating the Claim Process</h2>
            </div>
            <p className="text-lg text-slate-600 mb-6">
              Homeowners have "conditions precedent" they must follow to ensure their claim is not denied:
            </p>
            <ul className="space-y-4">
              {[
                { title: "Reporting", desc: "The loss must be reported \"immediately\" or \"as soon as reasonably possible\"." },
                { title: "Duty to Mitigate", desc: "Owners are required to make temporary repairs (like tarping) to prevent further damage. However, you should not make permanent repairs before an adjuster's inspection." },
                { title: "Sworn Proof of Loss (POL)", desc: "Carriers often request a POL within 60 days, which serves as a formal demand for the cost of repairs." },
                { title: "Examination Under Oath (EUO)", desc: "Insurers may require you to answer questions under oath. Failure to cooperate can result in a total denial of coverage." }
              ].map((item, idx) => (
                <li key={idx} className="flex gap-4 p-4 bg-white rounded-lg border border-slate-200 shadow-sm">
                  <div className="text-accent mt-1 flex-shrink-0"><CheckCircle size={20} /></div>
                  <div>
                    <span className="font-bold text-navy text-lg block mb-1">{item.title}</span>
                    <span className="text-slate-600 leading-relaxed">{item.desc}</span>
                  </div>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Section 3 */}
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeIn}>
            <div className="flex items-center gap-4 mb-8 border-b border-slate-200 pb-4">
              <div className="w-12 h-12 rounded-full bg-navy text-white flex items-center justify-center flex-shrink-0">
                <Search size={24} />
              </div>
              <h2 className="font-heading text-3xl font-bold text-navy">3. Auditing the Xactimate Payout</h2>
            </div>
            <p className="text-lg text-slate-600 mb-6">
              Adjusters often "narrowly scope" claims using software called Xactimate. We help homeowners realize they have a larger claim by identifying systematic omissions that typically represent 20% to 40% of the claim's true value:
            </p>
            
            <div className="space-y-6">
              <div className="bg-white p-6 md:p-8 rounded-2xl border-l-4 border-accent shadow-sm">
                <h3 className="font-bold text-xl text-navy mb-3">The "Hidden 9" Roofing Items</h3>
                <p className="text-slate-600 leading-relaxed">
                  Adjusters frequently omit separate line items for starter course shingles, ridge/hip caps, drip edges, and step flashing, incorrectly claiming they are "included in waste." We audit these scopes to ensure every component is accounted for.
                </p>
              </div>

              <div className="bg-white p-6 md:p-8 rounded-2xl border-l-4 border-accent shadow-sm">
                <h3 className="font-bold text-xl text-navy mb-3">GCOP (10 and 10)</h3>
                <p className="text-slate-600 leading-relaxed">
                  General Contractor Overhead and Profit adds 20% to the claim. Indiana follows the "Reasonably Likely" standard, meaning this markup is owed if it is likely a general contractor would be needed to coordinate multiple trades (e.g., roofing, siding, and gutters), regardless of whether one is actually hired.
                </p>
              </div>

              <div className="bg-white p-6 md:p-8 rounded-2xl border-l-4 border-accent shadow-sm">
                <h3 className="font-bold text-xl text-navy mb-3">Labor Depreciation</h3>
                <p className="text-slate-600 leading-relaxed">
                  Homeowners should be warned that in Indiana, carriers are generally permitted to depreciate the cost of labor as well as materials, which significantly lowers the initial check. We help navigate the recovery of depreciated funds upon work completion.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Section 4 */}
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeIn}>
            <div className="flex items-center gap-4 mb-8 border-b border-slate-200 pb-4">
              <div className="w-12 h-12 rounded-full bg-navy text-white flex items-center justify-center flex-shrink-0">
                <Scale size={24} />
              </div>
              <h2 className="font-heading text-3xl font-bold text-navy">4. Resolving Disputes</h2>
            </div>
            <p className="text-lg text-slate-600 mb-6">
              If you are being underpaid, you are not out of options. As your technical advocate, we guide you through Indiana's dispute resolution tools:
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="bg-slate-100 p-6 rounded-xl border border-slate-200">
                <h3 className="font-bold text-navy text-lg mb-2">The "Line of Sight" Rule</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  If shingles are discontinued, we use ITEL laboratory reports to prove a match is impossible. Indiana case law (e.g., <em>Erie Insurance Exchange v. Sams</em>) often requires the insurer to replace the entire area to achieve a reasonably uniform appearance.
                </p>
              </div>
              
              <div className="bg-slate-100 p-6 rounded-xl border border-slate-200">
                <h3 className="font-bold text-navy text-lg mb-2">The Appraisal Provision</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Most policies have a mandatory appraisal clause for disputes over the "amount of loss." This is a binding "mini-trial" involving two appraisers and an umpire, which can bypass the need for litigation.
                </p>
              </div>

              <div className="bg-slate-100 p-6 rounded-xl border border-slate-200">
                <h3 className="font-bold text-navy text-lg mb-2">The Two-Year Window</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  While many policies list a one-year limit to sue, Indiana Code § 27-1-13-17 mandates that residential homeowners have at least two years from the date of loss to bring an action against their insurer.
                </p>
              </div>

              <div className="bg-slate-100 p-6 rounded-xl border border-slate-200">
                <h3 className="font-bold text-navy text-lg mb-2">IDOI Complaint</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Filing a formal complaint with the Indiana Department of Insurance requires the carrier to provide a written report defending their actions within 20 business days.
                </p>
              </div>
            </div>
          </motion.div>

        </div>
      </section>

      {/* CTA SECTION */}
      <section className="bg-navy py-16 sm:py-24 text-center px-4">
        <div className="max-w-3xl mx-auto">
          <Gavel size={48} className="text-accent mx-auto mb-6" />
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-white mb-6">
            You Don't Have to Fight the Insurance Company Alone
          </h2>
          <p className="text-lg text-slate-300 mb-10 leading-relaxed font-medium">
            Our team understands the Indiana Residential Code and how to navigate Xactimate estimates. 
            We ensure you get a full, code-compliant restoration.
          </p>
          <Link to="/contact" className="inline-flex items-center justify-center gap-2 bg-accent hover:bg-accent-hover text-white px-8 py-4 rounded-md font-bold text-lg transition-all shadow-xl hover:scale-105">
            Request Your Free Inspection
            <ArrowRight size={20} />
          </Link>
        </div>
      </section>

    </div>
  );
}
