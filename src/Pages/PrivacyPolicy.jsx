import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Mail } from 'lucide-react';

const PrivacyPolicy = () => {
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
          <ShieldCheck className="h-12 w-12 text-[#F39C12] mx-auto mb-4" />
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-wide">Privacy Policy</h1>
          <div className="w-16 h-1 bg-[#F39C12] mx-auto rounded-full"></div>
        </motion.div>
      </section>

      {/* Content Section */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-20">
        <motion.div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 border border-gray-100" initial="hidden" animate="visible" variants={fadeInUp}>
          
          <div className="mb-10 pb-6 border-b border-gray-100">
            <p className="text-sm text-gray-500 font-semibold uppercase tracking-wider mb-2">Last Updated: January 2026</p>
            <p className="text-gray-600 leading-relaxed text-lg">
              This Privacy Policy explains how <strong className="text-gray-800">DIGITSTECHNOLOGY PRIVATE LIMITED</strong> (“Digitstechno”, “we”, “our”, “us”) collects, uses, stores, and safeguards your personal information when you visit digitstechno.in or use our software, digital tools, and related services.
            </p>
            <p className="text-gray-600 leading-relaxed text-lg mt-4">
              Your privacy is important to us, and we are committed to handling your data responsibly, transparently, and securely.
            </p>
          </div>

          <div className="space-y-12">
            
            {/* Section 1 */}
            <div>
              <h2 className="text-2xl font-bold text-[#1A2E5A] mb-4">1. Information We Collect</h2>
              <p className="text-gray-600 mb-4">We collect information to provide better services and improve user experience. The types of information we collect include:</p>
              
              <div className="space-y-6 pl-4 border-l-2 border-gray-100">
                <div>
                  <h3 className="text-lg font-bold text-gray-800 mb-2">1.1 Personal Information</h3>
                  <p className="text-gray-600 mb-2">Provided voluntarily by users:</p>
                  <ul className="list-disc list-inside text-gray-600 space-y-1 ml-2">
                    <li>Full name</li>
                    <li>Email address</li>
                    <li>Phone number</li>
                    <li>Company/organization name</li>
                    <li>Any message or inquiry submitted via forms</li>
                  </ul>
                </div>
                
                <div>
                  <h3 className="text-lg font-bold text-gray-800 mb-2">1.2 Usage Information</h3>
                  <p className="text-gray-600 mb-2">Automatically collected when you browse our site:</p>
                  <ul className="list-disc list-inside text-gray-600 space-y-1 ml-2">
                    <li>IP address</li>
                    <li>Browser type & version</li>
                    <li>Operating system</li>
                    <li>Device type</li>
                    <li>Pages visited</li>
                    <li>Time spent on pages</li>
                    <li>Referring URLs</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-gray-800 mb-2">1.3 Interaction-Based Information</h3>
                  <p className="text-gray-600 mb-2">When using our products or tools:</p>
                  <ul className="list-disc list-inside text-gray-600 space-y-1 ml-2">
                    <li>Account details (if created for SaaS products)</li>
                    <li>Activity logs</li>
                    <li>Document uploads (if using our productivity tools)</li>
                    <li>Workflow process usage</li>
                    <li>Feature usage data</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-gray-800 mb-2">1.4 Cookies & Tracking Technologies</h3>
                  <p className="text-gray-600 mb-2">We use cookies to:</p>
                  <ul className="list-disc list-inside text-gray-600 space-y-1 ml-2 mb-2">
                    <li>Maintain user sessions</li>
                    <li>Improve website functionality</li>
                    <li>Analyze usage patterns</li>
                    <li>Personalize user experience</li>
                  </ul>
                  <p className="text-gray-600 text-sm italic">Users may disable cookies, but some functionalities may stop working.</p>
                </div>
              </div>
            </div>

            {/* Section 2 */}
            <div>
              <h2 className="text-2xl font-bold text-[#1A2E5A] mb-4">2. How We Use Your Information</h2>
              <p className="text-gray-600 mb-4">We use collected data for the following purposes:</p>
              <ul className="space-y-2 mb-4">
                {["To provide and maintain our services", "To respond to inquiries and support requests", "To improve product functionality and overall experience", "To send operational updates or notifications", "To conduct internal analytics", "To enhance security, prevent abuse, and detect anomalies", "To develop new features and product enhancements"].map((item, i) => (
                  <li key={i} className="flex items-start text-gray-600">
                    <span className="text-[#F39C12] font-bold mr-2">✔</span> {item}
                  </li>
                ))}
              </ul>
              <p className="text-gray-800 font-semibold bg-gray-50 p-3 rounded-lg border border-gray-200">
                We do not sell or rent personal information to third parties.
              </p>
            </div>

            {/* Section 3 */}
            <div>
              <h2 className="text-2xl font-bold text-[#1A2E5A] mb-4">3. Legal Basis for Processing</h2>
              <p className="text-gray-600 mb-2">Depending on your location and product usage, we process your data based on:</p>
              <ul className="list-disc list-inside text-gray-600 space-y-1 ml-2">
                <li>Consent (e.g., submitting a contact form)</li>
                <li>Contractual necessity (e.g., product usage)</li>
                <li>Legitimate interests (e.g., improving services)</li>
                <li>Compliance with legal obligations</li>
              </ul>
            </div>

            {/* Section 4 */}
            <div>
              <h2 className="text-2xl font-bold text-[#1A2E5A] mb-4">4. How We Store & Protect Data</h2>
              <p className="text-gray-600 mb-4">We implement administrative, technical, and physical safeguards to protect your data. Our protection methods include:</p>
              <ul className="list-disc list-inside text-gray-600 space-y-1 ml-2 mb-4">
                <li>Encrypted data transmission</li>
                <li>Secure access control</li>
                <li>Server-side protection measures</li>
                <li>Monitoring for unauthorized access</li>
                <li>Regular system updates</li>
              </ul>
              <p className="text-gray-600">Only authorized employees or contractors with legitimate business needs may access user information.</p>
            </div>

            {/* Section 5 */}
            <div>
              <h2 className="text-2xl font-bold text-[#1A2E5A] mb-4">5. Data Sharing & Third-Party Involvement</h2>
              <p className="text-gray-600 mb-4">We may share your information only under the following conditions:</p>
              
              <div className="space-y-4 pl-4 border-l-2 border-gray-100">
                <div>
                  <h3 className="text-lg font-bold text-gray-800 mb-1">5.1 Service Providers</h3>
                  <p className="text-gray-600 mb-1">With trusted partners assisting us in: Hosting, Analytics, Email delivery, Infrastructure management.</p>
                  <p className="text-gray-500 text-sm">They are required to maintain confidentiality.</p>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-800 mb-1">5.2 Legal Requirements</h3>
                  <p className="text-gray-600">We may disclose data if required to: Comply with legal processes, Respond to valid government requests, Protect rights, safety, or property.</p>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-800 mb-1">5.3 Business Transitions</h3>
                  <p className="text-gray-600">If Digitstechno is involved in merger/acquisition scenarios, user data may be part of transferred assets with prior notice.</p>
                </div>
              </div>
            </div>

            {/* Section 6, 7, 8, 9 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h2 className="text-xl font-bold text-[#1A2E5A] mb-3">6. Your Rights & Choices</h2>
                <p className="text-gray-600 mb-2">You may request the following at any time:</p>
                <ul className="list-disc list-inside text-gray-600 space-y-1 ml-2 mb-2 text-sm">
                  <li>Access to your personal data</li>
                  <li>Correction of inaccurate data</li>
                  <li>Deletion of your data</li>
                  <li>Restriction or objection to processing</li>
                  <li>Withdrawal of consent</li>
                </ul>
              </div>
              
              <div>
                <h2 className="text-xl font-bold text-[#1A2E5A] mb-3">7. Data Retention</h2>
                <p className="text-gray-600 mb-2">We retain data only as long as necessary for:</p>
                <ul className="list-disc list-inside text-gray-600 space-y-1 ml-2 mb-2 text-sm">
                  <li>Service fulfillment</li>
                  <li>Legal compliance</li>
                  <li>Operational requirements</li>
                  <li>Security and auditing</li>
                </ul>
              </div>

              <div>
                <h2 className="text-xl font-bold text-[#1A2E5A] mb-3">8. External Links</h2>
                <p className="text-gray-600 text-sm">Our website may contain external links. We are not responsible for the privacy practices or content of such third-party websites.</p>
              </div>

              <div>
                <h2 className="text-xl font-bold text-[#1A2E5A] mb-3">9. Changes to This Policy</h2>
                <p className="text-gray-600 text-sm">We may update this Privacy Policy occasionally. Updated versions will be marked with a revised date.</p>
              </div>
            </div>

            {/* Section 10 */}
            <div className="bg-[#1A2E5A] rounded-2xl p-8 text-white mt-8 text-center">
              <h2 className="text-2xl font-bold mb-4">10. Contact Us</h2>
              <p className="text-blue-200 mb-4">For questions or concerns about this Privacy Policy:</p>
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

export default PrivacyPolicy;