import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { 
  CheckCircle2, 
  ArrowRight, 
  Code2, 
  BrainCircuit, 
  CloudCog, 
  Rocket 
} from 'lucide-react';

const Services = () => {
  const location = useLocation();

  // Handle smooth scroll if navigated from header dropdown with hash
  useEffect(() => {
    if (location.hash) {
      const element = document.getElementById(location.hash.replace('#', ''));
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, [location]);

  const fadeInUp = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } }
  };

  const imageReveal = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.8, ease: "easeOut" } }
  };

  return (
    <div className="w-full bg-white font-sans text-gray-800 overflow-hidden">
      
      {/* ================= HERO SECTION ================= */}
      <section className="relative w-full bg-gradient-to-r from-[#0F2027] via-[#203A43] to-[#2C5364] py-24 md:py-32 flex items-center justify-center overflow-hidden">
        {/* Subtle Tech Pattern Overlay */}
        <div 
          className="absolute inset-0 opacity-10 bg-no-repeat bg-center bg-cover mix-blend-overlay"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')" }}
        ></div>
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10 text-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
            className="inline-block px-4 py-1 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-[#F39C12] font-semibold text-sm tracking-widest uppercase mb-6"
          >
            SOLUTIONS / SERVICES - Digitstechno
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight"
          >
            End-to-End Technology Solutions for the <span className="text-[#F39C12]">Modern Digital Landscape</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-gray-300 mb-4 max-w-3xl mx-auto"
          >
            Our services are designed with a clear focus: <strong className="text-white">Create sustainable, intelligent, and scalable digital ecosystems.</strong>
          </motion.p>
          <motion.p 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 }}
            className="text-lg text-gray-400 max-w-2xl mx-auto"
          >
            Whether you need a custom system, a productivity platform, or intelligent automation, our solutions deliver tangible operational value.
          </motion.p>
        </div>
      </section>

      {/* ================= SERVICE 1: Software Development ================= */}
      <section id="software-development" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto scroll-mt-24">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <motion.div className="lg:w-1/2" initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeInUp}>
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 bg-blue-50 rounded-2xl"><Code2 className="h-8 w-8 text-blue-600" /></div>
              <h2 className="text-3xl md:text-4xl font-bold text-[#1A2E5A]">Software Development <br/>& Digital Engineering</h2>
            </div>
            
            <p className="text-gray-600 text-lg mb-8 leading-relaxed">
              We create tailored software systems for teams seeking structure, speed, and simplicity.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
              <div>
                <h4 className="text-[#1A2E5A] font-bold mb-4 border-b-2 border-[#F39C12] inline-block pb-1">We Develop:</h4>
                <ul className="space-y-3">
                  {['Business applications', 'Task and workflow systems', 'Custom dashboards', 'Operational tools', 'Internal process management systems', 'Performance monitoring interfaces', 'Digital transformation solutions'].map((item, i) => (
                    <li key={i} className="flex items-start text-gray-700 text-sm"><CheckCircle2 className="h-4 w-4 text-[#F39C12] mr-2 mt-0.5 flex-shrink-0" /> {item}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="text-[#1A2E5A] font-bold mb-4 border-b-2 border-teal-500 inline-block pb-1">Every application is built with:</h4>
                <ul className="space-y-3">
                  {['Clean architecture', 'Robust backend engineering', 'Scalable infrastructure support', 'Optimized user experience'].map((item, i) => (
                    <li key={i} className="flex items-start text-gray-700 text-sm"><CheckCircle2 className="h-4 w-4 text-teal-500 mr-2 mt-0.5 flex-shrink-0" /> {item}</li>
                  ))}
                </ul>
              </div>
            </div>
            <Link to="/contact" className="inline-flex items-center text-[#F39C12] font-bold hover:text-[#d68a10] transition-colors group">
              Discuss your software needs <ArrowRight className="ml-2 h-5 w-5 transform group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>

          <motion.div className="lg:w-1/2 w-full relative" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={imageReveal}>
             <div className="absolute top-4 -left-4 w-full h-full border-2 border-[#1A2E5A] rounded-3xl -z-10"></div>
             <img src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" alt="Software Development" className="rounded-3xl shadow-xl w-full h-[450px] object-cover" />
          </motion.div>
        </div>
      </section>

      {/* ================= SERVICE 2: AI Integration (Reversed Layout) ================= */}
      <section id="ai-integration" className="py-24 bg-[#F9F9FB] px-4 sm:px-6 lg:px-8 scroll-mt-24">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row-reverse items-center gap-16">
          <motion.div className="lg:w-1/2" initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeInUp}>
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 bg-purple-50 rounded-2xl"><BrainCircuit className="h-8 w-8 text-purple-600" /></div>
              <h2 className="text-3xl md:text-4xl font-bold text-[#1A2E5A]">Intelligent Automation <br/>& AI Integration</h2>
            </div>
            
            <p className="text-gray-600 text-lg mb-8 leading-relaxed">
              We integrate intelligence into digital workflows to reduce manual effort and improve accuracy.
            </p>

            <div className="bg-white p-8 rounded-2xl shadow-sm border border-purple-100 mb-6">
              <h4 className="text-[#1A2E5A] font-bold mb-5 text-lg flex items-center">
                <BrainCircuit className="h-5 w-5 mr-2 text-purple-500"/> Our AI Layers Provide:
              </h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {['Document analysis & extraction', 'Pattern recognition', 'Data-based task suggestions', 'Predictive activity modeling', 'Automated triggers and actions', 'Summaries, insights, and alerts'].map((item, i) => (
                  <li key={i} className="flex items-center text-gray-700 text-sm font-medium"><div className="w-2 h-2 rounded-full bg-purple-500 mr-3"></div> {item}</li>
                ))}
              </ul>
            </div>
            
            <div className="bg-purple-900 text-white p-4 rounded-xl shadow-md inline-block">
              <p className="font-medium text-purple-50">AI is implemented only with one goal- <br/><strong className="text-[#F39C12] text-lg">to make daily operations easier and more efficient.</strong></p>
            </div>
          </motion.div>

          <motion.div className="lg:w-1/2 w-full relative" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={imageReveal}>
             <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-purple-200 rounded-full blur-3xl opacity-50 -z-10"></div>
             <img src="https://images.unsplash.com/photo-1677442136019-21780ecad995?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" alt="AI Integration" className="rounded-[2rem] shadow-2xl w-full h-[500px] object-cover border-4 border-white" />
          </motion.div>
        </div>
      </section>

      {/* ================= SERVICE 3: Cloud-Ready Platform ================= */}
      <section id="cloud-platform" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto scroll-mt-24">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <motion.div className="lg:w-1/2" initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeInUp}>
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 bg-sky-50 rounded-2xl"><CloudCog className="h-8 w-8 text-sky-600" /></div>
              <h2 className="text-3xl md:text-4xl font-bold text-[#1A2E5A]">Cloud-Ready Platform <br/>Development</h2>
            </div>
            
            <p className="text-gray-600 text-lg mb-8 leading-relaxed">
              We architect systems to operate efficiently in cloud environments with emphasis on:
            </p>

            <ul className="space-y-4 mb-8">
              {[
                { title: 'Scalability', desc: 'Systems that grow seamlessly with your user base and data needs.' },
                { title: 'Security', desc: 'Advanced protection protocols for your sensitive operational data.' },
                { title: 'High availability', desc: 'Ensuring your systems are online and accessible 24/7/365.' },
                { title: 'Performance optimization', desc: 'Fast load times and efficient resource management.' },
                { title: 'API-driven ecosystem support', desc: 'Easy integration with third-party tools and services.' }
              ].map((item, i) => (
                <li key={i} className="flex items-start">
                  <div className="flex-shrink-0 mt-1 mr-4 w-8 h-8 rounded-full bg-sky-100 flex items-center justify-center text-sky-600 font-bold text-sm">{i+1}</div>
                  <div>
                    <h5 className="font-bold text-gray-800">{item.title}</h5>
                    <p className="text-gray-500 text-sm mt-0.5">{item.desc}</p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="border-l-4 border-[#F39C12] pl-6 py-2">
              <p className="text-gray-700 italic font-medium">
                "We help organizations transition smoothly into cloud-based operations, ensuring that the technical foundation is stable and futureproof."
              </p>
            </div>
          </motion.div>

          <motion.div className="lg:w-1/2 w-full" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={imageReveal}>
             <img src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" alt="Cloud Development" className="rounded-tl-[5rem] rounded-br-[5rem] shadow-2xl w-full h-[500px] object-cover" />
          </motion.div>
        </div>
      </section>

      {/* ================= SERVICE 4: SaaS & Product Engineering (Reversed) ================= */}
      <section id="saas-engineering" className="py-24 bg-[#F9F9FB] px-4 sm:px-6 lg:px-8 scroll-mt-24">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row-reverse items-center gap-16">
          <motion.div className="lg:w-1/2" initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeInUp}>
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 bg-orange-50 rounded-2xl"><Rocket className="h-8 w-8 text-[#F39C12]" /></div>
              <h2 className="text-3xl md:text-4xl font-bold text-[#1A2E5A]">SaaS & Product <br/>Engineering</h2>
            </div>
            
            <p className="text-gray-600 text-lg mb-8 leading-relaxed">
              We design and develop subscription-based digital tools built for long-term growth and user retention.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6 mb-10">
              <div className="col-span-full">
                <h4 className="text-[#1A2E5A] font-bold border-b pb-2 mb-4">Our focus includes:</h4>
              </div>
              {[
                'Minimum Viable Product (MVP) development', 
                'User experience refinement', 
                'Feature expansion', 
                'Performance scaling', 
                'Ongoing optimization'
              ].map((item, i) => (
                <div key={i} className="flex items-center bg-white p-4 rounded-xl shadow-sm border border-gray-100 hover:border-[#F39C12] transition-colors">
                  <CheckCircle2 className="h-5 w-5 text-[#F39C12] mr-3" />
                  <span className="font-semibold text-gray-700 text-sm">{item}</span>
                </div>
              ))}
            </div>

            <Link 
              to="/contact" 
              className="inline-flex items-center px-8 py-4 bg-[#1A2E5A] text-white font-bold rounded-full hover:bg-gray-800 transition-colors shadow-lg"
            >
              Start Building Your SaaS <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </motion.div>

          <motion.div className="lg:w-1/2 w-full relative" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={imageReveal}>
             {/* Abstract decorative background */}
             <div className="absolute inset-0 bg-[#F39C12] transform rotate-3 rounded-[3rem] -z-10 opacity-20"></div>
             <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" alt="SaaS Engineering" className="rounded-[3rem] shadow-xl w-full h-[450px] object-cover" />
          </motion.div>
        </div>
      </section>

      {/* ================= FINAL CTA ================= */}
      <section className="py-20 bg-[#F39C12]">
        <div className="max-w-4xl mx-auto text-center px-4">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Need a custom digital ecosystem?</h2>
            <p className="text-white/90 mb-8 text-lg max-w-2xl mx-auto">
              Our engineering team is ready to analyze your operational bottlenecks and architect a solution that scales.
            </p>
            <Link 
              to="/contact" 
              className="inline-flex items-center px-8 py-4 bg-white text-[#1A2E5A] font-bold rounded-full hover:bg-gray-100 transition-colors shadow-xl transform hover:-translate-y-1 duration-200"
            >
              Contact Our Engineers <ArrowRight className="ml-2 h-5 w-5 text-[#F39C12]" />
            </Link>
          </motion.div>
        </div>
      </section>

    </div>
  );
};

export default Services;