/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useStore } from '../../store';
import { motion } from 'motion/react';
import { 
  Building2, 
  Palette, 
  Moon, 
  Sun, 
  BellRing, 
  ShieldCheck, 
  CreditCard, 
  Check, 
  Save,
  HelpCircle,
  KeyRound
} from 'lucide-react';

export default function SettingsView() {
  const { darkMode, toggleDarkMode } = useStore();

  // Local settings State
  const [agencyName, setAgencyName] = useState('MarketFlow Advanced Labs');
  const [agencyWebsite, setAgencyWebsite] = useState('https://agency.marketflow.io');
  const [agencySize, setAgencySize] = useState('25-50');
  const [emailBriefs, setEmailBriefs] = useState(true);
  const [pipelineAlerts, setPipelineAlerts] = useState(true);
  const [securityMfa, setSecurityMfa] = useState(false);
  const [apiSandbox, setApiSandbox] = useState(true);
  
  const [selectedPlan, setSelectedPlan] = useState<'growth' | 'enterprise'>('growth');

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    alert('System settings configurations committed securely to cloud index.');
  };

  return (
    <div className="space-y-6">
      
      {/* Title Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100 tracking-tight">System Settings</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Configure system themes, notifications channels, security credentials, and active subscription plans.
          </p>
        </div>
      </div>

      <form onSubmit={handleSaveSettings} className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column: configuration units */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* 1. Agency credentials */}
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/60 dark:border-slate-800 shadow-sm space-y-4">
            <h3 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest border-b border-slate-100 dark:border-slate-700/60 pb-2 flex items-center">
              <Building2 className="w-4.5 h-4.5 mr-2 text-blue-500" />
              Corporate Profile
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-semibold">
              <div>
                <label className="block text-2xs font-extrabold text-slate-400 uppercase tracking-wider mb-1.5">Agency Name</label>
                <input 
                  type="text" 
                  value={agencyName}
                  onChange={(e) => setAgencyName(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 p-3 rounded-xl focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-2xs font-extrabold text-slate-400 uppercase tracking-wider mb-1.5">Primary Domain URL</label>
                <input 
                  type="url" 
                  value={agencyWebsite}
                  onChange={(e) => setAgencyWebsite(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 p-3 rounded-xl focus:outline-none"
                />
              </div>
            </div>

            <div className="text-xs font-semibold">
              <label className="block text-2xs font-extrabold text-slate-400 uppercase tracking-wider mb-1.5">Team Size classification</label>
              <select
                value={agencySize}
                onChange={(e) => setAgencySize(e.target.value)}
                className="bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 p-3 rounded-xl focus:outline-none w-full sm:max-w-xs"
              >
                <option value="1-10">1-10 Personnel</option>
                <option value="10-25">10-25 Personnel</option>
                <option value="25-50">25-50 Personnel</option>
                <option value="50+">50+ Enterprise Group</option>
              </select>
            </div>
          </div>

          {/* 2. Visual Style preferences */}
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/60 dark:border-slate-800 shadow-sm space-y-4">
            <h3 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest border-b border-slate-100 dark:border-slate-700/60 pb-2 flex items-center">
              <Palette className="w-4.5 h-4.5 mr-2 text-purple-500" />
              Theme Configurations
            </h3>

            <div className="flex items-center justify-between text-xs font-bold">
              <div>
                <p className="font-extrabold text-slate-800 dark:text-slate-100">Standard System Dark Mode</p>
                <span className="text-3xs text-slate-400 font-medium leading-normal block mt-0.5">Toggle interface styling elements</span>
              </div>
              <button
                id="btn-toggle-dark-mode"
                type="button"
                onClick={() => toggleDarkMode()}
                className="p-2 border rounded-xl border-slate-200 hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800 text-slate-650 dark:text-slate-200 cursor-pointer"
              >
                {darkMode ? (
                  <span className="flex items-center space-x-1">
                    <Sun className="w-4 h-4 text-amber-500" />
                    <span>Light Theme Enabled</span>
                  </span>
                ) : (
                  <span className="flex items-center space-x-1">
                    <Moon className="w-4 h-4 text-blue-500" />
                    <span>Dark Theme Enabled</span>
                  </span>
                )}
              </button>
            </div>
          </div>

          {/* 3. Notification switches */}
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/60 dark:border-slate-800 shadow-sm space-y-4">
            <h3 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest border-b border-slate-100 dark:border-slate-700/60 pb-2 flex items-center">
              <BellRing className="w-4.5 h-4.5 mr-2 text-indigo-500" />
              Notification Channels
            </h3>

            <div className="space-y-3.5 text-xs font-bold">
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
                <div>
                  <p className="font-extrabold text-slate-800 dark:text-slate-100">Email Client Summaries</p>
                  <span className="text-3xs text-slate-400 font-medium leading-normal block mt-0.5">Receive overall reports briefing in inbox</span>
                </div>
                <input 
                  type="checkbox" 
                  checked={emailBriefs}
                  onChange={(e) => setEmailBriefs(e.target.checked)}
                  className="w-4 h-4 text-blue-600 focus:ring-blue-500"
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="font-extrabold text-slate-800 dark:text-slate-100">Pipeline Milestone Warnings</p>
                  <span className="text-3xs text-slate-400 font-medium leading-normal block mt-0.5">Receive immediate dashboard alerts on CRM stage movements</span>
                </div>
                <input 
                  type="checkbox" 
                  checked={pipelineAlerts}
                  onChange={(e) => setPipelineAlerts(e.target.checked)}
                  className="w-4 h-4 text-blue-600 focus:ring-blue-500"
                />
              </div>
            </div>
          </div>

          {/* 4. Security options */}
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/60 dark:border-slate-800 shadow-sm space-y-4">
            <h3 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest border-b border-slate-100 dark:border-slate-700/60 pb-2 flex items-center">
              <ShieldCheck className="w-4.5 h-4.5 mr-2 text-emerald-500" />
              Authentication & Security API
            </h3>

            <div className="space-y-3 text-xs font-bold">
              <div className="flex items-center justify-between border-b border-slate-102 dark:border-slate-800 pb-3">
                <div>
                  <p className="font-extrabold text-slate-800 dark:text-slate-100">Multi-factor (MFA) Authentication</p>
                  <span className="text-3xs text-slate-400 leading-normal block mt-0.5">Secure credential verification logs</span>
                </div>
                <input 
                  type="checkbox" 
                  checked={securityMfa}
                  onChange={(e) => setSecurityMfa(e.target.checked)}
                  className="w-4 h-4 text-blue-600"
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="font-extrabold text-slate-800 dark:text-slate-100">Enable Live Sandbox API Keys</p>
                  <span className="text-3xs text-slate-400 leading-normal block mt-0.5">Expose mock SDK tables endpoints for integrations</span>
                </div>
                <input 
                  type="checkbox" 
                  checked={apiSandbox}
                  onChange={(e) => setApiSandbox(e.target.checked)}
                  className="w-4 h-4 text-blue-600"
                />
              </div>
            </div>
          </div>

        </div>

        {/* Right Column: Pricing Subscriptions setups */}
        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h3 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest border-b border-slate-100 dark:border-slate-700/60 pb-2 flex items-center">
              <CreditCard className="w-4.5 h-4.5 mr-2 text-indigo-500" />
              Subscription licenses
            </h3>

            <div className="space-y-3 text-xs font-bold">
              
              {/* Plan Choice 1 */}
              <div
                onClick={() => setSelectedPlan('growth')}
                className={`p-4 border rounded-xl cursor-pointer transition-all ${
                  selectedPlan === 'growth' 
                    ? 'border-blue-500 bg-blue-50/20 dark:bg-blue-950/10' 
                    : 'border-slate-150 dark:border-slate-800'
                }`}
              >
                <div className="flex justify-between items-center text-slate-800 dark:text-slate-100 font-extrabold">
                  <span>Growth Operations</span>
                  <span className="text-indigo-600 text-sm font-black">$299/mo</span>
                </div>
                <p className="text-3xs text-slate-400 font-medium mt-1 leading-relaxed">Full analytics charts modules, team grids up to 25 accounts, and priority email counseling.</p>
                {selectedPlan === 'growth' && (
                  <span className="inline-flex items-center text-4xs font-black text-blue-600 dark:text-blue-400 mt-2">
                    <Check className="w-3.5 h-3.5 mr-0.5" /> Active Plane
                  </span>
                )}
              </div>

              {/* Plan Choice 2 */}
              <div
                onClick={() => setSelectedPlan('enterprise')}
                className={`p-4 border rounded-xl cursor-pointer transition-all ${
                  selectedPlan === 'enterprise' 
                    ? 'border-blue-500 bg-blue-50/20 dark:bg-blue-950/10' 
                    : 'border-slate-150 dark:border-slate-900'
                }`}
              >
                <div className="flex justify-between items-center text-slate-800 dark:text-slate-100 font-extrabold">
                  <span>Elite Corporate Enterprise</span>
                  <span className="text-indigo-600 text-sm font-black">$999/mo</span>
                </div>
                <p className="text-3xs text-slate-400 font-medium mt-1 leading-relaxed">Unlimited portfolios, dedicated cloud SQL DB connections, direct custom API gateways.</p>
                {selectedPlan === 'enterprise' && (
                  <span className="inline-flex items-center text-4xs font-black text-blue-600 dark:text-blue-400 mt-2">
                    <Check className="w-3.5 h-3.5 mr-0.5" /> Active Plane
                  </span>
                )}
              </div>

            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-md shadow-blue-600/10 active:scale-97 cursor-pointer transition-transform flex items-center justify-center space-x-1.5"
          >
            <Save className="w-4 h-4" />
            <span>Commit System Configurations</span>
          </button>
        </div>

      </form>

    </div>
  );
}
