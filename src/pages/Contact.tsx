import React, { useState } from "react";
import { Mail, Phone, MapPin, CheckCircle, AlertCircle } from "lucide-react";
import { motion } from "motion/react";
import { cn } from "../lib/utils";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    details: "",
  });
  
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage("");

    try {
      const gasUrl = import.meta.env.VITE_GAS_WEB_APP_URL;
      
      if (!gasUrl) {
        throw new Error("Form configuration is missing. Please contact us directly by phone.");
      }

      const response = await fetch(gasUrl, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({
          ...formData,
          action: "submitContact"
        }),
      });

      const result = await response.json();

      if (result.success) {
        setStatus("success");
      } else {
        throw new Error(result.error || "An unknown error occurred.");
      }
    } catch (error: any) {
      console.error("Submission error:", error);
      setStatus("error");
      setErrorMessage(error.message || "Failed to stringify request. Please try again or call us directly.");
    }
  };

  return (
    <div className="min-h-[80vh] bg-slate-50 py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-navy tracking-tight mb-6"
          >
            Request Your <span className="text-accent text-transparent bg-clip-text bg-gradient-to-r from-accent to-orange-400">Free Inspection</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-storm-dark"
          >
            Fill out the form below and one of our storm damage experts will contact you shortly to schedule an evaluation.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Form Side */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-2xl p-8 sm:p-10 shadow-xl shadow-slate-200/50 border border-slate-100"
          >
            {status === "success" ? (
              <div className="flex flex-col items-center justify-center h-full min-h-[300px] text-center">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6">
                  <CheckCircle size={40} className="text-green-600" />
                </div>
                <h3 className="font-heading text-2xl font-bold text-navy mb-4">Request Received!</h3>
                <p className="text-storm-dark mb-6">
                  Thank you for reaching out, {formData.name}. We've sent a confirmation email to {formData.email}. Our team will call you shortly at {formData.phone} to set up your inspection.
                </p>
                <button 
                  onClick={() => {
                    setStatus("idle");
                    setFormData({name: "", email: "", phone: "", details: ""});
                  }}
                  className="text-accent font-semibold hover:text-accent-hover underline underline-offset-4"
                >
                  Submit another request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {status === "error" && (
                  <div className="p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3 text-red-700">
                    <AlertCircle size={20} className="mt-0.5 shrink-0" />
                    <p className="text-sm font-medium">{errorMessage}</p>
                  </div>
                )}
              
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="name" className="block text-sm font-semibold text-navy">Full Name <span className="text-accent">*</span></label>
                    <input 
                      id="name" name="name" type="text" required
                      value={formData.name} onChange={handleChange}
                      className="w-full px-4 py-3 rounded-md border border-slate-300 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all placeholder:text-slate-400"
                      placeholder="John Doe"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="phone" className="block text-sm font-semibold text-navy">Phone Number <span className="text-accent">*</span></label>
                    <input 
                      id="phone" name="phone" type="tel" required
                      value={formData.phone} onChange={handleChange}
                      className="w-full px-4 py-3 rounded-md border border-slate-300 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all placeholder:text-slate-400"
                      placeholder="(555) 000-0000"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="email" className="block text-sm font-semibold text-navy">Email Address <span className="text-accent">*</span></label>
                  <input 
                    id="email" name="email" type="email" required
                    value={formData.email} onChange={handleChange}
                    className="w-full px-4 py-3 rounded-md border border-slate-300 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all placeholder:text-slate-400"
                    placeholder="john@example.com"
                  />
                  <p className="text-xs text-slate-500">We'll send your confirmation here.</p>
                </div>

                <div className="space-y-2">
                  <label htmlFor="details" className="block text-sm font-semibold text-navy">Property / Damage Details</label>
                  <textarea 
                    id="details" name="details" rows={4}
                    value={formData.details} onChange={handleChange}
                    className="w-full px-4 py-3 rounded-md border border-slate-300 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all placeholder:text-slate-400 resize-none"
                    placeholder="Was there a recent storm? Seeing missing shingles or leaks?"
                  />
                </div>

                <button 
                  type="submit" 
                  disabled={status === "submitting"}
                  className={cn(
                    "w-full py-4 rounded-md font-bold text-white transition-all shadow-md flex justify-center items-center gap-2",
                    status === "submitting" ? "bg-accent/70 cursor-not-allowed" : "bg-accent hover:bg-accent-hover hover:shadow-lg hover:shadow-accent/25"
                  )}
                >
                  {status === "submitting" ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Sending Request...
                    </>
                  ) : "Request Free Inspection"}
                </button>
              </form>
            )}
          </motion.div>

          {/* Contact Info Side */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col space-y-10"
          >
            <div>
              <h3 className="font-heading text-2xl font-bold text-navy mb-6">Need Immediate Assistance?</h3>
              <p className="text-lg text-storm-dark mb-8">
                If you have an active leak, a fallen tree, or need emergency roof tarping, please call us immediately. Our emergency response team is available 24/7.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-navy flex items-center justify-center text-white flex-shrink-0">
                    <Phone size={24} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-1">Call Us 24/7</p>
                    <a href="tel:5550198273" className="text-2xl font-bold text-navy hover:text-accent transition-colors">(555) 019-8273</a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-navy/5 border border-slate-200 flex items-center justify-center text-navy flex-shrink-0">
                    <Mail size={24} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-1">Email</p>
                    <a href="mailto:inspections@inrestorationroofing.com" className="text-lg font-medium text-navy hover:text-accent transition-colors">inspections@inrestorationroofing.com</a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-navy/5 border border-slate-200 flex items-center justify-center text-navy flex-shrink-0">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-1">Headquarters</p>
                    <p className="text-lg font-medium text-navy">123 Storm Watch Lane<br/>Indianapolis, IN 46204</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-navy text-white rounded-2xl p-8 border border-white/10 mt-auto">
              <h4 className="font-heading text-xl font-bold mb-3">Our Guarantee</h4>
              <p className="text-slate-300">
                If we don't find damage, you pay nothing. If we do find damage and your insurance denies the claim, you owe us nothing for the time spent advocating for you.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
