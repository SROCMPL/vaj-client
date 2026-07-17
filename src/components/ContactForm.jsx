"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Clock, Phone, MapPin, Send, CheckCircle2, AlertCircle } from "lucide-react";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    countryCode: "+91",
    phone: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const countryCodes = [
    { code: "+91", country: "IN", label: "India (+91)" },
    { code: "+1", country: "US", label: "United States (+1)" },
    { code: "+44", country: "GB", label: "United Kingdom (+44)" },
    { code: "+61", country: "AU", label: "Australia (+61)" },
    { code: "+971", country: "AE", label: "UAE (+971)" },
    { code: "+65", country: "SG", label: "Singapore (+65)" },
  ];

  const validate = () => {
    let tempErrors = {};
    
    // Name validation
    if (!formData.name.trim()) {
      tempErrors.name = "Full Name is required.";
    } else if (formData.name.trim().length < 3) {
      tempErrors.name = "Name must be at least 3 characters.";
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email) {
      tempErrors.email = "Email Address is required.";
    } else if (!emailRegex.test(formData.email)) {
      tempErrors.email = "Please enter a valid email address.";
    }

    // Phone validation
    const phoneRegex = /^\d{10}$/;
    if (!formData.phone) {
      tempErrors.phone = "Phone number is required.";
    } else if (!phoneRegex.test(formData.phone.replace(/[\s-]/g, ""))) {
      tempErrors.phone = "Please enter a valid 10-digit number.";
    }

    // Message validation
    if (!formData.message.trim()) {
      tempErrors.message = "Message / Brief details are required.";
    } else if (formData.message.trim().length < 15) {
      tempErrors.message = "Please explain your project in at least 15 characters.";
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      
      if (!res.ok) {
        throw new Error(data.error || "Server responded with an error.");
      }

      console.log("Form submission response:", data);
      setIsSubmitted(true);
      
      // Reset form fields
      setFormData({
        name: "",
        email: "",
        countryCode: "+91",
        phone: "",
        message: "",
      });
    } catch (err) {
      console.error("Submission failed:", err);
      setErrors({ form: err.message || "Submission failed. Please check your connection." });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 md:py-24 bg-background scroll-mt-10 transition-colors duration-350">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-stretch">
          
          {/* Info Side Column */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <span className="text-secondary font-bold text-xs tracking-widest uppercase mb-3 block">
                // CONTACT US
              </span>
              <h2 className="text-2xl sm:text-3xl font-sans font-black leading-tight text-foreground tracking-tight mb-4">
                Let's Build <br />
                Your Custom <span className="text-primary">Architecture.</span>
              </h2>
              <p className="text-text-muted text-xs sm:text-sm leading-relaxed mb-8 text-justify">
                Have an app idea, a serverless strategy, or a scaling challenge you want to address? Shoot us a message. Our directors will get back to you within 24 business hours.
              </p>
            </div>

            <div className="flex flex-col gap-4 bg-card-bg p-6 rounded-2xl border border-card-border shadow-md">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-primary/5 flex items-center justify-center border border-primary/10 text-primary shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[9px] font-black text-text-muted uppercase tracking-widest leading-none">
                    GENERAL INQUIRIES
                  </p>
                  <a
                    href="mailto:contact@vajonlineservices.com"
                    className="text-xs font-bold text-foreground hover:text-primary transition-colors mt-1 block"
                  >
                    contact@vajonlineservices.com
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-primary/5 flex items-center justify-center border border-primary/10 text-primary shrink-0">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[9px] font-black text-text-muted uppercase tracking-widest leading-none">
                    BUSINESS HOURS
                  </p>
                  <p className="text-xs font-bold text-foreground mt-1 leading-none">
                    Mon - Sat (09:00 - 18:00 EST)
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-primary/5 flex items-center justify-center border border-primary/10 text-primary shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[9px] font-black text-text-muted uppercase tracking-widest leading-none">
                    CALL OR WHATSAPP
                  </p>
                  <a
                    href="tel:+919955668888"
                    className="text-xs font-bold text-foreground hover:text-primary transition-colors mt-1 block"
                  >
                    +91 99556 68888
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-primary/5 flex items-center justify-center border border-primary/10 text-primary shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[9px] font-black text-text-muted uppercase tracking-widest leading-none">
                    OFFICE ADDRESS
                  </p>
                  <p className="text-xs font-bold text-foreground mt-1">
                    Hinjawadi IT Park, Pune, Maharashtra, IN
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Form Side Column */}
          <div className="lg:col-span-7">
            <div className="bg-card-bg border border-card-border rounded-3xl p-6 md:p-8 shadow-lg h-full flex flex-col justify-between">
              <AnimatePresence mode="wait">
                {!isSubmitted ? (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    noValidate
                    className="space-y-4"
                  >
                    {/* General Form Error Message */}
                    {errors.form && (
                      <div className="text-xs text-red-500 font-bold bg-red-500/5 border border-red-500/10 p-3 rounded-xl flex items-center gap-2">
                        <AlertCircle className="w-4 h-4" />
                        {errors.form}
                      </div>
                    )}

                    {/* Name */}
                    <div>
                      <label className="text-[9px] font-black text-text-muted uppercase tracking-widest mb-1.5 block">
                        Full Name
                      </label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => handleInputChange("name", e.target.value)}
                        placeholder="e.g. Rahul Sharma"
                        className={`w-full bg-input-bg border ${
                          errors.name ? "border-red-500/50 focus:border-red-500" : "border-input-border focus:border-primary"
                        } rounded-xl px-4 py-3 text-xs focus:outline-none transition-all text-foreground placeholder-zinc-500`}
                      />
                      {errors.name && (
                        <p className="text-red-500 text-[10px] mt-1.5 font-semibold flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" />
                          {errors.name}
                        </p>
                      )}
                    </div>

                    {/* Email */}
                    <div>
                      <label className="text-[9px] font-black text-text-muted uppercase tracking-widest mb-1.5 block">
                        Email Address
                      </label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleInputChange("email", e.target.value)}
                        placeholder="e.g. rahul@example.com"
                        className={`w-full bg-input-bg border ${
                          errors.email ? "border-red-500/50 focus:border-red-500" : "border-input-border focus:border-primary"
                        } rounded-xl px-4 py-3 text-xs focus:outline-none transition-all text-foreground placeholder-zinc-500`}
                      />
                      {errors.email && (
                        <p className="text-red-500 text-[10px] mt-1.5 font-semibold flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" />
                          {errors.email}
                        </p>
                      )}
                    </div>

                    {/* Phone Number with Country Code */}
                    <div>
                      <label className="text-[9px] font-black text-text-muted uppercase tracking-widest mb-1.5 block">
                        Phone Number
                      </label>
                      <div className="flex gap-2">
                        <select
                          value={formData.countryCode}
                          onChange={(e) => handleInputChange("countryCode", e.target.value)}
                          className="bg-input-bg border border-input-border rounded-xl px-3 py-3 text-xs focus:outline-none focus:border-primary transition-all text-foreground cursor-pointer font-bold"
                        >
                          {countryCodes.map((c) => (
                            <option key={c.code} value={c.code} className="bg-background text-foreground">
                              {c.country} ({c.code})
                            </option>
                          ))}
                        </select>
                        <input
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => handleInputChange("phone", e.target.value)}
                          placeholder="98765 43210"
                          className={`flex-1 bg-input-bg border ${
                            errors.phone ? "border-red-500/50 focus:border-red-500" : "border-input-border focus:border-primary"
                          } rounded-xl px-4 py-3 text-xs focus:outline-none transition-all text-foreground placeholder-zinc-500`}
                        />
                      </div>
                      {errors.phone && (
                        <p className="text-red-500 text-[10px] mt-1.5 font-semibold flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" />
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    {/* Message */}
                    <div>
                      <label className="text-[9px] font-black text-text-muted uppercase tracking-widest mb-1.5 block">
                        Message / Project Brief
                      </label>
                      <textarea
                        rows={4}
                        value={formData.message}
                        onChange={(e) => handleInputChange("message", e.target.value)}
                        placeholder="Tell us about your brand goals, cloud deployments, or custom APIs..."
                        className={`w-full bg-input-bg border ${
                          errors.message ? "border-red-500/50 focus:border-red-500" : "border-input-border focus:border-primary"
                        } rounded-xl px-4 py-3 text-xs focus:outline-none transition-all text-foreground placeholder-zinc-500 resize-none`}
                      />
                      {errors.message && (
                        <p className="text-red-500 text-[10px] mt-1.5 font-semibold flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" />
                          {errors.message}
                        </p>
                      )}
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-3.5 bg-primary text-white hover:bg-primary-dark rounded-xl font-bold text-xs tracking-wider uppercase transition-all duration-300 shadow-md flex items-center justify-center gap-1.5 active:scale-97 disabled:opacity-75 disabled:cursor-not-allowed cursor-pointer"
                    >
                      {isSubmitting ? (
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      ) : (
                        <>
                          Send Request
                          <Send className="w-3.5 h-3.5" />
                        </>
                      )}
                    </button>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-center justify-center text-center py-10 px-4 h-full animate-fadeIn"
                  >
                    <div className="w-12 h-12 bg-primary/10 border border-primary/20 text-primary flex items-center justify-center rounded-full mb-4 animate-bounce">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <h3 className="font-sans font-black text-lg text-foreground mb-2">
                      Inquiry Logged!
                    </h3>
                    <p className="text-text-muted text-xs max-w-xs mb-8 leading-relaxed">
                      Thank you for contacting VAJ Online Services. Your request has been successfully saved to our cluster database, and our directors will contact you at your email/phone within 24 hours.
                    </p>
                    <button
                      onClick={() => setIsSubmitted(false)}
                      className="px-5 py-2.5 border border-card-border hover:border-primary hover:text-primary rounded-xl text-[10px] font-bold text-text-muted transition-all duration-300 cursor-pointer"
                    >
                      Submit Another Inquiry
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
