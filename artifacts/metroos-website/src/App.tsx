import { useState, useEffect, useRef } from "react";

function useInView(threshold = 0.1) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold]);
  return { ref, inView };
}

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const navLinks = [
    { label: "Product", href: "#solution" },
    { label: "About", href: "#why" },
    { label: "Contact", href: "#traction" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-[#080c14]/95 backdrop-blur-md border-b border-purple-900/20 shadow-lg" : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <a href="#" className="flex items-center gap-3 group">
          <img
            src="/icon.png"
            alt="MetroOs icon"
            className="h-9 w-auto transition-transform duration-300 group-hover:scale-105"
          />
          <span className="text-white font-bold text-xl tracking-tight">
            Metro<span className="text-purple-400">Os</span>
          </span>
        </a>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm text-slate-400 hover:text-white transition-colors duration-200"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#traction"
            className="btn-primary bg-purple-600 hover:bg-purple-500 text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-all duration-200 hover:scale-105"
          >
            Join Pilot
          </a>
        </div>

        <button
          className="md:hidden text-slate-400 hover:text-white"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {menuOpen
              ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            }
          </svg>
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-[#080c14]/98 border-b border-purple-900/20 px-6 pb-6">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="block py-3 text-slate-400 hover:text-white transition-colors border-b border-slate-800"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#traction"
            onClick={() => setMenuOpen(false)}
            className="mt-4 inline-block bg-purple-600 hover:bg-purple-500 text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-all duration-200"
          >
            Join Pilot
          </a>
        </div>
      )}
    </nav>
  );
}

function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden hero-grid">
      <div className="absolute inset-0 bg-gradient-to-b from-purple-900/10 via-transparent to-[#080c14]" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl" />
      <div className="absolute top-1/2 right-1/4 w-64 h-64 bg-violet-800/10 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center pt-24 pb-16">
        <div className="animate-fade-in inline-flex items-center gap-2 bg-purple-900/30 border border-purple-700/30 text-purple-300 text-sm font-medium px-4 py-1.5 rounded-full mb-8">
          <span className="w-2 h-2 rounded-full bg-purple-400 animate-pulse" />
          Piloting in Nairobi, Kenya
        </div>

        <h1 className="animate-fade-in-delay-1 text-5xl md:text-7xl font-black text-white leading-[1.05] tracking-tight mb-6">
          The Operating System<br />
          <span className="gradient-text">for African Transit</span>
        </h1>

        <p className="animate-fade-in-delay-2 text-lg md:text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed mb-10">
          Payments, intelligence, and electric infrastructure for the continent's moving cities. Starting in Nairobi.
        </p>

        <div className="animate-fade-in-delay-3 flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#traction"
            className="btn-primary bg-purple-600 hover:bg-purple-500 text-white font-bold px-8 py-4 rounded-xl text-base transition-all duration-200 hover:scale-105"
          >
            Join the Pilot
          </a>
          <a
            href="#solution"
            className="gradient-border bg-white/5 hover:bg-white/10 text-white font-semibold px-8 py-4 rounded-xl text-base transition-all duration-200 hover:scale-105"
          >
            Learn More
          </a>
        </div>

        <div className="mt-20 flex justify-center">
          <svg className="w-6 h-6 text-slate-600 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>
    </section>
  );
}

function Problem() {
  const { ref, inView } = useInView();
  const stats = [
    {
      number: "40,000+",
      label: "Matatus & 500+ SACCOs",
      description: "A fragmented, cash-driven ecosystem with no unified operating layer.",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
    },
    {
      number: "$500M",
      label: "Annual Revenue, 30% Leakage",
      description: "Hundreds of millions lost to cash leakage, fraud, and inefficiency every year.",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
    {
      number: "Zero",
      label: "Real-Time Data for Planning",
      description: "City planners, SACCOs, and commuters operate completely blind — no data, no tools.",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ),
    },
  ];

  return (
    <section id="problem" className="py-24 px-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#080c14] via-slate-900/20 to-[#080c14]" />
      <div ref={ref} className="relative z-10 max-w-6xl mx-auto">
        <div className={`text-center mb-16 transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <p className="text-purple-400 text-sm font-semibold uppercase tracking-widest mb-4">The Problem</p>
          <h2 className="text-4xl md:text-5xl font-black text-white leading-tight max-w-3xl mx-auto">
            Nairobi Moves 2 Million People Daily.{" "}
            <span className="gradient-text">No One Knows How.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {stats.map((stat, i) => (
            <div
              key={stat.number}
              className={`gradient-border glow rounded-2xl bg-slate-900/60 p-8 transition-all duration-700 ${
                inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
              }`}
              style={{ transitionDelay: `${i * 120}ms` }}
            >
              <div className="w-12 h-12 bg-purple-900/40 border border-purple-700/30 rounded-xl flex items-center justify-center text-purple-400 mb-6">
                {stat.icon}
              </div>
              <div className="text-4xl font-black text-white mb-2">{stat.number}</div>
              <div className="text-base font-bold text-purple-300 mb-3">{stat.label}</div>
              <p className="text-slate-400 text-sm leading-relaxed">{stat.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Solution() {
  const { ref, inView } = useInView();
  const features = [
    {
      title: "Payments",
      color: "from-purple-600 to-violet-700",
      icon: (
        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
        </svg>
      ),
      items: ["Contextual NFC cards", "Driver terminals", "Automated SACCO settlements"],
      description: "Replace cash chaos with seamless digital payments that work for drivers and commuters alike.",
    },
    {
      title: "Intelligence",
      color: "from-violet-600 to-indigo-700",
      icon: (
        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
      ),
      items: ["Route optimization", "Demand prediction", "SACCO dashboards"],
      description: "Data-driven insights that let SACCOs, drivers, and city planners finally see what's happening.",
    },
    {
      title: "Energy",
      color: "from-indigo-600 to-blue-700",
      icon: (
        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
      items: ["EV charging infrastructure", "Fleet financing", "Grid management"],
      description: "Future-proof the matatu ecosystem with electric vehicles and smart energy infrastructure.",
    },
  ];

  return (
    <section id="solution" className="py-24 px-6 relative">
      <div ref={ref} className="max-w-6xl mx-auto">
        <div className={`text-center mb-16 transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <p className="text-purple-400 text-sm font-semibold uppercase tracking-widest mb-4">The Solution</p>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-5">
            Three Layers.{" "}
            <span className="gradient-text">One Platform.</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-xl mx-auto">
            A full-stack operating system built from the ground up for African transit networks.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <div
              key={feature.title}
              className={`gradient-border rounded-2xl bg-slate-900/40 p-8 hover:bg-slate-900/70 transition-all duration-700 group ${
                inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
              }`}
              style={{ transitionDelay: `${i * 130}ms` }}
            >
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform duration-300`}>
                {feature.icon}
              </div>
              <h3 className="text-2xl font-black text-white mb-3">{feature.title}</h3>
              <p className="text-slate-400 text-sm mb-5 leading-relaxed">{feature.description}</p>
              <ul className="space-y-2">
                {feature.items.map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm text-slate-300">
                    <svg className="w-4 h-4 text-purple-400 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyItWorks() {
  const { ref, inView } = useInView();

  return (
    <section id="why" className="py-24 px-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-900/5 to-transparent" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-purple-900/5 rounded-full blur-3xl" />

      <div ref={ref} className="relative z-10 max-w-6xl mx-auto">
        <div className={`text-center mb-16 transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <p className="text-purple-400 text-sm font-semibold uppercase tracking-widest mb-4">Why It Works</p>
          <h2 className="text-4xl md:text-5xl font-black text-white">
            Built <span className="gradient-text">Different</span>
          </h2>
        </div>

        <div className={`grid grid-cols-1 md:grid-cols-2 gap-8 transition-all duration-700 delay-200 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
          <div className="gradient-border rounded-2xl bg-red-950/20 border-red-900/20 p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 rounded-full bg-red-900/40 flex items-center justify-center">
                <svg className="w-4 h-4 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-red-400">Others</h3>
            </div>
            <p className="text-slate-400 leading-relaxed mb-4">
              Imposed top-down mandates that ignore how drivers and SACCOs actually work. Built for governments, not operators.
            </p>
            <ul className="space-y-2">
              {["Ignored SACCO autonomy", "Disrupted driver income", "Failed to gain adoption"].map((item) => (
                <li key={item} className="flex items-center gap-2 text-sm text-slate-500">
                  <span className="w-4 h-4 text-red-500">✗</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="gradient-border rounded-2xl bg-purple-950/20 p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 rounded-full bg-purple-900/40 flex items-center justify-center">
                <svg className="w-4 h-4 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-purple-400">MetroOs</h3>
            </div>
            <p className="text-slate-300 leading-relaxed mb-4">
              We empower drivers and SACCOs with tools that increase earnings, provide transparency, and put them in control.
            </p>
            <ul className="space-y-2">
              {["SACCO-first design", "Driver earnings increase", "Bottom-up adoption"].map((item) => (
                <li key={item} className="flex items-center gap-2 text-sm text-slate-300">
                  <span className="text-purple-400">✓</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function Traction() {
  const { ref, inView } = useInView();
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) setSubmitted(true);
  };

  return (
    <section id="traction" className="py-24 px-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-900/8 to-transparent" />

      <div ref={ref} className="relative z-10 max-w-3xl mx-auto text-center">
        <div className={`transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <p className="text-purple-400 text-sm font-semibold uppercase tracking-widest mb-4">Traction</p>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
            Piloting in <span className="gradient-text">Nairobi</span>
          </h2>
          <p className="text-slate-400 text-lg leading-relaxed mb-10">
            Currently in discussions with professional SACCOs for Q1 2026 pilot program. Join our early community and get updates as we launch.
          </p>

          {!submitted ? (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
                className="flex-1 bg-slate-900/60 border border-slate-700/60 text-white placeholder-slate-500 rounded-xl px-5 py-3.5 text-sm focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all"
              />
              <button
                type="submit"
                className="btn-primary bg-purple-600 hover:bg-purple-500 text-white font-bold px-6 py-3.5 rounded-xl text-sm transition-all duration-200 hover:scale-105 whitespace-nowrap"
              >
                Get Pilot Updates
              </button>
            </form>
          ) : (
            <div className="gradient-border rounded-2xl bg-purple-900/20 p-6 max-w-md mx-auto">
              <div className="text-4xl mb-3">🚀</div>
              <p className="text-white font-bold text-lg mb-1">You're on the list!</p>
              <p className="text-slate-400 text-sm">We'll be in touch as the pilot program gets underway.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-slate-800/60 py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-3">
            <img src="/icon.png" alt="MetroOs icon" className="h-8 w-auto opacity-80" />
            <span className="text-white font-bold text-lg">
              Metro<span className="text-purple-400">Os</span>
            </span>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-6 text-sm text-slate-500">
            <a
              href="mailto:metroostech@gmail.com"
              className="flex items-center gap-2 hover:text-purple-400 transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              metroostech@gmail.com
            </a>
            <a
              href="https://linkedin.com/metroos-technologies"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-purple-400 transition-colors"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
              LinkedIn
            </a>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-slate-800/40 text-center">
          <p className="text-slate-600 text-sm">
            &copy; {new Date().getFullYear()} MetroOs Technologies. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-[#080c14]">
      <Nav />
      <Hero />
      <Problem />
      <Solution />
      <WhyItWorks />
      <Traction />
      <Footer />
    </div>
  );
}
