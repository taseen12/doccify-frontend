import React from 'react';
import Layout from '../../components/Layout';
import {
  Search, Bell, HelpCircle,
  ArrowUpRight, FileText
} from 'lucide-react';

const Dashboard = () => {
  return (
    <Layout>
      {/* Header */}
      <header className="h-16 border-b border-white/5 flex items-center justify-between px-8 bg-[#0A0A0B]">
        <div className="relative w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
          <input
            type="text"
            placeholder="Search documents... (⌘K)"
            className="w-full bg-white/5 border border-white/10 rounded-lg py-1.5 pl-10 pr-4 text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500"
          />
        </div>
        <div className="flex items-center gap-4">
          <button className="text-gray-400 hover:text-white"><Bell size={20} /></button>
          <button className="text-gray-400 hover:text-white"><HelpCircle size={20} /></button>
          <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center text-xs font-bold border-2 border-[#0A0A0B]">JD</div>
          <button className="bg-indigo-600 px-4 py-1.5 rounded-lg text-sm font-semibold hover:bg-indigo-500 transition">Share</button>
        </div>
      </header>

      {/* Dashboard Content */}
      <div className="p-8 space-y-8 overflow-y-auto">
        <h1 className="text-3xl font-bold">Dashboard</h1>

        {/* Stat Cards */}
        <div className="grid grid-cols-4 gap-4">
          <StatCard icon={<FileText className="text-indigo-400" size={18} />} label="Total Documents" value="247" trend="+12%" />
          <StatCard icon={<span className="text-yellow-500 text-lg">✨</span>} label="AI Modifications Today" value="143" trend="+28%" />
          <StatCard icon={<span className="text-purple-400">💾</span>} label="Tokens Used" value="342K" sub="68%" />
          <StatCard icon={<span className="text-green-400">📁</span>} label="Storage Used" value="8.4 GB" sub="42%" />
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-2 gap-6">
          <div className="space-y-6">
            {/* Recent Documents */}
            <SectionWrapper title="Recent Documents">
              <div className="space-y-4">
                <DocumentRow name="Marketing Strategy 2026.docx" time="5 hours ago" status="Processing" />
                <DocumentRow name="Technical Specification.md" time="1 day ago" status="Ready" />
                <DocumentRow name="User Research Findings.pdf" time="2 days ago" status="Ready" />
                <DocumentRow name="API Documentation.txt" time="3 days ago" status="Ready" />
              </div>
            </SectionWrapper>

            {/* Recent AI Modifications */}
            <SectionWrapper title="Recent AI Modifications">
              <div className="space-y-4">
                <ModRow title="Simplify for non-technical audience" doc="Product Requirements Doc.pdf" time="1 hour ago" />
                <ModRow title="Translate to Spanish" doc="Marketing Strategy 2026.docx" time="3 hours ago" />
                <ModRow title="Expand technical details" doc="Technical Specification.md" time="5 hours ago" />
                <ModRow title="Summarize key findings" doc="User Research Findings.pdf" time="1 day ago" />
                <ModRow title="Rewrite in active voice" doc="API Documentation.txt" time="2 days ago" />
              </div>
            </SectionWrapper>
          </div>

          {/* Chart Section */}
          <div className="bg-[#121214] border border-white/5 rounded-2xl p-8">
            <div className="flex justify-between items-start mb-12">
              <div>
                <h3 className="text-lg font-bold">AI Modifications</h3>
                <p className="text-xs text-gray-500">Last 7 days</p>
              </div>
              <div className="flex items-center gap-1 text-emerald-500 text-xs font-bold">
                <ArrowUpRight size={14} /> +18% from last week
              </div>
            </div>

            <div className="relative h-64 w-full group">
              <svg className="w-full h-full" viewBox="0 0 1000 200" preserveAspectRatio="none">
                <path
                  d="M 0 150 Q 150 120 250 140 T 500 100 T 750 140 T 1000 80"
                  fill="none"
                  stroke="#6366F1"
                  strokeWidth="3"
                />
                <circle cx="250" cy="140" r="4" fill="#6366F1" />
                <circle cx="500" cy="100" r="4" fill="#6366F1" />
                <circle cx="750" cy="140" r="4" fill="#6366F1" />
              </svg>
              <div className="flex justify-between mt-4 text-[10px] text-gray-500 font-bold uppercase tracking-widest">
                <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
              </div>
            </div>

            <div className="mt-12 pt-8 border-t border-white/5">
              <div className="flex justify-between items-center text-sm mb-3">
                <span className="text-gray-400">Token usage this month</span>
                <span className="font-bold text-gray-200">342,400 / 500,000</span>
              </div>
              <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                <div className="h-full bg-indigo-600 rounded-full" style={{ width: '68%' }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

// --- Subcomponents ---

const StatCard = ({ icon, label, value, trend, sub }) => (
  <div className="bg-[#121214] border border-white/5 p-6 rounded-2xl relative">
    <div className="flex justify-between items-start mb-4">
      <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-sm">{icon}</div>
      {trend && <span className="text-[10px] text-emerald-500 font-bold flex items-center gap-0.5"><ArrowUpRight size={10} /> {trend}</span>}
      {sub && <span className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">{sub}</span>}
    </div>
    <p className="text-3xl font-bold mb-1">{value}</p>
    <p className="text-[10px] text-gray-500 uppercase font-bold tracking-widest">{label}</p>
  </div>
);

const SectionWrapper = ({ title, children }) => (
  <div className="bg-[#121214] border border-white/5 rounded-2xl p-6">
    <div className="flex justify-between items-center mb-6">
      <h3 className="font-bold">{title}</h3>
      <button className="text-indigo-500 text-xs font-semibold hover:underline">View all</button>
    </div>
    {children}
  </div>
);

const DocumentRow = ({ name, time, status }) => (
  <div className="flex items-center justify-between group cursor-pointer">
    <div className="flex items-center gap-3">
      <div className="w-10 h-10 bg-indigo-500/10 rounded-lg flex items-center justify-center text-indigo-400">
        <FileText size={18} />
      </div>
      <div>
        <p className="text-sm font-semibold">{name}</p>
        <p className="text-xs text-gray-500">{time}</p>
      </div>
    </div>
    <div className="flex items-center gap-4">
      <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-widest ${status === 'Ready' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-orange-500/10 text-orange-500'}`}>
        {status}
      </span>
    </div>
  </div>
);

const ModRow = ({ title, doc, time }) => (
  <div className="flex items-center gap-3">
    <div className="w-10 h-10 bg-yellow-500/10 rounded-lg flex items-center justify-center text-yellow-500">
      <span className="text-xs italic font-serif">✨</span>
    </div>
    <div>
      <p className="text-sm font-semibold">{title}</p>
      <p className="text-[10px] text-gray-500 uppercase tracking-widest">{doc} • {time}</p>
    </div>
  </div>
);

export default Dashboard;