import React, { useState } from 'react';
import { ChevronDown, Globe, Building, TrendingUp, Shield, Users, ArrowRight, Sparkles, MapPin, Award, BookOpen } from 'lucide-react';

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
    console.log('Form submitted:', formData);
    setSubmissionMessage('شكراً لاهتمامك! سنتواصل معك قريباً - Thank you for your interest! We will contact you soon.');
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
    <div className="min-h-screen overflow-x-hidden">
      {/* Hero Section - Desert Night to Dawn */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pattern-overlay">
        {/* Layered Background - Desert to Night Sky */}
        <div className="absolute inset-0 z-0">
          {/* Base gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-night-sky via-saudi-teal to-desert-amber"></div>

          {/* Islamic geometric pattern overlay */}
          <div className="absolute inset-0 bg-islamic-pattern opacity-30"></div>

          {/* Atmospheric image overlay */}
          <div className="absolute inset-0">
            <img
              src="https://images.unsplash.com/photo-1586724237569-f3d0c1dee8c6?w=1600"
              alt="Saudi Vision 2030"
              className="w-full h-full object-cover opacity-20 mix-blend-overlay"
            />
          </div>

          {/* Floating geometric shapes - inspired by traditional patterns */}
          <div className="absolute top-20 left-10 w-32 h-32 border-2 border-saudi-gold/20 rounded-lg rotate-45 animate-float"></div>
          <div className="absolute bottom-40 right-20 w-24 h-24 border-2 border-heritage-turquoise/20 rounded-full animate-float" style={{ animationDelay: '1s' }}></div>
          <div className="absolute top-1/2 right-10 w-16 h-16 border-2 border-desert-sunset/30 rotate-12 animate-float" style={{ animationDelay: '2s' }}></div>
        </div>

        <div className="container mx-auto px-4 relative z-20 py-32">
          <div className="max-w-5xl mx-auto text-center">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-6 py-3 bg-saudi-gold/10 backdrop-blur-sm border border-saudi-gold/30 rounded-full mb-8 animate-slide-up">
              <Sparkles className="w-4 h-4 text-saudi-gold" />
              <span className="text-saudi-gold font-semibold text-sm tracking-wide">رؤية 2030 | VISION 2030</span>
            </div>

            {/* Main Headline - Amiri font for elegance */}
            <h1 className="font-display text-6xl md:text-8xl font-bold text-white mb-6 leading-tight animate-slide-up stagger-1">
              <span className="block">Gateway to the</span>
              <span className="block text-gradient-gold gold-glow">Kingdom's Future</span>
            </h1>

            {/* Arabic subtitle */}
            <p className="text-3xl md:text-4xl text-white/90 mb-4 arabic animate-slide-up stagger-2 font-display">
              بوابتك لمستقبل المملكة
            </p>

            {/* English subtitle */}
            <p className="text-xl md:text-2xl text-white/80 mb-12 max-w-3xl mx-auto leading-relaxed animate-slide-up stagger-3">
              Connecting global investors to Saudi Arabia's transformative real estate opportunities — from NEOM's futuristic cities to Diriyah's heritage revival
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16 animate-slide-up stagger-4">
              <button
                onClick={() => document.getElementById('signup').scrollIntoView({ behavior: 'smooth' })}
                className="group px-8 py-5 bg-saudi-gold hover:bg-saudi-gold-light text-white font-bold text-lg rounded-xl transition-all duration-300 transform hover:scale-105 hover:shadow-2xl flex items-center justify-center gap-2"
              >
                Begin Your Journey
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="px-8 py-5 bg-white/10 backdrop-blur-md border-2 border-white/30 text-white font-bold text-lg rounded-xl hover:bg-white/20 transition-all duration-300">
                Investment Guide
              </button>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap items-center justify-center gap-8 text-white/90 text-sm animate-slide-up stagger-5">
              <div className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-saudi-gold" />
                <span>Sharia-Compliant</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="w-5 h-5 text-saudi-gold" />
                <span>Vision 2030 Aligned</span>
              </div>
              <div className="flex items-center gap-2">
                <Globe className="w-5 h-5 text-saudi-gold" />
                <span>50+ Countries</span>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-8 h-8 text-white/50" />
        </div>
      </section>

      {/* Vision 2030 Alignment Section */}
      <section className="py-32 bg-desert-sand relative">
        {/* Subtle pattern background */}
        <div className="absolute inset-0 bg-geometric-pattern opacity-50"></div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-20">
            <div className="inline-block mb-4">
              <span className="font-accent text-saudi-burgundy text-sm tracking-[0.3em] uppercase">The Kingdom's Transformation</span>
            </div>
            <h2 className="font-display text-5xl md:text-6xl font-bold text-night-sky mb-6 decorative-line">
              Building Tomorrow's Arabia
            </h2>
            <p className="text-xl text-night-sky/70 max-w-3xl mx-auto leading-relaxed">
              PropConnect powers investment in the world's most ambitious mega-projects,
              from NEOM's $500B future city to the cultural renaissance of AlUla and Diriyah
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {/* NEOM & Mega Projects */}
            <div className="luxury-card p-10 group">
              <div className="w-20 h-20 bg-gradient-to-br from-saudi-teal to-heritage-turquoise rounded-2xl flex items-center justify-center mb-6 group-hover:animate-float">
                <Building className="w-10 h-10 text-white" />
              </div>
              <h3 className="font-display text-2xl font-bold text-night-sky mb-4">Mega-Project Gateway</h3>
              <p className="text-night-sky/70 leading-relaxed mb-4">
                Exclusive access to NEOM, The Line, Red Sea Project, Qiddiya, and ROSHN developments
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-saudi-teal/10 text-saudi-teal text-xs font-semibold rounded-full">NEOM</span>
                <span className="px-3 py-1 bg-saudi-teal/10 text-saudi-teal text-xs font-semibold rounded-full">The Line</span>
                <span className="px-3 py-1 bg-saudi-teal/10 text-saudi-teal text-xs font-semibold rounded-full">Red Sea</span>
              </div>
            </div>

            {/* Heritage & Culture */}
            <div className="luxury-card p-10 group">
              <div className="w-20 h-20 bg-gradient-to-br from-desert-amber to-saudi-gold rounded-2xl flex items-center justify-center mb-6 group-hover:animate-float">
                <MapPin className="w-10 h-10 text-white" />
              </div>
              <h3 className="font-display text-2xl font-bold text-night-sky mb-4">Heritage Meets Future</h3>
              <p className="text-night-sky/70 leading-relaxed mb-4">
                Invest in cultural renaissance projects from AlUla's ancient wonders to Diriyah's historic revival
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-desert-amber/10 text-desert-amber text-xs font-semibold rounded-full">AlUla</span>
                <span className="px-3 py-1 bg-desert-amber/10 text-desert-amber text-xs font-semibold rounded-full">Diriyah</span>
                <span className="px-3 py-1 bg-desert-amber/10 text-desert-amber text-xs font-semibold rounded-full">Jeddah</span>
              </div>
            </div>

            {/* Global Integration */}
            <div className="luxury-card p-10 group">
              <div className="w-20 h-20 bg-gradient-to-br from-saudi-burgundy to-heritage-coral rounded-2xl flex items-center justify-center mb-6 group-hover:animate-float">
                <Globe className="w-10 h-10 text-white" />
              </div>
              <h3 className="font-display text-2xl font-bold text-night-sky mb-4">Seamless Global Access</h3>
              <p className="text-night-sky/70 leading-relaxed mb-4">
                Silicon Valley tech meets Saudi vision — multi-currency, Sharia-compliant, regulatory-ready
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-saudi-burgundy/10 text-saudi-burgundy text-xs font-semibold rounded-full">USD/SAR/INR</span>
                <span className="px-3 py-1 bg-saudi-burgundy/10 text-saudi-burgundy text-xs font-semibold rounded-full">Blockchain</span>
                <span className="px-3 py-1 bg-saudi-burgundy/10 text-saudi-burgundy text-xs font-semibold rounded-full">AI-Powered</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats & Impact Section */}
      <section className="py-32 relative overflow-hidden">
        {/* Dramatic gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-saudi-teal via-saudi-burgundy to-night-sky"></div>
        <div className="absolute inset-0 bg-islamic-pattern opacity-20"></div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid md:grid-cols-4 gap-8 text-center text-white">
            <div className="animate-slide-up stagger-1">
              <div className="font-accent text-7xl md:text-8xl font-bold text-saudi-gold mb-4 gold-glow">$10M+</div>
              <p className="text-xl opacity-90">Investment Interest</p>
              <p className="text-sm opacity-70 mt-2">From global tech professionals</p>
            </div>

            <div className="animate-slide-up stagger-2">
              <div className="font-accent text-7xl md:text-8xl font-bold text-saudi-gold mb-4 gold-glow">50+</div>
              <p className="text-xl opacity-90">Developer Partners</p>
              <p className="text-sm opacity-70 mt-2">Across mega-projects</p>
            </div>

            <div className="animate-slide-up stagger-3">
              <div className="font-accent text-7xl md:text-8xl font-bold text-saudi-gold mb-4 gold-glow">500+</div>
              <p className="text-xl opacity-90">Early Investors</p>
              <p className="text-sm opacity-70 mt-2">Trusted community</p>
            </div>

            <div className="animate-slide-up stagger-4">
              <div className="font-accent text-7xl md:text-8xl font-bold text-saudi-gold mb-4 gold-glow">5</div>
              <p className="text-xl opacity-90">Major Saudi Cities</p>
              <p className="text-sm opacity-70 mt-2">Connected markets</p>
            </div>
          </div>

          {/* Vision Statement */}
          <div className="mt-20 max-w-4xl mx-auto text-center">
            <blockquote className="font-display text-3xl md:text-4xl text-white leading-relaxed mb-6">
              "From the ancient spice routes to tomorrow's smart cities —
              we're building the bridge for global investors to be part of history"
            </blockquote>
            <p className="text-white/80 text-lg">— PropConnect Saudi Leadership</p>
          </div>
        </div>
      </section>

      {/* Why Saudi Arabia Section */}
      <section className="py-32 bg-white relative pattern-overlay">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <span className="font-accent text-saudi-teal text-sm tracking-[0.3em] uppercase block mb-4">Why Now</span>
              <h2 className="font-display text-5xl font-bold text-night-sky mb-6">
                A Nation Transforming at Unprecedented Speed
              </h2>
              <p className="text-xl text-night-sky/70 leading-relaxed mb-8">
                Vision 2030 is reshaping Saudi Arabia into a global investment hub.
                From relaxed foreign ownership laws to world-class infrastructure,
                the Kingdom is opening its doors like never before.
              </p>

              <div className="space-y-6">
                {[
                  { icon: Shield, title: 'Sharia-Compliant Options', desc: 'Ethical investment structures' },
                  { icon: TrendingUp, title: '100% Foreign Ownership', desc: 'New regulations unlock opportunities' },
                  { icon: Users, title: 'Tech Diaspora Focus', desc: 'Built for global professionals' },
                  { icon: BookOpen, title: 'Full Legal Support', desc: 'Navigate regulations with confidence' }
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-4 items-start group">
                    <div className="w-12 h-12 bg-saudi-gold/10 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-saudi-gold/20 transition-colors">
                      <item.icon className="w-6 h-6 text-saudi-gold" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg text-night-sky mb-1">{item.title}</h4>
                      <p className="text-night-sky/70">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              {/* Image with decorative frame */}
              <div className="relative z-10">
                <div className="absolute -inset-4 bg-gradient-to-br from-saudi-gold/20 to-saudi-teal/20 rounded-3xl blur-xl"></div>
                <img
                  src="https://images.unsplash.com/photo-1590487158980-d5b1d8818388?w=800"
                  alt="Saudi Arabia Development"
                  className="relative z-10 w-full h-[600px] object-cover rounded-2xl shadow-2xl"
                />
              </div>

              {/* Floating stats card */}
              <div className="absolute bottom-8 -left-8 bg-white/95 backdrop-blur-sm p-6 rounded-2xl shadow-2xl border border-saudi-gold/20 z-20 animate-float">
                <div className="font-accent text-4xl font-bold text-saudi-burgundy mb-2">$500B</div>
                <p className="text-sm text-night-sky/70">NEOM Investment</p>
              </div>

              <div className="absolute top-8 -right-8 bg-white/95 backdrop-blur-sm p-6 rounded-2xl shadow-2xl border border-saudi-gold/20 z-20 animate-float" style={{ animationDelay: '1s' }}>
                <div className="font-accent text-4xl font-bold text-saudi-teal mb-2">2026</div>
                <p className="text-sm text-night-sky/70">Market Opens</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Early Access Form */}
      <section id="signup" className="py-32 relative overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-desert-sand via-white to-desert-sand"></div>
        <div className="absolute inset-0 bg-geometric-pattern opacity-30"></div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto">
            {/* Form Card */}
            <div className="luxury-card p-12 md:p-16">
              <div className="text-center mb-12">
                <span className="font-accent text-saudi-burgundy text-sm tracking-[0.3em] uppercase block mb-4">Early Access</span>
                <h2 className="font-display text-4xl md:text-5xl font-bold text-night-sky mb-4 decorative-line">
                  Join the Pioneers
                </h2>
                <p className="text-xl arabic text-night-sky/80 mb-2">كن من رواد الاستثمار</p>
                <p className="text-night-sky/70">
                  Be among the first global investors when PropConnect launches in January 2026
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-8">
                {/* Name & Email */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block font-semibold text-night-sky mb-3">Full Name *</label>
                    <input
                      type="text"
                      required
                      className="w-full px-5 py-4 border-2 border-saudi-gold/20 rounded-xl focus:border-saudi-gold focus:ring-4 focus:ring-saudi-gold/10 transition-all outline-none bg-white"
                      value={formData.fullName}
                      onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                      placeholder="Ahmed Al-Rashid"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold text-night-sky mb-3">Email Address *</label>
                    <input
                      type="email"
                      required
                      className="w-full px-5 py-4 border-2 border-saudi-gold/20 rounded-xl focus:border-saudi-gold focus:ring-4 focus:ring-saudi-gold/10 transition-all outline-none bg-white"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      placeholder="your@email.com"
                    />
                  </div>
                </div>

                {/* Phone & Location */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block font-semibold text-night-sky mb-3">Phone (with country code) *</label>
                    <input
                      type="tel"
                      required
                      placeholder="+1 650 555 1234"
                      className="w-full px-5 py-4 border-2 border-saudi-gold/20 rounded-xl focus:border-saudi-gold focus:ring-4 focus:ring-saudi-gold/10 transition-all outline-none bg-white"
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    />
                  </div>

                  <div>
                    <label className="block font-semibold text-night-sky mb-3">Current Location</label>
                    <select
                      className="w-full px-5 py-4 border-2 border-saudi-gold/20 rounded-xl focus:border-saudi-gold focus:ring-4 focus:ring-saudi-gold/10 transition-all outline-none bg-white"
                      value={formData.location}
                      onChange={(e) => setFormData({...formData, location: e.target.value})}
                    >
                      <option value="">Select Your Location</option>
                      <option value="us-bay-area">USA - Bay Area</option>
                      <option value="us-other">USA - Other</option>
                      <option value="canada">Canada</option>
                      <option value="uk">United Kingdom</option>
                      <option value="uae">United Arab Emirates</option>
                      <option value="india">India</option>
                      <option value="pakistan">Pakistan</option>
                      <option value="saudi">Saudi Arabia</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>

                {/* Investment Details */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block font-semibold text-night-sky mb-3">Investment Range</label>
                    <select
                      className="w-full px-5 py-4 border-2 border-saudi-gold/20 rounded-xl focus:border-saudi-gold focus:ring-4 focus:ring-saudi-gold/10 transition-all outline-none bg-white"
                      value={formData.investmentRange}
                      onChange={(e) => setFormData({...formData, investmentRange: e.target.value})}
                    >
                      <option value="">Select Investment Range</option>
                      <option value="100-250">$100K - $250K</option>
                      <option value="250-500">$250K - $500K</option>
                      <option value="500-1000">$500K - $1M</option>
                      <option value="1000-5000">$1M - $5M</option>
                      <option value="5000+">$5M+</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-semibold text-night-sky mb-3">Investment Timeline</label>
                    <select
                      className="w-full px-5 py-4 border-2 border-saudi-gold/20 rounded-xl focus:border-saudi-gold focus:ring-4 focus:ring-saudi-gold/10 transition-all outline-none bg-white"
                      value={formData.timeline}
                      onChange={(e) => setFormData({...formData, timeline: e.target.value})}
                    >
                      <option value="">Select Your Timeline</option>
                      <option value="immediate">Immediate (Launch Day)</option>
                      <option value="3months">Within 3 months</option>
                      <option value="6months">Within 6 months</option>
                      <option value="1year">Within 1 year</option>
                      <option value="exploring">Just Exploring</option>
                    </select>
                  </div>
                </div>

                {/* Preferred Cities */}
                <div>
                  <label className="block font-semibold text-night-sky mb-4">Preferred Investment Cities</label>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {[
                      { name: 'Riyadh', desc: 'Capital Hub' },
                      { name: 'Jeddah', desc: 'Red Sea Gateway' },
                      { name: 'NEOM', desc: 'Future City' },
                      { name: 'AlUla', desc: 'Heritage Site' },
                      { name: 'Dammam', desc: 'Eastern Province' },
                      { name: 'Diriyah', desc: 'Historic Revival' }
                    ].map((city) => (
                      <label
                        key={city.name}
                        className="relative flex items-start gap-3 cursor-pointer p-4 border-2 border-saudi-gold/20 rounded-xl hover:border-saudi-gold hover:bg-saudi-gold/5 transition-all group"
                      >
                        <input
                          type="checkbox"
                          className="w-5 h-5 text-saudi-gold border-saudi-gold/30 rounded focus:ring-saudi-gold focus:ring-offset-0 mt-0.5"
                          checked={formData.preferredCities.includes(city.name)}
                          onChange={() => handleCityToggle(city.name)}
                        />
                        <div>
                          <span className="block font-semibold text-night-sky group-hover:text-saudi-teal transition-colors">{city.name}</span>
                          <span className="text-xs text-night-sky/60">{city.desc}</span>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full py-5 bg-gradient-to-r from-saudi-teal via-saudi-burgundy to-saudi-gold text-white font-bold text-lg rounded-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-[1.02] relative overflow-hidden group"
                >
                  <span className="relative z-10 flex items-center justify-center gap-2">
                    Secure My Early Access
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-saudi-gold to-saudi-teal opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </button>

                {submissionMessage && (
                  <div className="text-center p-6 bg-saudi-gold/10 border-2 border-saudi-gold/30 rounded-xl">
                    <p className="text-saudi-teal font-semibold text-lg">{submissionMessage}</p>
                  </div>
                )}

                <p className="text-sm text-center text-night-sky/60">
                  <Shield className="w-4 h-4 inline mr-2" />
                  Your data is protected under Saudi data protection regulations and GDPR
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Trust & Partners Section */}
      <section className="py-32 bg-night-sky relative overflow-hidden">
        <div className="absolute inset-0 bg-islamic-pattern opacity-10"></div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <h3 className="font-display text-4xl font-bold text-white mb-4">
              Aligned with the Kingdom's Vision
            </h3>
            <p className="text-white/70 text-lg">Supporting Saudi Arabia's transformation into a global investment destination</p>
          </div>

          {/* Partner Logos/Names */}
          <div className="flex flex-wrap justify-center items-center gap-12 mb-16">
            {['Vision 2030', 'NEOM', 'Red Sea Project', 'Qiddiya', 'ROSHN', 'Diriyah'].map((partner) => (
              <div key={partner} className="font-accent text-white/40 hover:text-saudi-gold text-xl tracking-wider transition-all duration-300 cursor-pointer">
                {partner}
              </div>
            ))}
          </div>

          {/* Testimonial */}
          <div className="max-w-4xl mx-auto">
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-12">
              <blockquote className="font-display text-2xl md:text-3xl text-white leading-relaxed text-center mb-6">
                "From the deserts that birthed ancient civilizations to the smart cities of tomorrow —
                PropConnect is the bridge between heritage and innovation"
              </blockquote>
              <div className="text-center">
                <p className="text-saudi-gold font-semibold text-lg">PropConnect Saudi Leadership</p>
                <p className="text-white/60 text-sm">Building the Future of Arabian Real Estate</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-night-sky-light text-white py-20 border-t border-white/10">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div>
              <h4 className="font-display text-2xl font-bold mb-6 text-saudi-gold">PropConnect</h4>
              <p className="text-white/70 leading-relaxed mb-6">
                Connecting global investors to Saudi Arabia's Vision 2030 real estate transformation.
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-saudi-gold transition-colors">
                  <span className="sr-only">LinkedIn</span>
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
                </a>
                <a href="#" className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-saudi-gold transition-colors">
                  <span className="sr-only">Twitter</span>
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/></svg>
                </a>
              </div>
            </div>

            <div>
              <h4 className="font-semibold text-lg mb-6">About</h4>
              <ul className="space-y-3 text-white/70">
                <li><a href="#" className="hover:text-saudi-gold transition-colors">Our Mission</a></li>
                <li><a href="#" className="hover:text-saudi-gold transition-colors">Vision 2030 Alignment</a></li>
                <li><a href="#" className="hover:text-saudi-gold transition-colors">Leadership Team</a></li>
                <li><a href="#" className="hover:text-saudi-gold transition-colors">Careers</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-lg mb-6">For Investors</h4>
              <ul className="space-y-3 text-white/70">
                <li><a href="#" className="hover:text-saudi-gold transition-colors">Why Saudi Arabia</a></li>
                <li><a href="#" className="hover:text-saudi-gold transition-colors">Investment Guide</a></li>
                <li><a href="#" className="hover:text-saudi-gold transition-colors">Market Reports</a></li>
                <li><a href="#" className="hover:text-saudi-gold transition-colors">FAQ</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-lg mb-6">Legal</h4>
              <ul className="space-y-3 text-white/70">
                <li><a href="#" className="hover:text-saudi-gold transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-saudi-gold transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-saudi-gold transition-colors">Compliance</a></li>
                <li><a href="#" className="hover:text-saudi-gold transition-colors">Regulatory Info</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/60 text-sm">
              © 2024 PropConnect Saudi. Building the Future of Arabian Real Estate.
            </p>
            <p className="text-white/60 text-sm">
              Riyadh, Kingdom of Saudi Arabia 🇸🇦
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
