"use client";

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, FileText, History, Settings } from 'lucide-react';

const Sidebar = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const sidebarRef = useRef(null);
  const hoverTimeoutRef = useRef(null);
  const currentPath = usePathname();

  const navItems = [
    { icon: <LayoutDashboard size={18} />, label: "Dashboard", href: "/dashboard" },
    { icon: <FileText size={18} />, label: "Documents", href: "/documents" },
    { icon: <History size={18} />, label: "History", href: "/history" },
    { icon: <Settings size={18} />, label: "Settings", href: "/settings" },
  ];

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (sidebarRef.current) {
        const rect = sidebarRef.current.getBoundingClientRect();
        const distance = Math.abs(e.clientX - rect.right);
        
        // Expand when mouse is within 30px of the sidebar edge
        if (distance < 30 && e.clientX < rect.right + 30) {
          if (!isExpanded) {
            setIsExpanded(true);
          }
          if (hoverTimeoutRef.current) {
            clearTimeout(hoverTimeoutRef.current);
          }
        } else if (!isHovering && isExpanded) {
          // Collapse after a delay when mouse leaves the area
          hoverTimeoutRef.current = setTimeout(() => {
            setIsExpanded(false);
          }, 300);
        }
      }
    };

    document.addEventListener('mousemove', handleMouseMove);
    
    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      if (hoverTimeoutRef.current) {
        clearTimeout(hoverTimeoutRef.current);
      }
    };
  }, [isExpanded, isHovering]);

  const handleMouseEnter = () => {
    setIsHovering(true);
    setIsExpanded(true);
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current);
    }
  };

  const handleMouseLeave = () => {
    setIsHovering(false);
    hoverTimeoutRef.current = setTimeout(() => {
      setIsExpanded(false);
    }, 300);
  };

  return (
    <aside
      ref={sidebarRef}
      className={`border-r border-white/5 flex flex-col bg-[#0A0A0B] transition-all duration-300 ease-in-out ${
        isExpanded ? 'w-64' : 'w-16'
      }`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Logo */}
      <div className={`flex items-center mb-8 px-2 py-4 ${isExpanded ? 'gap-2' : 'justify-center'}`}>
        <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center flex-shrink-0">
          <span className="text-white text-xs font-bold">✨</span>
        </div>
        {isExpanded && (
          <span className="font-bold text-lg tracking-tight whitespace-nowrap">RAG Docs</span>
        )}
      </div>

      {/* Personal Section */}
      <button className={`flex items-center justify-between w-full p-2 mb-6 rounded-lg bg-white/5 border border-white/10 text-sm ${isExpanded ? '' : 'justify-center'}`}>
        <div className={`flex items-center ${isExpanded ? 'gap-2' : ''}`}>
          <div className="w-5 h-5 bg-indigo-500/20 text-indigo-400 rounded flex items-center justify-center text-[10px] font-bold flex-shrink-0">P</div>
          {isExpanded && <span>Personal</span>}
        </div>
        {isExpanded && <Settings size={14} className="text-gray-500" />}
      </button>

      {/* Navigation */}
      <nav className="space-y-1 flex-1">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`flex items-center px-3 py-2 rounded-lg cursor-pointer transition ${
              currentPath === item.href
                ? 'bg-indigo-600 text-white font-semibold'
                : 'text-gray-400 hover:bg-white/5 hover:text-white'
            } ${isExpanded ? 'gap-3' : 'justify-center'}`}
            title={!isExpanded ? item.label : ''}
          >
            <div className="flex-shrink-0">{item.icon}</div>
            {isExpanded && <span className="text-sm whitespace-nowrap">{item.label}</span>}
          </Link>
        ))}
      </nav>

      {/* User Profile */}
      <div className={`pt-4 border-t border-white/5 flex items-center px-2 py-3 mt-auto ${isExpanded ? 'gap-3' : 'justify-center'}`}>
        <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center text-[10px] font-bold flex-shrink-0">JD</div>
        {isExpanded && (
          <div className="flex-1 overflow-hidden">
            <p className="text-sm font-semibold truncate">John Doe</p>
            <p className="text-[10px] text-gray-500 uppercase font-bold tracking-wider">Pro Plan</p>
          </div>
        )}
      </div>
    </aside>
  );
};

export default Sidebar;
