import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Lightbulb, 
  Target, 
  CheckCircle2, 
  Cpu, 
  Layers, 
  RefreshCw, 
  ShieldCheck,
  ArrowRight
} from 'lucide-react';

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 }
  }
};

const About = () => {
  return (
    <div className="w-full bg-white font-sans text-gray-800 overflow-hidden">
      
      {/* ================= HERO BANNER (Based on Image 1) ================= */}
      <section className="relative w-full bg-gradient-to-r from-[#0F2027] via-[#203A43] to-[#2C5364] py-24 md:py-32 flex items-center justify-center overflow-hidden">
        {/* World Map / Network Background Overlay */}
        <div 
          className="absolute inset-0 opacity-10 bg-no-repeat bg-center bg-cover mix-blend-overlay"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')" }}
        ></div>
        
        <motion.div 
          className="relative z-10 text-center px-4"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 tracking-wide">
            About Us
          </h1>
          <div className="w-24 h-1 bg-[#F39C12] mx-auto rounded-full"></div>
        </motion.div>
      </section>

      {/* ================= ABOUT & OUR STORY (Based on Image 2) ================= */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          
          {/* Left Text Content */}
          <motion.div 
            className="lg:w-1/2"
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeInUp}
          >
            <h2 className="text-4xl font-bold text-[#1A2E5A] mb-2">About Us</h2>
            {/* Styled marker underline */}
            <div className="w-32 h-3 bg-[#F39C12]/30 transform -skew-x-12 mb-8 -mt-4 ml-2"></div>
            
            <h3 className="text-xl font-semibold text-gray-800 mb-4">
              A Young Company With a Long-Term Technology Vision
            </h3>
            <p className="text-gray-600 mb-6 leading-relaxed">
              <strong className="text-gray-800">DIGITSTECHNOLOGY PRIVATE LIMITED</strong>, incorporated on 5 January 2026, was founded with the belief that software should empower people-not complicate their work.
            </p>
            <p className="text-gray-600 mb-10 leading-relaxed">
              Our company is built around engineers, thinkers, and creators who share a deep passion for digital system design. We believe in structured thinking, calm execution, and sustainable engineering.
            </p>

            <h3 className="text-2xl font-bold text-[#1A2E5A] mb-4">Our Story</h3>
            <p className="text-gray-600 mb-4 leading-relaxed">
              Our team members observed a common trend in businesses: <span className="italic">software systems existed, but they rarely adapted to change.</span> Teams needed tools that were:
            </p>
            
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
              {[
                'Fast and reliable', 
                'Easy to understand', 
                'Intelligent enough to automate repetitive work', 
                'Flexible enough to evolve',
                'Secure and well-architected'
              ].map((item, i) => (
                <li key={i} className="flex items-start text-sm text-gray-700 font-medium">
                  <CheckCircle2 className="h-5 w-5 text-[#F39C12] mr-2 flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
            
            <p className="text-gray-600 mb-4 leading-relaxed font-medium">
              Digitstechno was formed to build exactly that.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Since day one, we have focused on designing digital solutions with practical value and future-driven capability. Our journey is still new, but our mission is clear-to build products and platforms that support the next decade of digital modernization.
            </p>
          </motion.div>

          {/* Right Overlapping Images */}
          <motion.div 
            className="lg:w-1/2 relative h-[500px] w-full"
            initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}
          >
            {/* Background decorative dots */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-[radial-gradient(#1A2E5A_2px,transparent_2px)] [background-size:16px_16px] opacity-20"></div>
            
            <img 
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
              alt="Team Collaborating" 
              className="absolute top-10 left-0 w-3/4 h-[300px] object-cover rounded-[2rem] shadow-xl z-10 border-4 border-white"
            />
            <img 
              src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" 
              alt="Modern Office" 
              className="absolute bottom-10 right-0 w-2/3 h-[250px] object-cover rounded-[2rem] shadow-2xl z-20 border-4 border-white"
            />
          </motion.div>
        </div>
      </section>

      {/* ================= VISION & MISSION CARDS (Based on Image 5) ================= */}
      <section className="py-20 bg-[#F9F9FB] px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div className="grid grid-cols-1 md:grid-cols-2 gap-8" variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            
            {/* Vision Card */}
            <motion.div variants={fadeInUp} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-10 relative overflow-hidden group hover:shadow-lg transition-shadow">
              {/* Background Faded Text */}
              <div className="absolute top-6 right-6 text-7xl font-bold text-gray-50 opacity-50 z-0 pointer-events-none select-none transition-transform group-hover:scale-110 duration-500">
                Vision
              </div>
              
              <div className="relative z-10">
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-3 bg-yellow-50 rounded-xl">
                    <Lightbulb className="h-10 w-10 text-yellow-500" />
                  </div>
                  <div>
                    <span className="text-gray-500 text-sm font-semibold uppercase tracking-wider">Our</span>
                    <h3 className="text-3xl font-bold text-[#1A2E5A]">Vision</h3>
                  </div>
                </div>
                <p className="text-gray-600 text-lg leading-relaxed">
                  To craft digital systems that work <strong className="text-gray-800">intelligently</strong>, adapt <strong className="text-gray-800">naturally</strong>, and support organizations in achieving operational excellence.
                </p>
              </div>
            </motion.div>

            {/* Mission Card */}
            <motion.div variants={fadeInUp} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-10 relative overflow-hidden group hover:shadow-lg transition-shadow">
              {/* Background Faded Text */}
              <div className="absolute top-6 right-6 text-7xl font-bold text-gray-50 opacity-50 z-0 pointer-events-none select-none transition-transform group-hover:scale-110 duration-500">
                Mission
              </div>
              
              <div className="relative z-10">
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-3 bg-red-50 rounded-xl">
                    <Target className="h-10 w-10 text-red-500" />
                  </div>
                  <div>
                    <span className="text-gray-500 text-sm font-semibold uppercase tracking-wider">Our</span>
                    <h3 className="text-3xl font-bold text-[#1A2E5A]">Mission</h3>
                  </div>
                </div>
                <p className="text-gray-600 text-lg leading-relaxed">
                  To empower teams with software that simplifies their work, enhances their decision-making, and builds a <strong className="text-gray-800">strong technological foundation</strong> for future growth.
                </p>
              </div>
            </motion.div>

          </motion.div>
        </div>
      </section>

      {/* ================= GUIDING PRINCIPLES ================= */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <motion.div className="text-center mb-16" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}>
          <h2 className="text-3xl md:text-4xl font-bold text-[#1A2E5A] inline-block relative">
            <span className="relative z-10">Our Guiding Principles</span>
            <span className="absolute bottom-2 left-2 right-2 h-4 bg-[#F39C12]/20 -z-10 transform rotate-1"></span>
          </h2>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto text-lg">
            The core philosophies that drive every system we architect and every line of code we write.
          </p>
        </motion.div>

        <motion.div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10" variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          
          {/* Principle 1 */}
          <motion.div variants={fadeInUp} className="flex gap-6">
            <div className="flex-shrink-0">
              <div className="w-14 h-14 bg-teal-50 rounded-2xl flex items-center justify-center text-teal-600 font-bold text-xl border border-teal-100">
                01
              </div>
            </div>
            <div>
              <h3 className="text-xl font-bold text-[#1A2E5A] mb-2">Clarity Before Code</h3>
              <p className="text-gray-600 leading-relaxed">
                We spend time understanding the core problem and shaping a clear solution before writing a single line of code.
              </p>
            </div>
          </motion.div>

          {/* Principle 2 */}
          <motion.div variants={fadeInUp} className="flex gap-6">
            <div className="flex-shrink-0">
              <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 font-bold text-xl border border-blue-100">
                02
              </div>
            </div>
            <div>
              <h3 className="text-xl font-bold text-[#1A2E5A] mb-2">Engineering With Purpose</h3>
              <p className="text-gray-600 leading-relaxed">
                Every design decision is intentional. From database structure to UI layout, each element has purpose.
              </p>
            </div>
          </motion.div>

          {/* Principle 3 */}
          <motion.div variants={fadeInUp} className="flex gap-6">
            <div className="flex-shrink-0">
              <div className="w-14 h-14 bg-purple-50 rounded-2xl flex items-center justify-center text-purple-600 font-bold text-xl border border-purple-100">
                03
              </div>
            </div>
            <div>
              <h3 className="text-xl font-bold text-[#1A2E5A] mb-2">Intelligence as Infrastructure</h3>
              <p className="text-gray-600 leading-relaxed">
                AI is built as a system component-predictive, supportive, analytical-rather than a standalone feature.
              </p>
            </div>
          </motion.div>

          {/* Principle 4 */}
          <motion.div variants={fadeInUp} className="flex gap-6">
            <div className="flex-shrink-0">
              <div className="w-14 h-14 bg-orange-50 rounded-2xl flex items-center justify-center text-[#F39C12] font-bold text-xl border border-orange-100">
                04
              </div>
            </div>
            <div>
              <h3 className="text-xl font-bold text-[#1A2E5A] mb-2">Continuous Evolution</h3>
              <p className="text-gray-600 leading-relaxed">
                Products live and grow. We update, optimize, refine, and innovate continuously.
              </p>
            </div>
          </motion.div>

        </motion.div>
      </section>

      {/* ================= CALL TO ACTION ================= */}
      <section className="py-16 bg-[#1A2E5A]">
        <div className="max-w-4xl mx-auto text-center px-4">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}>
            <h2 className="text-3xl font-bold text-white mb-6">Ready to build the future together?</h2>
            <p className="text-blue-100 mb-8 text-lg">
              Let's discuss how our technology solutions can streamline your operations and drive growth.
            </p>
            <Link 
              to="/contact" 
              className="inline-flex items-center px-8 py-4 bg-[#F39C12] text-white font-bold rounded-full hover:bg-[#d68a10] transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-1 duration-200"
            >
              Get in Touch <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </motion.div>
        </div>
      </section>

    </div>
  );
};

export default About;