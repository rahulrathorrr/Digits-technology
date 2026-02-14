import React from 'react';
import { motion } from 'framer-motion';
import { FileText, Mail } from 'lucide-react';

const TermsConditions = () => {
  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <div className="w-full bg-[#F9F9FB] font-sans text-gray-800 min-h-screen pb-20">
      
      {/* Hero Section */}
      <section className="relative w-full bg-[#1A2E5A] py-20 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle at 2px 2px, white 1px, transparent 0)", backgroundSize: "32px 32px" }}></div>
        <motion.div className="relative z-10 text-center px-4" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <FileText className="h-12 w-12 text-[#F39C12] mx-auto mb-4" />
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-wide">Terms & Conditions</h1>
          <div className="w-16 h-1 bg-[#F39C12] mx-auto rounded-full"></div>
        </motion.div>
      </section>

      {/* Content Section */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-20">
        <motion.div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 border border-gray-100" initial="hidden" animate="visible" variants={fadeInUp}>
          
          <div className="mb-10 pb-6 border-b border-gray-100">
            <p className="text-sm text-gray-500 font-semibold uppercase tracking-wider mb-2">Last Updated: January 2026</p>
            <p className="text-gray-600 leading-relaxed text-lg">
              These Terms & Conditions (“Terms”) govern the use of digitstechno.in, our digital platforms, and all products/services offered by <strong className="text-gray-800">DIGITSTECHNOLOGY PRIVATE LIMITED</strong> (“Digitstechno”, “we”, “our”).
            </p>
            <p className="text-gray-600 leading-relaxed text-lg mt-4 bg-yellow-50 p-4 rounded-lg border-l-4 border-[#F39C12]">
              By accessing our website or using our products, you agree to these Terms. If you do not agree, you must discontinue use.
            </p>
          </div>

          <div className="space-y-10">
            
            {/* Section 1 */}
            <div>
              <h2 className="text-2xl font-bold text-[#1A2E5A] mb-3">1. Acceptance of Terms</h2>
              <p className="text-gray-600 mb-2">By browsing our website, creating an account, accessing our SaaS products, submitting a form, or communicating with us, you agree to follow all rules listed in these Terms. These Terms apply to:</p>
              <ul className="list-disc list-inside text-gray-600 space-y-1 ml-2">
                <li>Website visitors</li>
                <li>Clients</li>
                <li>Product users</li>
                <li>Subscribers</li>
                <li>Any individual interacting with Digitstechno systems</li>
              </ul>
            </div>

            {/* Section 2 */}
            <div>
              <h2 className="text-2xl font-bold text-[#1A2E5A] mb-3">2. Use of Our Website & Services</h2>
              <p className="text-gray-600 mb-2">You agree not to:</p>
              <ul className="list-disc list-inside text-gray-600 space-y-1 ml-2 mb-3">
                <li>Engage in malicious activity</li>
                <li>Attempt unauthorized access</li>
                <li>Interfere with system operations</li>
                <li>Use our services for illegal activities</li>
                <li>Copy or replicate content without permission</li>
                <li>Upload harmful files or malicious code</li>
                <li>Violate intellectual property rights</li>
              </ul>
              <p className="text-red-500 font-medium text-sm">Violation may lead to restricted access or legal action.</p>
            </div>

            {/* Section 3 */}
            <div>
              <h2 className="text-2xl font-bold text-[#1A2E5A] mb-3">3. Intellectual Property</h2>
              <p className="text-gray-600 mb-3">Everything on this website-including text, product descriptions, brand elements, graphics, UI layouts, code, documentation, and related materials-is the intellectual property of DIGITSTECHNOLOGY PRIVATE LIMITED.</p>
              <p className="text-gray-600 mb-2">You may not:</p>
              <ul className="list-disc list-inside text-gray-600 space-y-1 ml-2 mb-2">
                <li>Reproduce, Redistribute, Modify, Reverse engineer</li>
                <li>Extract data, Sell or license any part of our content or software</li>
              </ul>
              <p className="text-gray-600 italic text-sm">...unless expressly permitted through written authorization.</p>
            </div>

            {/* Section 4 & 5 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-gray-50 p-6 rounded-2xl border border-gray-100">
              <div>
                <h2 className="text-xl font-bold text-[#1A2E5A] mb-3">4. Software & Product Licensing</h2>
                <p className="text-gray-600 text-sm mb-2">When using our SaaS platform (including NEXUSFLO), you may be subject to licensing terms specific to that product, which may include:</p>
                <ul className="list-disc list-inside text-gray-600 space-y-1 ml-2 text-sm">
                  <li>Free access tier</li>
                  <li>Paid subscription plans</li>
                  <li>Beta testing access agreements</li>
                  <li>Enterprise contracts</li>
                  <li>Limited trial periods</li>
                </ul>
              </div>
              <div>
                <h2 className="text-xl font-bold text-[#1A2E5A] mb-3">5. Payments & Subscriptions</h2>
                <p className="text-gray-600 text-sm mb-2">(For SaaS products) If applicable, subscription fees:</p>
                <ul className="list-disc list-inside text-gray-600 space-y-1 ml-2 text-sm">
                  <li>Must be paid on time</li>
                  <li>Are non-refundable unless stated otherwise</li>
                  <li>May change with prior notice</li>
                  <li>Are tied to the service duration</li>
                </ul>
              </div>
            </div>

            {/* Section 6 */}
            <div>
              <h2 className="text-2xl font-bold text-[#1A2E5A] mb-3">6. User Accounts & Security</h2>
              <p className="text-gray-600 mb-2">If you create an account:</p>
              <ul className="list-disc list-inside text-gray-600 space-y-1 ml-2 mb-2">
                <li>You must provide accurate information</li>
                <li>You are responsible for maintaining confidentiality</li>
                <li>You must notify us in case of unauthorized use</li>
              </ul>
              <p className="text-gray-500 text-sm">We are not responsible for losses caused by user negligence.</p>
            </div>

            {/* Section 7 */}
            <div>
              <h2 className="text-2xl font-bold text-[#1A2E5A] mb-3">7. Service Availability</h2>
              <p className="text-gray-600 mb-2">Digitstechno strives to maintain high system uptime, but we do not guarantee:</p>
              <ul className="list-disc list-inside text-gray-600 space-y-1 ml-2 mb-2">
                <li>Uninterrupted services or Error-free operation</li>
                <li>Immediate issue resolution or Perfect system performance</li>
              </ul>
              <p className="text-gray-500 text-sm">Maintenance, upgrades, or external factors may cause temporary downtime.</p>
            </div>

            {/* Section 8 & 9 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h2 className="text-xl font-bold text-[#1A2E5A] mb-3">8. Limitation of Liability</h2>
                <p className="text-gray-600 mb-2 text-sm">Digitstechno is not liable for:</p>
                <ul className="list-disc list-inside text-gray-600 space-y-1 ml-2 text-sm">
                  <li>Service interruptions or Data loss caused by user actions</li>
                  <li>Third-party integration failures</li>
                  <li>Indirect or consequential damages</li>
                  <li>Loss of business resulting from misuse</li>
                </ul>
              </div>
              <div>
                <h2 className="text-xl font-bold text-[#1A2E5A] mb-3">9. Termination of Access</h2>
                <p className="text-gray-600 mb-2 text-sm">We may suspend or terminate access if:</p>
                <ul className="list-disc list-inside text-gray-600 space-y-1 ml-2 text-sm">
                  <li>Terms are violated or Malicious activity is detected</li>
                  <li>Account misuse is identified or False info is provided</li>
                </ul>
              </div>
            </div>

            {/* Section 10 & 11 */}
            <div>
              <h2 className="text-2xl font-bold text-[#1A2E5A] mb-2">10. Modifications to Terms</h2>
              <p className="text-gray-600 mb-6">We may update these Terms to reflect changes in business, products, legal requirements, or industry standards. Continued use of the website signifies acceptance of updated Terms.</p>
              
              <h2 className="text-2xl font-bold text-[#1A2E5A] mb-2">11. Governing Law</h2>
              <p className="text-gray-600">These Terms are governed by applicable laws of India. Any disputes will be resolved in accordance with the legal jurisdiction of our registered state.</p>
            </div>

            {/* Section 12 */}
            <div className="bg-[#1A2E5A] rounded-2xl p-8 text-white mt-8 text-center">
              <h2 className="text-2xl font-bold mb-4">12. Contact Information</h2>
              <p className="text-blue-200 mb-4">For questions, clarifications, or concerns about these Terms:</p>
              <a href="mailto:support@digitstechno.in" className="inline-flex items-center justify-center px-6 py-3 bg-[#F39C12] text-white font-bold rounded-full hover:bg-[#d68a10] transition-colors">
                <Mail className="mr-2 h-5 w-5" /> support@digitstechno.in
              </a>
            </div>

          </div>
        </motion.div>
      </section>
    </div>
  );
};

export default TermsConditions;