import React, { useState } from 'react';
import { ChevronDown, Globe, Building, TrendingUp, Shield, Users, ArrowRight } from 'lucide-react';

const LandingPage = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    location: '',
    investmentRange: '',
    timeline: '',
    preferredCities: []
  });
  const [submissionMessage, setSubmissionMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
    // In a real app, you would send this data to your backend API
    // For now, we'll just show a success message
    setSubmissionMessage('Thank you for your interest! We will contact you soon.');
    // Clear form after submission (optional)
    setFormData({
      fullName: '',
      email: '',
      phone: '',
      location: '',
      investmentRange: '',
      timeline: '',
      preferredCities: []
    });
  };

  const handleCityToggle = (city) => {
    setFormData(prev => ({
      ...prev,
      preferredCities: prev.preferredCities.includes(city)
        ? prev.preferredCities.filter(c => c !== city)
        : [...prev.preferredCities, city]
    }));
  };

  return (
    <div className="font-sans text-gray-900">
      {/* Hero Section */}
      <section className="relative pt-24 pb-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-br from-saudi-green/90 to-vision-blue/90 z-10"></div>
          <img 
            src="https://images.unsplash.com/photo-1586724237569-f3d0c1dee8c6?w=1600" 
            alt="Saudi Skyline" 
            className="w-full h-full object-cover"
          />
        </div>
        
        <div className="container mx-auto px-4 relative z-20">
          <div className="max-w-4xl mx-auto text-center text-white">
            <h2 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Connecting Global Investors to Saudi Arabia's Real Estate Future
            </h2>
            <p className="text-2xl mb-2 opacity-90 arabic">ربط المستثمرين العالميين بمستقبل العقارات في المملكة</p>
            <p className="text-xl mb-8 opacity-80">Aligned with Vision 2030 | Opening January 2026</p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={() => document.getElementById('signup').scrollIntoView({ behavior: 'smooth' })}
                className="px-8 py-4 bg-white text-saudi-green font-semibold rounded-lg hover:bg-gray-100 transition transform hover:scale-105"
              >
                Join Early Access
              </button>
              <button className="px-8 py-4 bg-transparent border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-saudi-green transition">
                Download Investment Guide
              </button>
            </div>
            
            <div className="mt-12 flex items-center justify-center gap-8 text-sm">
              <span className="flex items-center gap-2">
                <Shield className="w-5 h-5" />
                Building Tomorrow's Saudi Arabia
              </span>
              <span className="flex items-center gap-2">
                <Shield className="w-5 h-5" />
                Vision 2030 Compliant
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Vision Alignment Section */}
      <section id="vision" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <h3 className="text-4xl font-bold text-center text-saudi-green mb-16">
            Empowering Vision 2030's Real Estate Transformation
          </h3>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-lg transition">
              <div className="w-16 h-16 bg-gradient-to-br from-saudi-green to-vision-blue rounded-xl flex items-center justify-center mb-6">
                <Building className="w-8 h-8 text-white" />
              </div>
              <h4 className="text-xl font-bold mb-3">NEOM Integration Ready</h4>
              <p className="text-gray-600">Supporting mega-project investments across the Kingdom's transformative developments</p>
            </div>
            
            <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-lg transition">
              <div className="w-16 h-16 bg-gradient-to-br from-saudi-green to-vision-blue rounded-xl flex items-center justify-center mb-6">
                <Globe className="w-8 h-8 text-white" />
              </div>
              <h4 className="text-xl font-bold mb-3">Global Gateway</h4>
              <p className="text-gray-600">Connecting 50+ countries to Saudi opportunities with seamless cross-border transactions</p>
            </div>
            
            <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-lg transition">
              <div className="w-16 h-16 bg-gradient-to-br from-saudi-green to-vision-blue rounded-xl flex items-center justify-center mb-6">
                <TrendingUp className="w-8 h-8 text-white" />
              </div>
              <h4 className="text-xl font-bold mb-3">Data-Driven Decisions</h4>
              <p className="text-gray-600">AI-powered market intelligence for smart investment strategies</p>
            </div>
          </div>
        </div>
      </section>

      {/* Value Proposition */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl font-bold text-saudi-green mb-2">Silicon Valley Meets Saudi Vision</h3>
              <p className="text-xl text-gray-600 mb-8">For International Investors</p>
              
              <div className="space-y-4">
                {[
                  'Trusted by 500+ tech professionals',
                  'Sharia-compliant investment options',
                  'Full regulatory compliance support',
                  'Multi-currency transactions (USD/SAR/INR/PKR)'
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="w-6 h-6 bg-saudi-green rounded-full flex items-center justify-center">
                      <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-saudi-green to-vision-blue p-8 rounded-2xl text-white">
              <div className="grid grid-cols-3 gap-8 text-center">
                <div>
                  <div className="text-3xl font-bold mb-2">$10M+</div>
                  <div className="text-sm opacity-90">Investment Interest</div>
                </div>
                <div>
                  <div className="text-3xl font-bold mb-2">50+</div>
                  <div className="text-sm opacity-90">Partner Developers</div>
                </div>
                <div>
                  <div className="text-3xl font-bold mb-2">5</div>
                  <div className="text-sm opacity-90">Saudi Cities</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <h3 className="text-4xl font-bold text-center text-saudi-green mb-16">
            Technology Powering Tomorrow's Investments
          </h3>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white/70 backdrop-blur p-8 rounded-2xl border border-gray-200">
              <h4 className="text-xl font-bold mb-3">AI Market Analysis</h4>
              <p className="text-gray-600">Powered by advanced algorithms analyzing Saudi market trends</p>
            </div>
            
            <div className="bg-white/70 backdrop-blur p-8 rounded-2xl border border-gray-200">
              <h4 className="text-xl font-bold mb-3">Blockchain Property Records</h4>
              <p className="text-gray-600">Transparent, secure transaction history</p>
            </div>
            
            <div className="bg-white/70 backdrop-blur p-8 rounded-2xl border border-gray-200">
              <h4 className="text-xl font-bold mb-3">Virtual Reality Tours</h4>
              <p className="text-gray-600">Experience properties from anywhere globally</p>
            </div>
          </div>
        </div>
      </section>

      {/* Sign Up Form */}
      <section id="signup" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
              <h3 className="text-3xl font-bold text-center text-saudi-green mb-2">
                Be Among the First International Investors
              </h3>
              <p className="text-center text-gray-600 mb-8 arabic text-xl">كن من أوائل المستثمرين الدوليين</p>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Full Name *</label>
                    <input
                      type="text"
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-saudi-green focus:border-transparent"
                      value={formData.fullName}
                      onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Email *</label>
                    <input
                      type="email"
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-saudi-green focus:border-transparent"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                    />
                  </div>
                </div>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Phone (with country code) *</label>
                    <input
                      type="tel"
                      required
                      placeholder="+1 555 123 4567"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-saudi-green focus:border-transparent"
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Current Location</label>
                    <select
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-saudi-green focus:border-transparent"
                      value={formData.location}
                      onChange={(e) => setFormData({...formData, location: e.target.value})}
                    >
                      <option value="">Select Location</option>
                      <option value="us-bay-area">US - Bay Area</option>
                      <option value="us-other">US - Other</option>
                      <option value="canada">Canada</option>
                      <option value="uk">United Kingdom</option>
                      <option value="uae">UAE</option>
                      <option value="india">India</option>
                      <option value="pakistan">Pakistan</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Investment Range</label>
                    <select
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-saudi-green focus:border-transparent"
                      value={formData.investmentRange}
                      onChange={(e) => setFormData({...formData, investmentRange: e.target.value})}
                    >
                      <option value="">Select Range</option>
                      <option value="100-250">$100K - $250K</option>
                      <option value="250-500">$250K - $500K</option>
                      <option value="500-1000">$500K - $1M</option>
                      <option value="1000+">$1M+</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Investment Timeline</label>
                    <select
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-saudi-green focus:border-transparent"
                      value={formData.timeline}
                      onChange={(e) => setFormData({...formData, timeline: e.target.value})}
                    >
                      <option value="">Select Timeline</option>
                      <option value="immediate">Immediate (When market opens)</option>
                      <option value="6months">Within 6 months</option>
                      <option value="1year">Within 1 year</option>
                    </select>
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Preferred Cities (Select all that apply)</label>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {['Riyadh', 'Jeddah', 'NEOM', 'Red Sea', 'Dammam', 'Makkah'].map((city) => (
                      <label key={city} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          className="w-4 h-4 text-saudi-green border-gray-300 rounded focus:ring-saudi-green"
                          checked={formData.preferredCities.includes(city)}
                          onChange={() => handleCityToggle(city)}
                        />
                        <span className="text-sm text-gray-700">{city}</span>
                      </label>
                    ))}
                  </div>
                </div>
                
                <button
                  type="submit"
                  className="w-full py-4 bg-gradient-to-r from-saudi-green to-vision-blue text-white font-semibold rounded-lg hover:shadow-lg transition transform hover:scale-[1.02]"
                >
                  Join Vision 2030 Early Access
                </button>
                
                {submissionMessage && (
                  <p className="text-center text-saudi-green mt-4 font-medium">{submissionMessage}</p>
                )}

                <p className="text-xs text-center text-gray-500 mt-4">
                  Your data is protected under Saudi data protection regulations
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Authority Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h3 className="text-3xl font-bold text-center text-saudi-green mb-12">
            Aligned with Saudi Arabia's Transformation
          </h3>
          
          <div className="flex flex-wrap justify-center items-center gap-8 mb-12">
            {['Vision 2030', 'NEOM', 'Red Sea Project', 'Qiddiya', 'ROSHN'].map((partner) => (
              <div key={partner} className="text-gray-400 font-semibold text-lg hover:text-saudi-green transition">
                {partner}
              </div>
            ))}
          </div>
          
          <div className="max-w-3xl mx-auto bg-gray-50 p-8 rounded-xl">
            <blockquote className="text-xl text-gray-700 italic text-center">
              "Supporting the Kingdom's vision to become a global investment destination"
            </blockquote>
            <p className="text-center text-gray-600 mt-4">- PropConnect Saudi Leadership</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-saudi-green text-white py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="font-semibold text-lg mb-4">About PropConnect</h4>
              <ul className="space-y-2 text-sm text-gray-300">
                <li><a href="#" className="hover:text-white transition">Our Mission</a></li>
                <li><a href="#" className="hover:text-white transition">Vision 2030 Alignment</a></li>
                <li><a href="#" className="hover:text-white transition">Leadership Team</a></li>
                <li><a href="#" className="hover:text-white transition">Careers</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold text-lg mb-4">Investors</h4>
              <ul className="space-y-2 text-sm text-gray-300">
                <li><a href="#" className="hover:text-white transition">Why Saudi Arabia</a></li>
                <li><a href="#" className="hover:text-white transition">Investment Guide</a></li>
                <li><a href="#" className="hover:text-white transition">Market Reports</a></li>
                <li><a href="#" className="hover:text-white transition">FAQ</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold text-lg mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-gray-300">
                <li><a href="#" className="hover:text-white transition">Terms of Service</a></li>
                <li><a href="#" className="hover:text-white transition">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white transition">Compliance</a></li>
                <li><a href="#" className="hover:text-white transition">Regulatory Info</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold text-lg mb-4">Contact</h4>
              <ul className="space-y-2 text-sm text-gray-300">
                <li>Riyadh Office (Coming Soon)</li>
                <li><a href="mailto:contact@propconnectsaudi.com" className="hover:text-white transition">contact@propconnectsaudi.com</a></li>
                <li className="flex gap-4 mt-4">
                  <a href="#" className="hover:text-white transition">LinkedIn</a>
                  <a href="#" className="hover:text-white transition">Twitter</a>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-white/20 pt-8 text-center text-sm text-gray-300">
            © 2024 PropConnect Saudi. Building the Future of Saudi Real Estate.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;