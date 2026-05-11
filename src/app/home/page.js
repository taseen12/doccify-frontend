import React from 'react';
import Link from 'next/link';

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-[#0A0A0B] text-white selection:bg-indigo-500/30 font-sans">
      
      {/* Navigation */}
      <nav className="flex items-center justify-between px-8 py-4 border-b border-white/10">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-indigo-500 rounded-md flex items-center justify-center">
            <span className="text-xs font-bold">R</span>
          </div>
          <span className="font-semibold tracking-tight">RAG Document Modifier</span>
        </div>
        <div className="flex items-center gap-6 text-sm font-medium">
          <button className="text-gray-400 hover:text-white transition">Log in</button>
          <Link href="/dashboard" className="bg-indigo-600 hover:bg-indigo-500 px-4 py-2 rounded-lg transition shadow-lg shadow-indigo-500/20">
            Get Started Free
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="max-w-4xl mx-auto text-center pt-24 pb-12 px-4">
        <h1 className="text-5xl md:text-6xl font-bold tracking-tight mb-6 leading-tight">
          Modify documents with <br /> precision AI
        </h1>
        <p className="text-gray-400 text-lg mb-10 max-w-2xl mx-auto leading-relaxed">
          Upload documents and transform them using Retrieval-Augmented Generation. 
          AI retrieves relevant context and rewrites text while preserving factual accuracy.
        </p>
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          <Link href="/dashboard" className="bg-indigo-600 hover:bg-indigo-500 px-8 py-3 rounded-lg font-semibold transition">
            Start Free Trial
          </Link>
          <button className="bg-white/5 hover:bg-white/10 border border-white/10 px-8 py-3 rounded-lg font-semibold transition">
            Watch Demo
          </button>
        </div>
        
        {/* Trust Badges */}
        <div className="flex flex-wrap justify-center gap-8 text-xs text-gray-500">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full border border-green-500/50 flex items-center justify-center text-[10px] text-green-500">✓</div>
            No credit card required
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full border border-green-500/50 flex items-center justify-center text-[10px] text-green-500">✓</div>
            GPT-4 & Claude 3.5
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full border border-green-500/50 flex items-center justify-center text-[10px] text-green-500">✓</div>
            SOC2 Tier II compliant
          </div>
        </div>
      </header>

      {/* Product Screenshot Placeholder */}
      <section className="max-w-6xl mx-auto px-4 mb-32">
        <div className="rounded-xl border border-white/10 bg-[#121214] aspect-video flex flex-col overflow-hidden shadow-2xl shadow-indigo-500/5">
          <div className="h-10 bg-white/5 border-b border-white/10 flex items-center px-4 gap-2">
            <div className="w-2.5 h-2.5 rounded-full bg-red-500/50" />
            <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/50" />
            <div className="w-2.5 h-2.5 rounded-full bg-green-500/50" />
          </div>
          <div className="flex-1 flex items-center justify-center">
            <span className="text-white/20 uppercase tracking-widest text-sm">Product Screenshot</span>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-6xl mx-auto px-4 py-20 text-center">
        <h2 className="text-3xl font-bold mb-4">Intelligent document transformation</h2>
        <p className="text-gray-500 mb-16">Powered by cutting-edge RAG technology</p>
        
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { title: "Context-Aware Editing", desc: "AI understands your entire document and relevant images that preserve meaning and consistency." },
            { title: "Multiple Modification Types", desc: "Rewrite, summarize, simplify, translate, expand, or change tone with a single click." },
            { title: "Smart Extraction", desc: "Instantly extract data and insights while maintaining the structural integrity of your files." }
          ].map((feature, i) => (
            <div key={i} className="bg-[#121214] border border-white/5 p-8 rounded-2xl text-left hover:border-indigo-500/30 transition group">
              <div className="w-10 h-10 bg-indigo-500/10 rounded-lg mb-6 flex items-center justify-center text-indigo-400 group-hover:scale-110 transition">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
              </div>
              <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it Works */}
      <section className="max-w-4xl mx-auto px-4 py-32 text-center">
        <h2 className="text-3xl font-bold mb-4">How it works</h2>
        <p className="text-gray-500 mb-16">Four simple steps to transform your documents</p>
        
        <div className="space-y-8 text-left max-w-md mx-auto">
          <div className="flex gap-6 items-start">
            <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center shrink-0 font-bold text-sm">1</div>
            <div>
              <h4 className="font-bold mb-1">Upload Document</h4>
              <p className="text-gray-400 text-sm">Drag and drop your PDF, DOCX, TXT, or MD file</p>
            </div>
          </div>
          <div className="flex gap-6 items-start">
            <div className="w-8 h-8 rounded-full bg-indigo-600/50 flex items-center justify-center shrink-0 font-bold text-sm text-white/50">2</div>
            <div>
              <h4 className="font-bold mb-1 text-white/70">Select Text</h4>
              <p className="text-gray-500 text-sm">Highlight the section you want to modify</p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-6xl mx-auto px-4 py-20 text-center">
        <h2 className="text-3xl font-bold mb-4">Simple, transparent pricing</h2>
        <p className="text-gray-500 mb-16">Choose the plan that fits your needs</p>
        
        <div className="grid md:grid-cols-3 gap-8">
          <PriceCard title="Free" price="$0" features={["5 documents/month", "50,000 tokens", "GPT-4o access", "Basic support"]} />
          <PriceCard 
            title="Pro" 
            price="$29" 
            popular 
            features={["Unlimited documents", "500,000 tokens", "All AI models", "Priority support", "Team workspace"]} 
          />
          <PriceCard title="Enterprise" price="Custom" features={["Custom limits", "Dedicated instance", "SSO & SAML", "24/7 support", "Custom models"]} />
        </div>
      </section>

      {/* CTA Footer */}
      <section className="bg-gradient-to-t from-indigo-900/20 to-transparent py-32 text-center border-t border-white/5">
        <h2 className="text-3xl font-bold mb-8">Ready to transform your documents?</h2>
        <p className="text-gray-400 mb-10">Start using AI-powered document editing today</p>
        <Link href="/dashboard" className="bg-indigo-600 hover:bg-indigo-500 px-10 py-4 rounded-lg font-bold transition">
          Get Started Free
        </Link>
      </section>

      {/* Footer */}
      <footer className="max-w-6xl mx-auto px-8 py-12 flex justify-between border-t border-white/5 text-gray-500 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 bg-indigo-500 rounded flex items-center justify-center text-[10px] text-white">R</div>
          <span>RAG Document Modifier</span>
        </div>
        <div>© 2024 RAG Document Modifier. All rights reserved.</div>
      </footer>
    </div>
  );
};

const PriceCard = ({ title, price, features, popular = false }) => (
  <div className={`p-8 rounded-2xl border ${popular ? 'border-indigo-500 bg-[#121214] scale-105 shadow-2xl' : 'border-white/5 bg-[#0D0D0E]'} text-left relative`}>
    {popular && <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-indigo-600 text-[10px] px-3 py-1 rounded-full uppercase font-bold tracking-widest">Most Popular</span>}
    <h3 className="text-lg font-semibold mb-2">{title}</h3>
    <div className="flex items-baseline gap-1 mb-8">
      <span className="text-4xl font-bold">{price}</span>
      {price !== "Custom" && <span className="text-gray-500 text-sm">/mo</span>}
    </div>
    <ul className="space-y-4 mb-8">
      {features.map((f, i) => (
        <li key={i} className="flex items-center gap-3 text-sm text-gray-300">
          <div className="w-4 h-4 rounded-full border border-green-500/30 flex items-center justify-center text-[10px] text-green-500">✓</div>
          {f}
        </li>
      ))}
    </ul>
    {title === "Enterprise" ? (
      <button className={`w-full py-3 rounded-lg font-bold transition bg-white/5 border border-white/10 hover:bg-white/10`}>
        Contact Sales
      </button>
    ) : (
      <Link href="/dashboard" className={`block w-full py-3 rounded-lg font-bold text-center transition ${popular ? 'bg-indigo-600 hover:bg-indigo-500' : 'bg-white/5 border border-white/10 hover:bg-white/10'}`}>
        Get Started
      </Link>
    )}
  </div>
);

export default LandingPage;