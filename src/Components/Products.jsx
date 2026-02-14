import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, 
  CheckCircle2, 
  Layers, 
  Settings, 
  FileSearch, 
  Users, 
  BarChart3, 
  Smartphone, 
  Puzzle, 
  Blocks, 
  BrainCircuit,
  Activity
} from 'lucide-react';

const Products = () => {
  const fadeInUp = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  return (
    <div className="w-full bg-white font-sans text-gray-800 overflow-hidden">
      
      {/* ================= HERO SECTION ================= */}
      <section className="relative w-full bg-gradient-to-r from-[#0F2027] via-[#203A43] to-[#2C5364] pt-24 pb-32 md:pt-32 md:pb-40 px-4 sm:px-6 flex flex-col items-center justify-center overflow-hidden">
        {/* Subtle Tech Pattern Overlay */}
        <div 
          className="absolute inset-0 opacity-10 bg-no-repeat bg-center bg-cover mix-blend-overlay"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')" }}
        ></div>
        
        <div className="max-w-5xl mx-auto relative z-10 text-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-[#F39C12] font-semibold text-sm tracking-widest uppercase mb-6 shadow-lg"
          >
            <Layers className="h-4 w-4" /> FLAGSHIP PRODUCT - Digitstechno
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-7xl font-bold text-white mb-8 leading-tight tracking-wide"
          >
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F39C12] to-yellow-300">NEXUSFLO</span> <br /> 
            <span className="text-3xl md:text-4xl lg:text-5xl">The Workflow Intelligence Platform</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl md:text-2xl text-gray-300 mb-10 max-w-4xl mx-auto font-light leading-relaxed"
          >
            NEXUSFLO is our flagship product crafted to solve operational challenges in modern teams. It is not just a task manager-it is an <strong className="text-white font-semibold">interconnected workspace</strong> that brings structure, automation, and intelligence together.
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 }}>
             <Link 
              to="/contact" 
              className="inline-flex items-center px-8 py-4 bg-[#F39C12] text-white font-bold text-lg rounded-full hover:bg-[#d68a10] transition-colors shadow-[0_0_20px_rgba(243,156,18,0.4)] transform hover:-translate-y-1 duration-200"
            >
              Request a Demo <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </motion.div>
        </div>

        {/* Floating Dashboard Image below Hero Text */}
        <motion.div 
          initial={{ opacity: 0, y: 100 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.5 }}
          className="absolute -bottom-24 md:-bottom-48 w-[90%] max-w-5xl z-20"
        >
          <div className="rounded-t-2xl overflow-hidden shadow-2xl border-4 border-white/10 bg-[#1e1e1e]">
             <div className="w-full h-8 bg-[#2d2d2d] flex items-center px-4 gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
              </div>
            <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" alt="NEXUSFLO Dashboard" className="w-full h-[300px] md:h-[500px] object-cover opacity-90" />
          </div>
        </motion.div>
      </section>

      {/* Spacer to account for the floating image */}
      <div className="h-32 md:h-56 w-full bg-white"></div>

      {/* ================= CORE PILLARS 1-4 ================= */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <motion.div className="text-center mb-16" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}>
          <h2 className="text-3xl md:text-4xl font-bold text-[#1A2E5A] inline-block relative">
            <span className="relative z-10">Core Pillars of NEXUSFLO</span>
            <span className="absolute bottom-2 left-0 right-0 h-4 bg-[#F39C12]/20 -z-10 transform -rotate-1"></span>
          </h2>
          <p className="mt-4 text-gray-600 text-lg max-w-2xl mx-auto">
            The foundation of our workflow intelligence platform is built on these interconnected systems.
          </p>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-12 items-center">
          {/* Left: Image */}
          <motion.div className="lg:w-2/5 w-full relative" initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
             <div className="absolute top-4 -left-4 w-full h-full border-2 border-gray-200 rounded-3xl -z-10"></div>
             <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Team collaborating" className="rounded-3xl shadow-xl w-full h-[550px] object-cover" />
          </motion.div>

          {/* Right: Pillars Grid */}
          <motion.div className="lg:w-3/5 grid grid-cols-1 md:grid-cols-2 gap-8" variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            
            <motion.div variants={fadeInUp} className="bg-[#F9F9FB] p-8 rounded-2xl border border-gray-100 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-6">
                <Layers className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-[#1A2E5A] mb-3">1. Smart Task Ecosystem</h3>
              <p className="text-gray-600 leading-relaxed">Tasks automatically adapt based on activity patterns, team roles, and operational priorities.</p>
            </motion.div>

            <motion.div variants={fadeInUp} className="bg-[#F9F9FB] p-8 rounded-2xl border border-gray-100 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center mb-6">
                <Settings className="h-6 w-6 text-[#F39C12]" />
              </div>
              <h3 className="text-xl font-bold text-[#1A2E5A] mb-3">2. Intelligent Automation</h3>
              <p className="text-gray-600 leading-relaxed">Teams can design their own automation rules to remove repetitive actions and reduce delays.</p>
            </motion.div>

            <motion.div variants={fadeInUp} className="bg-[#F9F9FB] p-8 rounded-2xl border border-gray-100 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-teal-100 rounded-xl flex items-center justify-center mb-6">
                <FileSearch className="h-6 w-6 text-teal-600" />
              </div>
              <h3 className="text-xl font-bold text-[#1A2E5A] mb-3">3. Document Intelligence</h3>
              <p className="text-gray-600 leading-relaxed">Documents are stored, categorized, and analyzed with AI-powered extraction and interpretation.</p>
            </motion.div>

            <motion.div variants={fadeInUp} className="bg-[#F9F9FB] p-8 rounded-2xl border border-gray-100 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mb-6">
                <Users className="h-6 w-6 text-purple-600" />
              </div>
              <h3 className="text-xl font-bold text-[#1A2E5A] mb-3">4. Collaborative Workspace</h3>
              <p className="text-gray-600 leading-relaxed">Team communication, approvals, and updates stay inside one centralized ecosystem.</p>
            </motion.div>

          </motion.div>
        </div>
      </section>

      {/* ================= PILLAR 5: OPERATIONAL INSIGHT LAYER (Highlighted) ================= */}
      <section className="py-24 bg-[#1A2E5A] text-white px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute top-[-20%] right-[-10%] w-[500px] h-[500px] bg-[#F39C12] rounded-full blur-[150px] opacity-20 pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16 relative z-10">
          <motion.div className="lg:w-1/2" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 text-[#F39C12] font-semibold text-sm tracking-widest uppercase mb-6">
              <Activity className="h-4 w-4" /> Pillar 05
            </div>
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-300">
              Operational Insight Layer
            </h2>
            <p className="text-xl text-blue-100 mb-8 font-light leading-relaxed border-l-4 border-[#F39C12] pl-6">
              The system continuously analyzes user behavior and activity to provide actionable data exactly when you need it.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {['Progress summaries', 'Bottleneck alerts', 'Efficiency metrics', 'Task flow predictions'].map((metric, idx) => (
                <div key={idx} className="flex items-center bg-white/5 p-4 rounded-xl border border-white/10 backdrop-blur-sm hover:bg-white/10 transition-colors">
                  <BarChart3 className="h-6 w-6 text-[#F39C12] mr-4 flex-shrink-0" />
                  <span className="font-semibold text-lg">{metric}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div className="lg:w-1/2 w-full" initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
             <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" alt="Analytics Dashboard" className="rounded-2xl shadow-[0_0_50px_rgba(0,0,0,0.5)] border border-blue-800 w-full h-[400px] object-cover" />
          </motion.div>
        </div>
      </section>

      {/* ================= UPCOMING PRODUCT ROADMAP ================= */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto bg-white">
        <motion.div className="text-center mb-16" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}>
          <h2 className="text-3xl md:text-4xl font-bold text-[#1A2E5A] inline-block relative">
            <span className="relative z-10">Upcoming Product Roadmap</span>
            <span className="absolute bottom-1 left-4 right-4 h-3 bg-teal-200 -z-10 rounded-full"></span>
          </h2>
          <p className="mt-4 text-gray-600 text-lg max-w-2xl mx-auto">
            We are continuously evolving NEXUSFLO. Here is a glimpse into what we are building next to support modern teams.
          </p>
        </motion.div>

        <motion.div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6" variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          
          {/* Roadmap Item 1 */}
          <motion.div variants={fadeInUp} className="bg-white p-8 rounded-3xl shadow-sm border-t-4 border-blue-500 hover:-translate-y-2 transition-transform duration-300">
            <div className="bg-blue-50 w-14 h-14 rounded-full flex items-center justify-center mb-6">
              <Smartphone className="h-7 w-7 text-blue-600" />
            </div>
            <h3 className="text-xl font-bold text-[#1A2E5A] mb-3">NEXUSFLO Mobile App</h3>
            <p className="text-gray-600 text-sm leading-relaxed">For real-time task control, approvals, and notifications from anywhere.</p>
          </motion.div>

          {/* Roadmap Item 2 */}
          <motion.div variants={fadeInUp} className="bg-white p-8 rounded-3xl shadow-sm border-t-4 border-orange-500 hover:-translate-y-2 transition-transform duration-300">
            <div className="bg-orange-50 w-14 h-14 rounded-full flex items-center justify-center mb-6">
              <Blocks className="h-7 w-7 text-[#F39C12]" />
            </div>
            <h3 className="text-xl font-bold text-[#1A2E5A] mb-3">Team Extensions</h3>
            <p className="text-gray-600 text-sm leading-relaxed">Enabling specialized department-based workflows for HR, Sales, and Operations.</p>
          </motion.div>

          {/* Roadmap Item 3 */}
          <motion.div variants={fadeInUp} className="bg-white p-8 rounded-3xl shadow-sm border-t-4 border-teal-500 hover:-translate-y-2 transition-transform duration-300">
            <div className="bg-teal-50 w-14 h-14 rounded-full flex items-center justify-center mb-6">
              <Puzzle className="h-7 w-7 text-teal-600" />
            </div>
            <h3 className="text-xl font-bold text-[#1A2E5A] mb-3">Plugin Marketplace</h3>
            <p className="text-gray-600 text-sm leading-relaxed">For seamlessly integrating your existing external tools and software ecosystem.</p>
          </motion.div>

          {/* Roadmap Item 4 */}
          <motion.div variants={fadeInUp} className="bg-white p-8 rounded-3xl shadow-sm border-t-4 border-purple-500 hover:-translate-y-2 transition-transform duration-300">
            <div className="bg-purple-50 w-14 h-14 rounded-full flex items-center justify-center mb-6">
              <BrainCircuit className="h-7 w-7 text-purple-600" />
            </div>
            <h3 className="text-xl font-bold text-[#1A2E5A] mb-3">AI Operations Assistant</h3>
            <p className="text-gray-600 text-sm leading-relaxed">Advanced predictive recommendations to preempt bottlenecks and optimize tasks.</p>
          </motion.div>

        </motion.div>
      </section>

      {/* ================= FINAL CTA ================= */}
      <section className="py-20 bg-[#F9F9FB] border-t border-gray-100">
        <div className="max-w-4xl mx-auto text-center px-4">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}>
            <h2 className="text-3xl font-bold text-[#1A2E5A] mb-6">Ready to upgrade your workflow?</h2>
            <Link 
              to="/contact" 
              className="inline-flex items-center px-8 py-4 bg-[#1A2E5A] text-white font-bold rounded-full hover:bg-gray-800 transition-colors shadow-lg transform hover:-translate-y-1 duration-200"
            >
              Get Started with NEXUSFLO <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </motion.div>
        </div>
      </section>

    </div>
  );
};

export default Products;