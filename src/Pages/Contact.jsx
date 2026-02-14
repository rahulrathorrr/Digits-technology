import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Mail, 
  Globe, 
  Send, 
  CheckCircle2, 
  User, 
  Building2, 
  Phone, 
  MessageSquare 
} from 'lucide-react';

const Contact = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Form submit handler to simulate sending data
  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call / network delay (1.5 seconds)
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1500);
  };

  const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <div className="w-full bg-[#F9F9FB] font-sans text-gray-800 min-h-screen">
      
      {/* ================= HERO BANNER ================= */}
      <section className="relative w-full bg-[#1A2E5A] py-20 flex items-center justify-center overflow-hidden">
        {/* Subtle Background Pattern */}
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle at 2px 2px, white 1px, transparent 0)", backgroundSize: "32px 32px" }}></div>
        
        <motion.div 
          className="relative z-10 text-center px-4"
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-wide">
            Connect With Us
          </h1>
          <div className="w-16 h-1 bg-[#F39C12] mx-auto rounded-full"></div>
        </motion.div>
      </section>

      {/* ================= CONTACT SECTION ================= */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto -mt-10 relative z-20">
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden flex flex-col lg:flex-row border border-gray-100">
          
          {/* LEFT COLUMN: Contact Info */}
          <motion.div 
            className="lg:w-2/5 bg-gradient-to-br from-[#1A2E5A] to-[#112040] p-10 md:p-12 text-white flex flex-col justify-between relative overflow-hidden"
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
          >
            {/* Decorative circles */}
            <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-white/5 rounded-full blur-2xl"></div>
            <div className="absolute top-10 -left-10 w-32 h-32 bg-[#F39C12]/20 rounded-full blur-xl"></div>

            <div className="relative z-10">
              <h2 className="text-3xl font-bold mb-6">Let's talk about your digital future.</h2>
              <p className="text-blue-100/80 mb-12 text-lg leading-relaxed">
                We welcome inquiries, collaborations, and discussions regarding software development, workflow automation, and digital system modernization.
              </p>

              <div className="space-y-8">
                <div className="flex items-start">
                  <div className="bg-white/10 p-3 rounded-xl mr-4">
                    <Mail className="h-6 w-6 text-[#F39C12]" />
                  </div>
                  <div>
                    <p className="text-sm text-blue-200 uppercase tracking-wider font-semibold mb-1">Official Email</p>
                    <a href="mailto:support@digitstechno.in" className="text-lg font-medium hover:text-[#F39C12] transition-colors">
                      support@digitstechno.in
                    </a>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="bg-white/10 p-3 rounded-xl mr-4">
                    <Globe className="h-6 w-6 text-[#F39C12]" />
                  </div>
                  <div>
                    <p className="text-sm text-blue-200 uppercase tracking-wider font-semibold mb-1">Website</p>
                    <a href="https://digitstechno.in" target="_blank" rel="noopener noreferrer" className="text-lg font-medium hover:text-[#F39C12] transition-colors">
                      digitstechno.in
                    </a>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="mt-16 pt-8 border-t border-white/10 relative z-10">
              <p className="text-sm text-blue-200">
                &copy; 2026 DIGITSTECHNOLOGY PRIVATE LIMITED. <br/>
                Empowering people through software.
              </p>
            </div>
          </motion.div>

          {/* RIGHT COLUMN: Contact Form */}
          <div className="lg:w-3/5 p-10 md:p-12 bg-white relative">
            <h3 className="text-2xl font-bold text-[#1A2E5A] mb-8">Send us a message</h3>

            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <motion.form 
                  key="form"
                  onSubmit={handleSubmit}
                  initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.4 }}
                  className="space-y-6"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Full Name */}
                    <div className="relative">
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name</label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                          <User className="h-5 w-5 text-gray-400" />
                        </div>
                        <input 
                          type="text" 
                          required
                          className="w-full pl-11 pr-4 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:border-[#F39C12] focus:ring-2 focus:ring-[#F39C12]/20 outline-none transition-all"
                          placeholder="John Doe"
                        />
                      </div>
                    </div>

                    {/* Email Address */}
                    <div className="relative">
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address</label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                          <Mail className="h-5 w-5 text-gray-400" />
                        </div>
                        <input 
                          type="email" 
                          required
                          className="w-full pl-11 pr-4 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:border-[#F39C12] focus:ring-2 focus:ring-[#F39C12]/20 outline-none transition-all"
                          placeholder="john@example.com"
                        />
                      </div>
                    </div>

                    {/* Phone Number */}
                    <div className="relative">
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Phone Number</label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                          <Phone className="h-5 w-5 text-gray-400" />
                        </div>
                        <input 
                          type="tel" 
                          required
                          className="w-full pl-11 pr-4 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:border-[#F39C12] focus:ring-2 focus:ring-[#F39C12]/20 outline-none transition-all"
                          placeholder="+91 98765 43210"
                        />
                      </div>
                    </div>

                    {/* Company / Organization */}
                    <div className="relative">
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Company / Organization</label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                          <Building2 className="h-5 w-5 text-gray-400" />
                        </div>
                        <input 
                          type="text" 
                          className="w-full pl-11 pr-4 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:border-[#F39C12] focus:ring-2 focus:ring-[#F39C12]/20 outline-none transition-all"
                          placeholder="Your Company Ltd."
                        />
                      </div>
                    </div>
                  </div>

                  {/* Message or Requirement */}
                  <div className="relative">
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Message or Requirement</label>
                    <div className="relative">
                      <div className="absolute top-3 left-0 pl-4 pointer-events-none">
                        <MessageSquare className="h-5 w-5 text-gray-400" />
                      </div>
                      <textarea 
                        rows="4" 
                        required
                        className="w-full pl-11 pr-4 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:border-[#F39C12] focus:ring-2 focus:ring-[#F39C12]/20 outline-none transition-all resize-none"
                        placeholder="Tell us about your project or inquiry..."
                      ></textarea>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <button 
                    type="submit" 
                    disabled={isSubmitting}
                    className="w-full py-4 bg-[#F39C12] text-white font-bold rounded-xl hover:bg-[#d68a10] transition-colors shadow-lg flex justify-center items-center disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center">
                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Sending...
                      </span>
                    ) : (
                      <span className="flex items-center">
                        Send Message <Send className="ml-2 h-5 w-5" />
                      </span>
                    )}
                  </button>
                </motion.form>
              ) : (
                /* Success Message State */
                <motion.div 
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.4 }}
                  className="h-full flex flex-col items-center justify-center text-center py-16 px-4 bg-teal-50 rounded-2xl border border-teal-100"
                >
                  <motion.div 
                    initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 200, damping: 20, delay: 0.1 }}
                    className="w-20 h-20 bg-teal-100 rounded-full flex items-center justify-center mb-6"
                  >
                    <CheckCircle2 className="h-10 w-10 text-teal-600" />
                  </motion.div>
                  <h3 className="text-2xl font-bold text-[#1A2E5A] mb-2">Message Sent Successfully!</h3>
                  <p className="text-gray-600 mb-8 max-w-sm">
                    Thank you for reaching out to Digitstechno. We have received your inquiry and will get back to you shortly.
                  </p>
                  <button 
                    onClick={() => setIsSubmitted(false)}
                    className="px-6 py-2 border-2 border-[#1A2E5A] text-[#1A2E5A] font-semibold rounded-full hover:bg-[#1A2E5A] hover:text-white transition-colors"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;