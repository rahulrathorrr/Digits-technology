import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  CheckCircle2, ArrowRight, Layers, Cpu, Cloud, Lightbulb, 
  ShieldCheck, BrainCircuit, Target, Activity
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

const HomeSections = () => {
  return (
    <div className="w-full bg-white font-sans text-gray-800 overflow-hidden">
      
      {/* ================= SECTION 1: WHY WE EXIST (Based on Image 2) ================= */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          <motion.div 
            className="lg:w-1/2"
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeInUp}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-[#1A2E5A] leading-snug mb-6">
              Why <span className="relative whitespace-nowrap">
                <span className="relative z-10">Digitstechno</span>
                <span className="absolute bottom-2 left-0 w-full h-3 bg-[#F39C12]/30 -z-10 transform -rotate-1"></span>
              </span> Exists
            </h2>
            <p className="text-gray-600 mb-6 text-lg">
              Modern businesses often face similar challenges:
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {['Fragmented workflows', 'Outdated tools', 'Manual repetitive tasks', 'Slow internal processes', 'Lack of visibility in operations', 'Systems that break when scaling'].map((item, i) => (
                <li key={i} className="flex items-start text-gray-700 font-medium">
                  <CheckCircle2 className="h-5 w-5 text-[#F39C12] mr-2 mt-0.5 flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="text-gray-600 mb-8">
              We build solutions that solve these problems with intelligent design and strong engineering foundations. Our approach is product-first, meaning every solution we deliver follows principles of usability, performance, maintainability, and continuous evolution.
            </p>
            <Link to="/contact" className="inline-flex items-center px-6 py-3 bg-[#F39C12] text-white font-semibold rounded-full hover:bg-[#d68a10] transition-colors shadow-lg">
              Solve Your Challenges <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </motion.div>

          {/* Image with irregular shape similar to reference */}
          <motion.div 
            className="lg:w-1/2 relative"
            initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}
          >
            {/* Decorative background pattern */}
            <div className="absolute top-0 right-0 -mr-8 -mt-8 w-32 h-32 bg-[radial-gradient(#1A2E5A_2px,transparent_2px)] [background-size:16px_16px] opacity-20"></div>
            <img 
              src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
              alt="Tech Team Working" 
              className="rounded-[2rem] rounded-tr-[5rem] rounded-bl-[5rem] shadow-2xl relative z-10 w-full object-cover h-[450px]"
            />
          </motion.div>
        </div>
      </section>

      {/* ================= SECTION 2: WHAT MAKES US DIFFERENT (Based on Image 5 - Vertical Lines) ================= */}
      <section className="py-20 bg-[#F9F9FB] px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div className="text-center mb-16" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}>
            <h2 className="text-3xl md:text-4xl font-bold text-[#1A2E5A] inline-block relative">
              <span className="relative z-10">What Makes Us Different</span>
              <span className="absolute bottom-1 left-4 right-4 h-3 bg-[#F39C12]/30 -z-10 rounded-full"></span>
            </h2>
          </motion.div>

          <motion.div className="grid grid-cols-1 md:grid-cols-3 gap-10" variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            {/* Box 1 */}
            <motion.div variants={fadeInUp} className="bg-white p-8 rounded-2xl shadow-sm border-l-4 border-[#F39C12] hover:shadow-lg transition-shadow">
              <ShieldCheck className="h-10 w-10 text-[#1A2E5A] mb-4" />
              <h3 className="text-xl font-bold text-[#1A2E5A] mb-3">Long-Term Assets</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                While many focus on quick development, we focus on stability, clarity, and scalability to ensure the solution continues delivering value even as your needs grow.
              </p>
            </motion.div>
            
            {/* Box 2 */}
            <motion.div variants={fadeInUp} className="bg-white p-8 rounded-2xl shadow-sm border-l-4 border-teal-500 hover:shadow-lg transition-shadow">
              <BrainCircuit className="h-10 w-10 text-[#1A2E5A] mb-4" />
              <h3 className="text-xl font-bold text-[#1A2E5A] mb-3">AI as a Layer</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                We use artificial intelligence as an enabling component within workflows, documents, and task structures-not as a marketing word. Every implementation has practical purpose.
              </p>
            </motion.div>

            {/* Box 3 */}
            <motion.div variants={fadeInUp} className="bg-white p-8 rounded-2xl shadow-sm border-l-4 border-purple-500 hover:shadow-lg transition-shadow">
              <Target className="h-10 w-10 text-[#1A2E5A] mb-4" />
              <h3 className="text-xl font-bold text-[#1A2E5A] mb-3">Transparent Engineering</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                We build with clear data flow, measurable outcomes, and structured processes, ensuring both technical and non-technical users understand what the system is doing.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ================= SECTION 3: EXPERTISE (Based on Image 3 - Pastel Cards) ================= */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
         <motion.div className="text-center mb-16" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}>
            <h2 className="text-3xl md:text-4xl font-bold text-[#1A2E5A] inline-block relative">
              <span className="relative z-10">Our Areas of Expertise</span>
              <span className="absolute bottom-2 left-2 right-2 h-4 bg-[#F39C12]/20 -z-10 transform rotate-1"></span>
            </h2>
          </motion.div>

          <motion.div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6" variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            
            {/* Card 1 */}
            <motion.div variants={fadeInUp} className="bg-[#EBF5FF] p-6 rounded-3xl hover:-translate-y-2 transition-transform duration-300">
              <div className="bg-white p-3 rounded-2xl inline-block mb-4 shadow-sm">
                <Layers className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-lg font-bold text-[#1A2E5A] mb-3">Digital Application Engineering</h3>
              <p className="text-gray-600 text-sm">We design and build applications with clean user experiences, robust backend systems, and optimized architecture.</p>
            </motion.div>

            {/* Card 2 */}
            <motion.div variants={fadeInUp} className="bg-[#FFF5EB] p-6 rounded-3xl hover:-translate-y-2 transition-transform duration-300">
              <div className="bg-white p-3 rounded-2xl inline-block mb-4 shadow-sm">
                <Cpu className="h-8 w-8 text-orange-500" />
              </div>
              <h3 className="text-lg font-bold text-[#1A2E5A] mb-3">Intelligent Automation Layers</h3>
              <p className="text-gray-600 text-sm">We add AI-powered intelligence to assist with document interpretation, pattern detection, and workflow optimization.</p>
            </motion.div>

            {/* Card 3 */}
            <motion.div variants={fadeInUp} className="bg-[#F3E8FF] p-6 rounded-3xl hover:-translate-y-2 transition-transform duration-300">
              <div className="bg-white p-3 rounded-2xl inline-block mb-4 shadow-sm">
                <Cloud className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="text-lg font-bold text-[#1A2E5A] mb-3">Cloud-Native Platform</h3>
              <p className="text-gray-600 text-sm">We create systems that can operate efficiently on cloud infrastructure, supporting scale, security, and uptime.</p>
            </motion.div>

            {/* Card 4 */}
            <motion.div variants={fadeInUp} className="bg-[#E6FFFA] p-6 rounded-3xl hover:-translate-y-2 transition-transform duration-300">
              <div className="bg-white p-3 rounded-2xl inline-block mb-4 shadow-sm">
                <Lightbulb className="h-8 w-8 text-teal-600" />
              </div>
              <h3 className="text-lg font-bold text-[#1A2E5A] mb-3">Product Innovation & SaaS</h3>
              <p className="text-gray-600 text-sm">Our internal product roadmap reflects solutions for real operational challenges faced by growing teams.</p>
            </motion.div>

          </motion.div>
      </section>

      {/* ================= SECTION 4: NEXUSFLO (Featured Banner) ================= */}
      <section className="py-20 bg-[#1A2E5A] text-white px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        {/* Subtle Background Elements */}
        <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-[#F39C12] rounded-full blur-[120px] opacity-20 pointer-events-none"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-blue-400 rounded-full blur-[120px] opacity-20 pointer-events-none"></div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            
            {/* Left Content */}
            <motion.div className="lg:w-1/2" initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
              <div className="flex items-center gap-2 mb-4">
                <Activity className="text-[#F39C12] h-6 w-6" />
                <span className="text-[#F39C12] font-bold tracking-widest uppercase text-sm">Flagship Product</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Introducing <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F39C12] to-yellow-300">NEXUSFLO</span>
              </h2>
              <p className="text-xl text-blue-100 mb-8 font-light">
                A Unified Workspace Built to Simplify Modern Team Operations. It serves as an AI-enhanced operations hub, productivity system, and collaboration environment.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 mb-10 text-blue-50">
                <div className="space-y-3">
                  <h4 className="font-semibold text-white border-b border-blue-800 pb-2 mb-3">What It Solves</h4>
                  {['Task overload', 'Disconnected communication', 'Manual update cycles', 'Inefficient approval chains'].map((item, i) => (
                    <div key={i} className="flex items-center text-sm"><CheckCircle2 className="h-4 w-4 mr-2 text-[#F39C12] opacity-80" /> {item}</div>
                  ))}
                </div>
                <div className="space-y-3">
                  <h4 className="font-semibold text-white border-b border-blue-800 pb-2 mb-3">Key Highlights</h4>
                  {['AI-powered daily summaries', 'Automated task routing', 'Intelligent document reading', 'Real-time monitoring dashboard'].map((item, i) => (
                    <div key={i} className="flex items-center text-sm"><CheckCircle2 className="h-4 w-4 mr-2 text-teal-400 opacity-80" /> {item}</div>
                  ))}
                </div>
              </div>

              <Link to="/contact" className="inline-flex items-center px-8 py-4 bg-white text-[#1A2E5A] font-bold rounded-full hover:bg-gray-100 transition-colors shadow-[0_0_20px_rgba(243,156,18,0.3)]">
                Explore NEXUSFLO <ArrowRight className="ml-2 h-5 w-5 text-[#F39C12]" />
              </Link>
            </motion.div>

            {/* Right Image/Dashboard mockup */}
            <motion.div className="lg:w-1/2 w-full" initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.2 }}>
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-blue-800/50 transform rotate-1 hover:rotate-0 transition-transform duration-500">
                <div className="absolute top-0 w-full h-8 bg-gray-900 flex items-center px-4 gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                </div>
                <img 
                  src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                  alt="NexusFlo Dashboard Preview" 
                  className="w-full h-auto mt-8 object-cover"
                />
              </div>
            </motion.div>

          </div>
        </div>
      </section>

    </div>
  );
};

export default HomeSections;