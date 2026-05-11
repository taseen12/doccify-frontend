import React from 'react';
import Layout from '../../components/Layout';
import { Settings, User, Bell, Shield, CreditCard, HelpCircle, LogOut, Moon, Sun, Globe } from 'lucide-react';

const SettingsPage = () => {
  return (
    <Layout>
      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <header className="h-16 border-b border-white/5 flex items-center justify-between px-8 bg-[#0A0A0B]">
          <h1 className="text-2xl font-bold">Settings</h1>
        </header>

        {/* Settings Content */}
        <div className="p-8 space-y-8 overflow-y-auto">
          {/* Profile Section */}
          <div className="bg-[#121214] border border-white/5 rounded-xl p-6">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 rounded-full bg-indigo-600 flex items-center justify-center text-xl font-bold">JD</div>
              <div>
                <h2 className="text-xl font-bold">John Doe</h2>
                <p className="text-sm text-gray-500">john.doe@example.com</p>
              </div>
              <button className="ml-auto bg-indigo-600 hover:bg-indigo-500 px-4 py-2 rounded-lg text-sm font-semibold transition">
                Edit Profile
              </button>
            </div>
          </div>

          {/* Settings Groups */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Appearance */}
            <div className="bg-[#121214] border border-white/5 rounded-xl p-6">
              <h3 className="font-semibold mb-4 flex items-center gap-2">
                <Moon size={18} /> Appearance
              </h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium">Dark Mode</p>
                    <p className="text-xs text-gray-500">Use dark theme across the application</p>
                  </div>
                  <button className="w-12 h-6 bg-indigo-600 rounded-full relative transition">
                    <div className="w-5 h-5 bg-white rounded-full absolute right-0.5 top-0.5"></div>
                  </button>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium">Language</p>
                    <p className="text-xs text-gray-500">Select your preferred language</p>
                  </div>
                  <select className="bg-white/5 border border-white/10 rounded-lg px-3 py-1.5 text-sm">
                    <option>English</option>
                    <option>Spanish</option>
                    <option>French</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Notifications */}
            <div className="bg-[#121214] border border-white/5 rounded-xl p-6">
              <h3 className="font-semibold mb-4 flex items-center gap-2">
                <Bell size={18} /> Notifications
              </h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium">Email Notifications</p>
                    <p className="text-xs text-gray-500">Receive updates via email</p>
                  </div>
                  <button className="w-12 h-6 bg-indigo-600 rounded-full relative transition">
                    <div className="w-5 h-5 bg-white rounded-full absolute right-0.5 top-0.5"></div>
                  </button>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium">Desktop Notifications</p>
                    <p className="text-xs text-gray-500">Show desktop alerts</p>
                  </div>
                  <button className="w-12 h-6 bg-gray-600 rounded-full relative transition">
                    <div className="w-5 h-5 bg-white rounded-full absolute left-0.5 top-0.5"></div>
                  </button>
                </div>
              </div>
            </div>

            {/* Security */}
            <div className="bg-[#121214] border border-white/5 rounded-xl p-6">
              <h3 className="font-semibold mb-4 flex items-center gap-2">
                <Shield size={18} /> Security
              </h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium">Two-Factor Authentication</p>
                    <p className="text-xs text-gray-500">Add an extra layer of security</p>
                  </div>
                  <button className="bg-indigo-600 hover:bg-indigo-500 px-3 py-1.5 rounded-lg text-xs font-semibold transition">
                    Enable
                  </button>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium">Change Password</p>
                    <p className="text-xs text-gray-500">Update your password</p>
                  </div>
                  <button className="bg-white/5 hover:bg-white/10 border border-white/10 px-3 py-1.5 rounded-lg text-xs font-semibold transition">
                    Change
                  </button>
                </div>
              </div>
            </div>

            {/* Billing */}
            <div className="bg-[#121214] border border-white/5 rounded-xl p-6">
              <h3 className="font-semibold mb-4 flex items-center gap-2">
                <CreditCard size={18} /> Billing
              </h3>
              <div className="space-y-4">
                <div>
                  <p className="text-sm font-medium">Current Plan</p>
                  <p className="text-xs text-gray-500 mb-3">Pro Plan - $29/month</p>
                  <button className="bg-indigo-600 hover:bg-indigo-500 px-3 py-1.5 rounded-lg text-xs font-semibold transition">
                    Upgrade Plan
                  </button>
                </div>
                <div>
                  <p className="text-sm font-medium">Payment Method</p>
                  <p className="text-xs text-gray-500">•••• 4242</p>
                </div>
              </div>
            </div>
          </div>

          {/* Danger Zone */}
          <div className="bg-red-500/5 border border-red-500/20 rounded-xl p-6">
            <h3 className="font-semibold mb-4 text-red-500">Danger Zone</h3>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium">Delete Account</p>
                <p className="text-xs text-gray-500">Permanently delete your account and all data</p>
              </div>
              <button className="bg-red-600 hover:bg-red-500 px-3 py-1.5 rounded-lg text-xs font-semibold transition">
                Delete Account
              </button>
            </div>
          </div>
        </div>
      </main>
    </Layout>
  );
};

export default SettingsPage;
