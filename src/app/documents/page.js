import React from 'react';
import Layout from '../../components/Layout';
import Link from 'next/link';
import { FileText, Plus, Search, Filter, MoreVertical, Download, Share2, Trash2 } from 'lucide-react';

const Documents = () => {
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
              placeholder="Search documents... (⌘K)"
              className="w-full bg-white/5 border border-white/10 rounded-lg py-1.5 pl-10 pr-4 text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500"
            />
          </div>
          <div className="flex items-center gap-4">
            <button className="text-gray-400 hover:text-white"><Filter size={20} /></button>
            <button className="bg-indigo-600 px-4 py-1.5 rounded-lg text-sm font-semibold hover:bg-indigo-500 transition flex items-center gap-2">
              <Plus size={16} /> New Document
            </button>
          </div>
        </header>

        {/* Documents Content */}
        <div className="p-8 space-y-6 overflow-y-auto">
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-bold">Documents</h1>
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <span>247 documents</span>
              <span>•</span>
              <span>8.4 GB used</span>
            </div>
          </div>

          {/* Document Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { name: "Product Requirements Doc.pdf", type: "PDF", size: "2.4 MB", modified: "2 hours ago", status: "Ready" },
              { name: "Marketing Strategy 2026.docx", type: "DOCX", size: "1.8 MB", modified: "5 hours ago", status: "Processing" },
              { name: "Technical Specification.md", type: "MD", size: "156 KB", modified: "1 day ago", status: "Ready" },
              { name: "User Research Findings.pdf", type: "PDF", size: "3.2 MB", modified: "2 days ago", status: "Ready" },
              { name: "API Documentation.txt", type: "TXT", size: "89 KB", modified: "3 days ago", status: "Ready" },
              { name: "Financial Report Q4.xlsx", type: "XLSX", size: "4.1 MB", modified: "1 week ago", status: "Ready" },
            ].map((doc, i) => (
              <DocumentCard key={i} index={i} {...doc} />
            ))}
          </div>
        </div>
      </main>
    </Layout>
  );
};

const DocumentCard = ({ name, type, size, modified, status, index }) => (
  <div className="bg-[#121214] border border-white/5 rounded-xl p-4 hover:border-indigo-500/30 transition cursor-pointer group">
    <div className="flex items-start justify-between mb-3">
      <div className="w-12 h-12 bg-indigo-500/10 rounded-lg flex items-center justify-center">
        <FileText className="text-indigo-400" size={20} />
      </div>
      <button className="opacity-0 group-hover:opacity-100 transition">
        <MoreVertical size={16} className="text-gray-500" />
      </button>
    </div>
    <h3 className="font-semibold text-sm mb-1 truncate">{name}</h3>
    <div className="flex items-center gap-2 text-xs text-gray-500 mb-2">
      <span>{type}</span>
      <span>•</span>
      <span>{size}</span>
    </div>
    <div className="flex items-center justify-between">
      <span className="text-xs text-gray-500">{modified}</span>
      <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-widest ${
        status === 'Ready' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-orange-500/10 text-orange-500'
      }`}>
        {status}
      </span>
    </div>
    <div className="flex gap-2 mt-3 opacity-0 group-hover:opacity-100 transition">
      <Link href={`/documents/${index + 1}`} className="flex-1 bg-white/5 hover:bg-white/10 py-1 rounded text-xs text-center">
        Open
      </Link>
      <button className="flex-1 bg-white/5 hover:bg-white/10 py-1 rounded text-xs flex items-center justify-center gap-1">
        <Download size={10} /> Export
      </button>
      <button className="flex-1 bg-white/5 hover:bg-white/10 py-1 rounded text-xs flex items-center justify-center gap-1">
        <Share2 size={10} /> Share
      </button>
    </div>
  </div>
);

export default Documents;
