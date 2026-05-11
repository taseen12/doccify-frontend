import React from 'react';
import Layout from '../../components/Layout';
import { History, Clock, FileText, Search, Filter, RotateCcw, Download, Share2 } from 'lucide-react';

const HistoryPage = () => {
  return (
    <Layout>
      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <header className="h-16 border-b border-white/5 flex items-center justify-between px-8 bg-[#0A0A0B]">
          <div className="relative w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
            <input
              type="text"
              placeholder="Search history... (⌘K)"
              className="w-full bg-white/5 border border-white/10 rounded-lg py-1.5 pl-10 pr-4 text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500"
            />
          </div>
          <div className="flex items-center gap-4">
            <button className="text-gray-400 hover:text-white"><Filter size={20} /></button>
          </div>
        </header>

        {/* History Content */}
        <div className="p-8 space-y-6 overflow-y-auto">
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-bold">History</h1>
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <span>143 modifications</span>
              <span>•</span>
              <span>Last 30 days</span>
            </div>
          </div>

          {/* History Timeline */}
          <div className="space-y-6">
            {[
              {
                date: "Today",
                items: [
                  { action: "Simplified", document: "Product Requirements Doc.pdf", time: "1 hour ago", type: "simplify" },
                  { action: "Translated to Spanish", document: "Marketing Strategy 2026.docx", time: "3 hours ago", type: "translate" },
                  { action: "Expanded", document: "Technical Specification.md", time: "5 hours ago", type: "expand" },
                ]
              },
              {
                date: "Yesterday",
                items: [
                  { action: "Summarized", document: "User Research Findings.pdf", time: "1 day ago", type: "summarize" },
                  { action: "Rewrote in active voice", document: "API Documentation.txt", time: "2 days ago", type: "rewrite" },
                  { action: "Changed tone to formal", document: "Financial Report Q4.xlsx", time: "2 days ago", type: "tone" },
                ]
              },
              {
                date: "This Week",
                items: [
                  { action: "Extracted key insights", document: "Customer Feedback.pdf", time: "3 days ago", type: "extract" },
                  { action: "Created bullet points", document: "Meeting Notes.docx", time: "4 days ago", type: "bullets" },
                  { action: "Fixed grammar", document: "Email Template.txt", time: "5 days ago", type: "grammar" },
                ]
              }
            ].map((group, i) => (
              <div key={i} className="bg-[#121214] border border-white/5 rounded-xl p-6">
                <h3 className="font-semibold text-sm text-gray-400 mb-4">{group.date}</h3>
                <div className="space-y-3">
                  {group.items.map((item, j) => (
                    <HistoryItem key={j} {...item} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </Layout>
  );
};

const HistoryItem = ({ action, document, time, type }) => {
  const getTypeColor = (type) => {
    const colors = {
      simplify: 'bg-blue-500/10 text-blue-500',
      translate: 'bg-green-500/10 text-green-500',
      expand: 'bg-purple-500/10 text-purple-500',
      summarize: 'bg-yellow-500/10 text-yellow-500',
      rewrite: 'bg-pink-500/10 text-pink-500',
      tone: 'bg-indigo-500/10 text-indigo-500',
      extract: 'bg-orange-500/10 text-orange-500',
      bullets: 'bg-cyan-500/10 text-cyan-500',
      grammar: 'bg-emerald-500/10 text-emerald-500'
    };
    return colors[type] || 'bg-gray-500/10 text-gray-500';
  };

  return (
    <div className="flex items-center justify-between p-3 rounded-lg bg-white/5 hover:bg-white/10 transition group">
      <div className="flex items-center gap-3">
        <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold ${getTypeColor(type)}`}>
          <span className="italic font-serif">✨</span>
        </div>
        <div>
          <p className="text-sm font-semibold">{action}</p>
          <p className="text-xs text-gray-500">{document}</p>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <span className="text-xs text-gray-500">{time}</span>
        <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition">
          <button className="p-1 hover:bg-white/10 rounded">
            <RotateCcw size={14} className="text-gray-400" />
          </button>
          <button className="p-1 hover:bg-white/10 rounded">
            <Download size={14} className="text-gray-400" />
          </button>
          <button className="p-1 hover:bg-white/10 rounded">
            <Share2 size={14} className="text-gray-400" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default HistoryPage;
