"use client";

import React from 'react';
import Sidebar from './Sidebar';
import ChatNavigation from './VoiceNavigation';

const Layout = ({ children }) => {
  return (
    <div className="flex min-h-screen bg-[#0A0A0B] text-[#E4E4E7] font-sans">
      <Sidebar />
      <main className="flex-1 flex flex-col min-w-0">
        {children}
      </main>
      <ChatNavigation />
    </div>
  );
};

export default Layout;
