"use client"
import React, { useState } from 'react';
import Layout from '../../../components/Layout';
import { 
  FileText, Search, ZoomIn, ZoomOut, Maximize2, 
  ChevronRight, RotateCcw, Download, Share2, 
  Sparkles, ArrowLeft 
} from 'lucide-react';
import Link from 'next/link';

const DocumentView = () => {
  const [selectedText, setSelectedText] = useState("The system shall provide comprehensive user authentication and authorization mechanisms, including support for multi-factor authentication, role-based access.");
  const [instruction, setInstruction] = useState("");
  const [selectedModification, setSelectedModification] = useState("Rewrite");

  // Sample document outline
  const outlineItems = [
    { id: '1', title: 'Introduction', active: true },
    { id: '1.1', title: 'Problem Statement', active: false },
    { id: '1.2', title: 'Target Audience', active: false },
    { id: '2', title: 'System Requirements', active: false },
    { id: '2.1', title: 'Functional Requirements', active: false },
    { id: '2.2', title: 'Non-Functional Requirements', active: false },
    { id: '3', title: 'Technical Architecture', active: false },
    { id: '3.1', title: 'System Design', active: false },
    { id: '3.2', title: 'Database Schema', active: false },
    { id: '4', title: 'Implementation Plan', active: false },
    { id: '5', title: 'Testing Strategy', active: false },
    { id: '6', title: 'Deployment', active: false },
  ];

  const modificationTypes = [
    'Rewrite', 'Summarize', 'Simplify', 'Translate', 'Expand', 'Change Tone'
  ];

  return (
    <Layout>
      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <header className="h-16 border-b border-white/5 flex items-center justify-between px-8 bg-[#0A0A0B]">
          <div className="flex items-center gap-4">
            <Link href="/documents" className="text-gray-400 hover:text-white transition">
              <ArrowLeft size={20} />
            </Link>
            <div className="flex items-center gap-2 text-sm text-gray-400">
              <Link href="/documents" className="hover:text-white transition">Library</Link>
              <ChevronRight size={16} />
              <span className="text-white">Product Requirements Doc.pdf</span>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 bg-white/5 rounded-lg px-3 py-1.5">
              <button className="text-gray-400 hover:text-white transition">
                <ZoomOut size={16} />
              </button>
              <span className="text-sm text-gray-300 min-w-[3rem] text-center">100%</span>
              <button className="text-gray-400 hover:text-white transition">
                <ZoomIn size={16} />
              </button>
              <button className="text-gray-400 hover:text-white transition">
                <Maximize2 size={16} />
              </button>
            </div>
            
            <div className="flex items-center gap-2">
              <button className="text-gray-400 hover:text-white transition">
                <RotateCcw size={20} />
              </button>
              <button className="text-gray-400 hover:text-white transition">
                <Download size={20} />
              </button>
              <button className="text-gray-400 hover:text-white transition">
                <Share2 size={20} />
              </button>
            </div>
          </div>
        </header>

        {/* Three Column Layout */}
        <div className="flex-1 flex overflow-hidden">
          {/* Left Sidebar - Document Outline */}
          <aside className="w-80 border-r border-white/5 bg-[#0A0A0B] overflow-y-auto">
            <div className="p-6">
              <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">Document Outline</h3>
              <nav className="space-y-1">
                {outlineItems.map((item) => (
                  <button
                    key={item.id}
                    className={`w-full text-left px-3 py-2 rounded-lg transition text-sm ${
                      item.active 
                        ? 'bg-indigo-600 text-white font-medium' 
                        : 'text-gray-400 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    <span className="mr-2 text-gray-500">{item.id}</span>
                    {item.title}
                  </button>
                ))}
              </nav>
            </div>
          </aside>

          {/* Middle Content Area - Document Content */}
          <main className="flex-1 overflow-y-auto bg-[#0F0F11]">
            <div className="max-w-4xl mx-auto p-8">
              <h1 className="text-3xl font-bold mb-8 text-white">Product Requirements Document</h1>
              
              <div className="space-y-6 text-gray-300">
                <section>
                  <h2 className="text-xl font-semibold mb-4 text-white">1. Introduction</h2>
                  
                  <div className="space-y-4">
                    <div>
                      <h3 className="text-lg font-medium mb-3 text-gray-200">1.1 Problem Statement</h3>
                      <p className="leading-relaxed">
                        The system shall provide comprehensive user authentication and authorization mechanisms, including support for multi-factor authentication, role-based access control, and session management. This ensures that only authorized users can access specific resources and perform actions within their permission scope.
                      </p>
                    </div>
                    
                    <div>
                      <h3 className="text-lg font-medium mb-3 text-gray-200">1.2 Target Audience</h3>
                      <p className="leading-relaxed">
                        This document is intended for software developers, system architects, project managers, and stakeholders involved in the design and implementation of the user authentication system. Understanding these requirements is crucial for ensuring the system meets security standards and user expectations.
                      </p>
                    </div>
                  </div>
                </section>

                <section>
                  <h2 className="text-xl font-semibold mb-4 text-white">2. System Requirements</h2>
                  
                  <div className="space-y-4">
                    <div>
                      <h3 className="text-lg font-medium mb-3 text-gray-200">2.1 Functional Requirements</h3>
                      <ul className="list-disc list-inside space-y-2 text-gray-300">
                        <li>Users shall be able to register for an account using email and password</li>
                        <li>System shall support password recovery via email verification</li>
                        <li>Multi-factor authentication shall be available for enhanced security</li>
                        <li>Administrators shall be able to manage user roles and permissions</li>
                        <li>System shall log all authentication attempts for audit purposes</li>
                      </ul>
                    </div>
                  </div>
                </section>
              </div>
            </div>
          </main>

          {/* Right Sidebar - AI Assistant */}
          <aside className="w-96 border-l border-white/5 bg-[#0A0A0B] overflow-y-auto">
            <div className="p-6 space-y-6">
              {/* AI Assistant Header */}
              <div className="flex items-center gap-2 mb-6">
                <Sparkles className="text-indigo-400" size={20} />
                <h3 className="text-lg font-semibold">AI Assistant</h3>
              </div>

              {/* Selected Text */}
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Selected Text</label>
                <div className="bg-white/5 border border-white/10 rounded-lg p-3 text-sm text-gray-300">
                  {selectedText}
                </div>
              </div>

              {/* Instruction Input */}
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Instruction</label>
                <textarea
                  value={instruction}
                  onChange={(e) => setInstruction(e.target.value)}
                  placeholder="e.g. Rewrite this in simpler language for a non-technical audience."
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 resize-none"
                  rows={3}
                />
              </div>

              {/* Modification Type */}
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Modification Type</label>
                <div className="grid grid-cols-2 gap-2">
                  {modificationTypes.map((type) => (
                    <button
                      key={type}
                      onClick={() => setSelectedModification(type)}
                      className={`px-3 py-2 rounded-lg text-sm font-medium transition ${
                        selectedModification === type
                          ? 'bg-indigo-600 text-white'
                          : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              {/* Modify Button */}
              <button className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-medium py-3 rounded-lg transition flex items-center justify-center gap-2">
                <Sparkles size={18} />
                Modify
              </button>
            </div>
          </aside>
        </div>
      </main>
    </Layout>
  );
};

export default DocumentView;
