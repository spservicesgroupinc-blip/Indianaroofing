import { Link } from "react-router-dom";
import { CheckCircle, ArrowRight, HomeIcon, FileText, UserPlus, Star, MapPin, Phone } from "lucide-react";
import { motion } from "motion/react";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      {/* HERO SECTION */}
      <section className="relative w-full bg-navy py-24 sm:py-32 flex items-center justify-center overflow-hidden min-h-[70vh]">
        {/* Abstract storm background representation */}
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-br from-navy-dark via-navy to-storm-dark" />
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-700 via-navy to-transparent opacity-40 mix-blend-overlay"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full text-center sm:text-left">
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="max-w-3xl"
          >
            <motion.div variants={fadeIn} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-slate-200 border border-white/20 text-sm font-medium mb-6">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse"></span>
              Emergency Roof Tarps & Inspections Available
            </motion.div>
            
            <motion.h1 variants={fadeIn} className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white tracking-tight leading-tight mb-6">
              Storm Hit? <br className="hidden sm:block"/>
              <span className="text-slate-300">We Handle the Insurance</span>
              <br/> So You Don't Have To.
            </motion.h1>
            
            <motion.p variants={fadeIn} className="text-lg sm:text-xl text-slate-400 mb-10 max-w-2xl leading-relaxed">
              Don't let roof damage turn into a financial nightmare. Our expert team 
              inspects your roof, documents the damage, and handles your entire insurance claim.
            </motion.p>
            
            <motion.div variants={fadeIn} className="flex flex-col sm:flex-row gap-4 sm:items-center">
              <Link to="/contact" className="bg-accent hover:bg-accent-hover text-white px-8 py-4 rounded-md font-bold text-lg transition-all shadow-lg hover:shadow-accent/25 flex items-center justify-center gap-2 group">
                Get a Free Inspection
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <a href="tel:5550198273" className="px-8 py-4 rounded-md font-semibold text-white border border-white/20 hover:bg-white/5 transition-colors flex items-center justify-center">
                Call (555) 019-8273
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* HOW IT WORKS SECTION */}
      <section id="how-it-works" className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-navy tracking-tight mb-4">How It Works</h2>
            <p className="text-lg text-storm-dark">
              A streamlined, stress-free process designed to get your home fully repaired quickly.
            </p>
          </div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 relative"
          >
            {/* Steps connection line (desktop only) */}
            <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-0.5 bg-slate-200" />
            
            <motion.div variants={fadeIn} className="relative z-10 flex flex-col items-center text-center group">
              <div className="w-24 h-24 rounded-2xl bg-white shadow-xl shadow-slate-200/50 flex items-center justify-center mb-6 group-hover:-translate-y-2 transition-transform duration-300">
                <HomeIcon size={40} className="text-accent" />
              </div>
              <h3 className="font-heading text-xl font-bold text-navy mb-3">1. Free Inspection</h3>
              <p className="text-storm-dark">We perform a comprehensive, drone-assisted roof inspection to identify wind and hail damage.</p>
            </motion.div>

            <motion.div variants={fadeIn} className="relative z-10 flex flex-col items-center text-center group">
              <div className="w-24 h-24 rounded-2xl bg-white shadow-xl shadow-slate-200/50 flex items-center justify-center mb-6 group-hover:-translate-y-2 transition-transform duration-300">
                <FileText size={40} className="text-accent" />
              </div>
              <h3 className="font-heading text-xl font-bold text-navy mb-3">2. We File Your Claim</h3>
              <p className="text-storm-dark">Our insurance experts interface directly with your adjuster to ensure your claim is fully approved.</p>
            </motion.div>

            <motion.div variants={fadeIn} className="relative z-10 flex flex-col items-center text-center group">
              <div className="w-24 h-24 rounded-2xl bg-white shadow-xl shadow-slate-200/50 flex items-center justify-center mb-6 group-hover:-translate-y-2 transition-transform duration-300">
                <CheckCircle size={40} className="text-accent" />
              </div>
              <h3 className="font-heading text-xl font-bold text-navy mb-3">3. New Roof Installed</h3>
              <p className="text-storm-dark">Top-tier materials, expert installation, and a lifetime warranty ensuring peace of mind.</p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* WHY US SECTION */}
      <section id="why-us" className="py-24 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn}
            >
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-navy tracking-tight mb-6">
                Why Indiana Homeowners Trust Us
              </h2>
              <p className="text-lg text-storm-dark mb-8">
                Replacing a roof shouldn't drain your bank account. If your home has suffered storm damage, we fight to get you a full replacement covered by your insurance company.
              </p>
              
              <ul className="space-y-6">
                {[
                  "Licensed & Insured Indiana Contractor",
                  "Former Insurance Adjusters on Staff",
                  "Zero Out-of-Pocket Cost outside your deductible",
                  "Premium Materials with Lifetime Warranties"
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-4">
                    <div className="mt-1 bg-green-100 p-1 rounded-full text-green-600 flex-shrink-0">
                      <CheckCircle size={20} />
                    </div>
                    <span className="text-lg font-medium text-navy">{item}</span>
                  </li>
                ))}
              </ul>
              
              <div className="mt-10">
                <Link to="/contact" className="inline-flex items-center font-bold text-accent hover:text-accent-hover gap-2 transition-colors">
                  Speak to an expert today <ArrowRight size={18} />
                </Link>
              </div>
            </motion.div>
            
            <motion.div 
               initial={{ opacity: 0, scale: 0.95 }}
               whileInView={{ opacity: 1, scale: 1 }}
               transition={{ duration: 0.6 }}
               viewport={{ once: true }}
               className="bg-navy rounded-2xl p-8 sm:p-12 text-white shadow-2xl relative overflow-hidden"
            >
              <div className="absolute -right-20 -top-20 w-64 h-64 bg-accent/20 rounded-full blur-3xl" />
              <div className="relative z-10">
                <UserPlus size={48} className="text-accent mb-6" />
                <h3 className="font-heading text-2xl font-bold mb-4">Did You Know?</h3>
                <p className="text-slate-300 text-lg leading-relaxed mb-6">
                  Most homeowners are unaware that severe wind or hail damage is fully covered by their homeowner's insurance policy. Time limitations apply after a weather event to file a claim.
                </p>
                <div className="p-4 bg-white/10 border border-white/20 rounded-lg">
                  <p className="font-semibold text-white">
                    Act fast. Get your complimentary inspection before the claim window closes.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SERVICE AREAS SECTION */}
      <section id="service-areas" className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <MapPin size={48} className="mx-auto text-slate-400 mb-6" />
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-navy tracking-tight mb-4">Service Areas</h2>
          <p className="text-lg text-storm-dark max-w-2xl mx-auto mb-12">
            Responding rapidly across Indiana. Wherever the storm hits, we're ready to deploy.
          </p>
          
          <div className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto">
            {["Indianapolis", "Carmel", "Fishers", "Noblesville", "Bloomington", "Lafayette", "Fort Wayne", "Evansville", "South Bend", "Terre Haute"].map((city) => (
              <span key={city} className="px-6 py-3 bg-white border border-slate-200 shadow-sm rounded-full text-navy font-medium hover:border-accent hover:text-accent transition-colors cursor-default">
                {city}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24 bg-navy text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-heading text-3xl md:text-4xl font-bold tracking-tight mb-4">What Our Clients Say</h2>
            <div className="w-24 h-1 bg-accent mx-auto rounded-full"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { text: "After the massive hail storm, I was dreading the cost of a new roof. Indiana Roofing Restoration handled EVERYTHING with my insurance. I paid nothing out of pocket!", name: "Sarah M.", loc: "Carmel, IN" },
              { text: "Their crew was professional, fast, and left my property cleaner than when they arrived. The new roof looks incredible. Highly recommend to everyone in the area.", name: "David T.", loc: "Indianapolis, IN" },
              { text: "I didn't even know I had roof damage until they did a free drone inspection. They got the entire roof approved through State Farm. Super seamless process.", name: "Jessica R.", loc: "Fishers, IN" },
            ].map((t, i) => (
              <div key={i} className="bg-navy-dark p-8 rounded-2xl border border-white/10">
                <div className="flex gap-1 text-accent mb-6">
                  {[...Array(5)].map((_, j) => <Star key={j} size={20} fill="currentColor" />)}
                </div>
                <p className="text-slate-300 text-lg mb-8 italic">"{t.text}"</p>
                <div>
                  <p className="font-bold">{t.name}</p>
                  <p className="text-sm text-slate-500">{t.loc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-24 bg-accent text-white text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-4xl md:text-5xl font-bold tracking-tight mb-6">
            Don't Wait Until It Leaks
          </h2>
          <p className="text-xl md:text-2xl text-white/90 mb-10 font-medium">
            Schedule your free, zero-obligation storm damage inspection today.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/contact" className="bg-navy hover:bg-navy-dark text-white px-8 py-4 rounded-md font-bold text-lg transition-colors shadow-xl">
              Get Started Now
            </Link>
            <a href="tel:5550198273" className="px-8 py-4 rounded-md font-bold text-lg border-2 border-white/30 hover:bg-white/10 transition-colors flex items-center justify-center gap-2">
              <Phone size={20} /> (555) 019-8273
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
