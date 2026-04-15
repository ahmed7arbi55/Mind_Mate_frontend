import React from 'react';
import { useNavigate } from 'react-router-dom';
import { PlayCircle, Heart, CalendarX, AlertTriangle, Brain, LineChart, Shield } from 'lucide-react';

export default function Home() {
  return (
    <div className="bg-surface text-on-surface font-sans antialiased min-h-screen">
      <Navbar />
      <main className="pt-24 overflow-hidden">
        <HeroSection />
        <CrisisSection />
        <SolutionSection />
        <ROISection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}

function Navbar() {
  const navigate = useNavigate();
  return (
    <nav className="fixed top-0 w-full z-50 glass-nav">
      <div className="flex justify-between items-center px-8 py-4 max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <img alt="Mind Mate Logo" className="h-14 w-auto mix-blend-multiply" src="/Logo_2.png" />
          <span className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Mind Mate</span>
        </div>
        <div className="hidden md:flex gap-8 items-center">
          <a className="text-on-surface-variant hover:text-primary transition-colors text-sm font-medium tracking-tight" href="#crisis">The Crisis</a>
          <a className="text-on-surface-variant hover:text-primary transition-colors text-sm font-medium tracking-tight" href="#solution">The Solution</a>
          <a className="text-on-surface-variant hover:text-primary transition-colors text-sm font-medium tracking-tight" href="#roi">Business Value</a>
        </div>
        <div className="flex items-center gap-4">
          <button onClick={() => navigate('/login')} className="px-6 py-2 rounded-full font-semibold text-primary hover:opacity-80 transition-all duration-300 active:scale-95">Login</button>
          <button onClick={() => navigate('/register')} className="px-6 py-2 bg-gradient-to-r from-primary to-primary-container text-on-primary rounded-full font-semibold hover:opacity-90 transition-all duration-300 ambient-shadow">Get Started</button>
        </div>
      </div>
    </nav>
  );
}

function HeroSection() {
  return (
    <section className="relative min-h-[80vh] flex flex-col items-center justify-center px-8 max-w-5xl mx-auto mb-20 text-center pt-32">
      <div className="flex flex-col items-center mb-8">
        <img alt="Mind Mate Logo" className="h-28 md:h-36 w-auto mix-blend-multiply" src="/Logo_2.png" />
      </div>
      <h1 className="text-5xl md:text-[4.5rem] font-extrabold font-headline leading-[1.1] tracking-tight text-primary mb-8">
        Bridge the Gap Between <br />
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Human Well-being</span> & <br />
        Productivity
      </h1>
      <p className="text-lg md:text-xl text-on-surface-variant leading-relaxed max-w-3xl mx-auto">
        Currently, 15% of working-age adults live with a mental disorder, costing the global economy $1 trillion every year. Ignoring workplace mental health is no longer an option. Mind Mate is here to change that.
      </p>
    </section>
  );
}

function CrisisSection() {
  return (
    <section className="py-32 bg-surface-container-low" id="crisis">
      <div className="max-w-7xl mx-auto px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="order-2 lg:order-1 relative">
            <div className="rounded-[2.5rem] overflow-hidden ambient-shadow transform -rotate-3">
              <img alt="Professional feeling stressed" className="w-full h-[500px] object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCrNElvdZCuMcqowtwWhBiH3k0Vt47-T3Vf_BDZGI4UVkRUI3vAF-sSK46cFV1arjfMdU-9XWY5TrF5raTa53HwrqYKMRcSuu3KXrTEcJBHlkZit8xo8I8iXVIQtrTzrxTzUJ_W5tSCMqOB0adcBl4u9-PFqOV1DKhYSvpDMUoVyjpewvD4waNDaeqZc6IPAThM_-_7PddhhVd_Hy9ArxdqDRQSMDNAHNXiV13W8RtQc5XrSLe_KhaVBe8EYsMng9T8fGmqULGp1Wc" />
            </div>
            <div className="absolute -bottom-8 -right-8 bg-primary p-8 rounded-3xl text-on-primary ambient-shadow max-w-[280px]">
              <p className="text-4xl font-bold mb-2">$1 Trillion</p>
              <p className="text-sm opacity-80 leading-relaxed">Global cost of lost productivity due to depression and anxiety annually.</p>
            </div>
          </div>
          <div className="order-1 lg:order-2 space-y-8">
            <h2 className="text-sm font-bold tracking-[0.2em] text-secondary uppercase">The Hidden Epidemic</h2>
            <h3 className="text-5xl font-extrabold font-headline text-primary tracking-tight">The Global Crisis</h3>
            <p className="text-lg text-on-surface-variant leading-relaxed">
              Workplace stress and burnout aren't just HR issues—they are massive economic inhibitors. Traditional support systems are reactive, leaving employees to suffer in silence until it's too late.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="p-6 rounded-[1.5rem] bg-surface-container-highest">
                <CalendarX className="w-8 h-8 text-primary mb-4" />
                <p className="text-3xl font-bold text-primary mb-1">12 Billion</p>
                <p className="text-sm text-on-surface-variant">Working days lost every year to mental health conditions.</p>
              </div>
              <div className="p-6 rounded-[1.5rem] bg-surface-container-highest">
                <AlertTriangle className="w-8 h-8 text-primary mb-4" />
                <p className="text-3xl font-bold text-primary mb-1">76%</p>
                <p className="text-sm text-on-surface-variant">Of employees report at least one symptom of a mental health condition.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SolutionSection() {
  return (
    <section className="py-32 px-8" id="solution">
      <div className="max-w-7xl mx-auto text-center mb-20">
        <h2 className="text-sm font-bold tracking-[0.2em] text-secondary uppercase mb-4">A New Paradigm</h2>
        <h3 className="text-5xl font-extrabold font-headline text-primary tracking-tight">The Solution: Mind Mate</h3>
      </div>
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2 bg-primary-container text-on-primary-container p-12 rounded-[3rem] relative overflow-hidden flex flex-col justify-between h-[450px]">
          <div className="relative z-10">
            <h4 className="text-3xl font-bold mb-4 text-white">AI-Powered Emotional Intelligence</h4>
            <p className="text-on-primary-container text-lg max-w-md">Our companion doesn't just track data—it understands nuances. It provides empathetic, context-aware support when it matters most.</p>
          </div>
          <div className="zen-pulse w-32 h-32 bg-tertiary-fixed-dim rounded-full absolute bottom-10 right-10 flex items-center justify-center">
            <Brain className="w-12 h-12 text-primary" />
          </div>
        </div>
        <div className="bg-surface-container-high p-12 rounded-[3rem] flex flex-col justify-center text-center">
          <LineChart className="w-16 h-16 text-primary mx-auto mb-6" />
          <h4 className="text-2xl font-bold mb-4 text-primary">Mood Tracking</h4>
          <p className="text-on-surface-variant">Non-invasive check-ins that build a longitudinal picture of employee well-being.</p>
        </div>
        <div className="bg-surface-container-high p-12 rounded-[3rem] flex flex-col justify-center text-center">
          <Shield className="w-16 h-16 text-secondary mx-auto mb-6" />
          <h4 className="text-2xl font-bold mb-4 text-primary">Privacy First</h4>
          <p className="text-on-surface-variant">Aggregated, anonymous insights for leaders; complete confidentiality for individuals.</p>
        </div>
        <div className="md:col-span-2 bg-secondary p-12 rounded-[3rem] text-white flex flex-col md:flex-row items-center gap-8">
          <div className="flex-1">
            <h4 className="text-3xl font-bold mb-4">Unified Experience</h4>
            <p className="text-white/80 text-lg">Through our accessible web platform, Mind Mate is always there to guide the day.</p>
          </div>
          <div className="flex-1 w-full h-48 rounded-2xl overflow-hidden ambient-shadow">
            <img alt="Web Platform Analytics Dashboard" className="w-full h-full object-cover" src="/charts.png" />
          </div>
        </div>
      </div>
    </section>
  );
}

function ROISection() {
  return (
    <section className="py-32 bg-primary text-on-primary rounded-[4rem] mx-4 md:mx-8" id="roi">
      <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <div className="space-y-8">
          <h2 className="text-sm font-bold tracking-[0.2em] text-tertiary-fixed-dim uppercase">The Bottom Line</h2>
          <h3 className="text-5xl font-extrabold font-headline tracking-tight">The Business Value (ROI)</h3>
          <p className="text-xl text-primary-fixed leading-relaxed">
            Investing in well-being isn't just ethical—it's highly profitable. Mind Mate provides a direct correlation between improved mental health scores and output performance.
          </p>
          <div className="space-y-6 pt-4">
            <div className="flex items-center gap-6">
              <div className="text-5xl font-black text-secondary-fixed">4.70x</div>
              <div className="text-lg text-white/80">Average return for every £1 spent on mental health support.</div>
            </div>
            <div className="h-[1px] bg-white/10 w-full"></div>
            <div className="flex items-center gap-6">
              <div className="text-5xl font-black text-secondary-fixed">12%</div>
              <div className="text-lg text-white/80">Increase in individual performance when mental health is prioritized.</div>
            </div>
          </div>
        </div>
        <div className="bg-white/5 backdrop-blur-md p-10 rounded-[3rem] border border-white/10">
          <img alt="Digital Health Pie Chart Interface" className="w-full h-auto rounded-[1.5rem] ambient-shadow object-cover" src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" />
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  const navigate = useNavigate();
  return (
    <section className="py-40 text-center px-8 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full -z-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px]"></div>
      </div>
      <h2 className="text-5xl md:text-6xl font-extrabold font-headline text-primary mb-8 tracking-tight">Ready to Transform Your Workplace?</h2>
      <p className="text-xl text-on-surface-variant max-w-2xl mx-auto mb-12">
        Join the leading companies using Mind Mate to create a sustainable, high-performance culture rooted in emotional intelligence.
      </p>
      <button onClick={() => navigate('/register')} className="px-12 py-6 bg-gradient-to-r from-primary to-primary-container text-on-primary rounded-full text-xl font-bold ambient-shadow hover:scale-105 transition-transform duration-300">
        Empower Your Workforce
      </button>
    </section>
  );
}

function Footer() {
  return (
    <footer className="w-full rounded-t-[2rem] mt-16 bg-surface-container font-sans text-sm leading-relaxed">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 px-12 py-16 max-w-7xl mx-auto">
        <div className="space-y-6">
          <div className="flex items-center gap-2">
            <img alt="Mind Mate Logo" className="h-10 w-auto mix-blend-multiply" src="/Logo_2.png" />
            <span className="text-lg font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Mind Mate</span>
          </div>
          <p className="text-on-surface-variant max-w-xs">
            Pioneering the intersection of artificial intelligence and human emotional wellness in the professional world.
          </p>
        </div>
        <div className="space-y-4">
          <h4 className="font-bold text-primary uppercase tracking-widest text-xs">Platform</h4>
          <ul className="space-y-3">
            <li><a className="text-on-surface-variant hover:text-secondary transition-colors duration-200 inline-block hover:-translate-y-0.5 transition-transform" href="#">Solutions</a></li>
            <li><a className="text-on-surface-variant hover:text-secondary transition-colors duration-200 inline-block hover:-translate-y-0.5 transition-transform" href="#">For Enterprise</a></li>
            <li><a className="text-on-surface-variant hover:text-secondary transition-colors duration-200 inline-block hover:-translate-y-0.5 transition-transform" href="#">Science</a></li>
            <li><a className="text-on-surface-variant hover:text-secondary transition-colors duration-200 inline-block hover:-translate-y-0.5 transition-transform" href="#">Pricing</a></li>
          </ul>
        </div>
        <div className="space-y-4">
          <h4 className="font-bold text-primary uppercase tracking-widest text-xs">Resources</h4>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <a className="text-on-surface-variant hover:text-secondary transition-colors duration-200" href="#">LinkedIn</a>
            <a className="text-on-surface-variant hover:text-secondary transition-colors duration-200" href="#">Twitter</a>
            <a className="text-on-surface-variant hover:text-secondary transition-colors duration-200" href="#">Contact Us</a>
            <a className="text-on-surface-variant hover:text-secondary transition-colors duration-200" href="#">Privacy Policy</a>
            <a className="text-on-surface-variant hover:text-secondary transition-colors duration-200" href="#">Terms of Service</a>
          </div>
          <div className="pt-8">
            <p className="text-xs text-on-surface-variant opacity-60">© 2026 Mind Mate. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
