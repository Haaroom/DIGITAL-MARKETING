/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { useStore } from '../store';
import { 
  Search, 
  Bell, 
  Sun, 
  Moon, 
  Plus, 
  User, 
  ChevronDown, 
  Check, 
  Laptop,
  Flame,
  LineChart,
  Megaphone,
  Sparkles,
  Users
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Topbar() {
  const { 
    darkMode, 
    toggleDarkMode, 
    activeTab, 
    setActiveTab,
    globalSearchQuery, 
    setGlobalSearchQuery,
    notifications,
    markNotificationAsRead,
    markAllNotificationsRead,
    setCreateClientOpen,
    setCreateCampaignOpen,
    setCreateLeadOpen,
    setCreateEventOpen
  } = useStore();

  const [isNotiDropdownOpen, setIsNotiDropdownOpen] = useState(false);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const [isQuickCreateOpen, setIsQuickCreateOpen] = useState(false);

  const unreadNoti = notifications.filter(n => !n.read);

  // Capitalize active view title
  const formatTabName = (tab: string) => {
    switch (tab) {
      case 'dashboard': return 'Agency Overview';
      case 'clients': return 'Client Directory';
      case 'campaigns': return 'Campaign Hub';
      case 'analytics': return 'Analytics Center';
      case 'leads': return 'Lead sales Funnel';
      case 'team': return 'Operations Team';
      case 'calendar': return 'Content Calendar';
      case 'reports': return 'Reports Lounge';
      case 'finance': return 'Financial Matrix';
      case 'ai': return 'Quantum AI Counselor';
      case 'notifications': return 'Activity Log';
      case 'settings': return 'System Settings';
      default: return tab.charAt(0).toUpperCase() + tab.slice(1);
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full h-16 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between px-6 transition-colors duration-250">
      
      {/* Search and Breadcrumbs */}
      <div className="flex items-center space-x-6 flex-1 max-w-lg">
        {/* Breadcrumb Path */}
        <div className="hidden lg:flex items-center space-x-2 text-xs font-semibold text-slate-400 dark:text-slate-500 shrink-0">
          <span className="cursor-pointer hover:text-slate-600" onClick={() => setActiveTab('dashboard')}>MarketFlow</span>
          <span>/</span>
          <span className="text-slate-800 dark:text-slate-200 capitalize">{formatTabName(activeTab)}</span>
        </div>

        {/* Search Bar Input */}
        <div className="relative w-full">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="w-4 h-4 text-slate-400 dark:text-slate-500" />
          </div>
          <input
            id="global-search-input"
            type="text"
            value={globalSearchQuery}
            onChange={(e) => setGlobalSearchQuery(e.target.value)}
            placeholder={`Search across Clients, Campaigns, or Leads...`}
            className="w-full bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100 text-sm pl-9 pr-4 py-2 rounded-xl border-none focus:outline-none focus:ring-2 focus:ring-blue-500/50 dark:focus:ring-blue-600/50 transition-all placeholder-slate-400 dark:placeholder-slate-500"
          />
          {globalSearchQuery && (
            <button
              onClick={() => setGlobalSearchQuery('')}
              className="absolute right-2.5 top-2 text-xs font-bold text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-350"
            >
              Clear
            </button>
          )}
        </div>
      </div>

      {/* Control Actions & Profiling */}
      <div className="flex items-center space-x-4">
        
        {/* Quick Create CTA dropdown */}
        <div className="relative">
          <button
            id="btn-quick-create-menu"
            onClick={() => setIsQuickCreateOpen(!isQuickCreateOpen)}
            className="flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-all shadow-md shadow-blue-600/10 active:scale-97 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span className="hidden sm:inline">Quick Create</span>
            <ChevronDown className="w-3.5 h-3.5" />
          </button>

          <AnimatePresence>
            {isQuickCreateOpen && (
              <>
                <div className="fixed inset-0 z-40 bg-transparent" onClick={() => setIsQuickCreateOpen(false)} />
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  className="absolute right-0 mt-2 w-56 bg-white dark:bg-slate-800 rounded-xl shadow-xl border border-slate-100 dark:border-slate-700 p-2 z-50 overflow-hidden"
                >
                  <div className="px-3 py-1.5 text-2xs font-bold tracking-wider text-slate-400 uppercase border-b border-slate-100/60 dark:border-slate-700/60">
                    SaaS Add Operations
                  </div>
                  <button
                    onClick={() => { setCreateClientOpen(true); setIsQuickCreateOpen(false); }}
                    className="w-full flex items-center space-x-2.5 px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700/60 rounded-lg text-left transition-colors"
                  >
                    <Users className="w-4 h-4 text-blue-500" />
                    <span>Configure Brand Client</span>
                  </button>
                  <button
                    onClick={() => { setCreateCampaignOpen(true); setIsQuickCreateOpen(false); }}
                    className="w-full flex items-center space-x-2.5 px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700/60 rounded-lg text-left transition-colors"
                  >
                    <Megaphone className="w-4 h-4 text-emerald-500" />
                    <span>Launch New Campaign</span>
                  </button>
                  <button
                    onClick={() => { setCreateLeadOpen(true); setIsQuickCreateOpen(false); }}
                    className="w-full flex items-center space-x-2.5 px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700/60 rounded-lg text-left transition-colors"
                  >
                    <Flame className="w-4 h-4 text-amber-500" />
                    <span>Register CRM Pipeline Lead</span>
                  </button>
                  <button
                    onClick={() => { setCreateEventOpen(true); setIsQuickCreateOpen(false); }}
                    className="w-full flex items-center space-x-2.5 px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700/60 rounded-lg text-left transition-colors"
                  >
                    <LineChart className="w-4 h-4 text-indigo-500" />
                    <span>Schedule Media Milestone</span>
                  </button>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>

        {/* Theme Preference Toggle */}
        <button
          id="btn-theme-toggle"
          onClick={toggleDarkMode}
          className="p-2 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
        >
          {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
        </button>

        {/* Notifications Icon and Dropdown Panel */}
        <div className="relative">
          <button
            id="btn-notifications-dropdown"
            onClick={() => setIsNotiDropdownOpen(!isNotiDropdownOpen)}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all relative"
            title="Notifications Hub"
          >
            <Bell className="w-5 h-5" />
            {unreadNoti.length > 0 && (
              <span className="absolute top-1.5 right-1.5 h-2.5 w-2.5 rounded-full bg-red-500 ring-2 ring-white dark:ring-slate-900 animate-pulse" />
            )}
          </button>

          <AnimatePresence>
            {isNotiDropdownOpen && (
              <>
                <div className="fixed inset-0 z-40 bg-transparent" onClick={() => setIsNotiDropdownOpen(false)} />
                <motion.div
                  initial={{ opacity: 0, y: 15, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 15, scale: 0.95 }}
                  className="absolute right-0 mt-2 w-80 sm:w-96 bg-white dark:bg-slate-800 rounded-2xl shadow-2xl border border-slate-100 dark:border-slate-700 overflow-hidden z-50"
                >
                  <div className="px-4 py-3 border-b border-slate-100 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 flex items-center justify-between">
                    <div>
                      <h4 className="text-xs font-bold text-slate-700 dark:text-slate-100 uppercase tracking-wider">Alert Matrix</h4>
                      <p className="text-2xs text-slate-400 dark:text-slate-500 font-medium">{unreadNoti.length} new unread logs</p>
                    </div>
                    {unreadNoti.length > 0 && (
                      <button
                        onClick={() => markAllNotificationsRead()}
                        className="text-2xs font-bold text-blue-600 dark:text-blue-400 hover:underline cursor-pointer"
                      >
                        Dismiss All
                      </button>
                    )}
                  </div>

                  <div className="max-h-80 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-700 custom-scrollbar scrollbar-thin">
                    {notifications.length === 0 ? (
                      <div className="p-6 text-center text-slate-400 dark:text-slate-500">
                        <Check className="w-8 h-8 mx-auto mb-2 opacity-50" />
                        <span className="text-xs">No notifications recorded.</span>
                      </div>
                    ) : (
                      notifications.map((noti) => (
                        <div 
                          key={noti.id} 
                          onClick={() => markNotificationAsRead(noti.id)}
                          className={`p-4 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors cursor-pointer flex gap-3 ${!noti.read ? 'bg-blue-50/40 dark:bg-blue-900/10' : ''}`}
                        >
                          <div className={`w-2 h-2 rounded-full shrink-0 mt-1.5 ${
                            noti.category === 'Campaign' ? 'bg-indigo-500' :
                            noti.category === 'Lead' ? 'bg-amber-500' :
                            noti.category === 'Finance' ? 'bg-green-500' : 'bg-blue-500'
                          }`} />
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between">
                              <span className="text-2xs font-extrabold text-indigo-501 dark:text-slate-300 uppercase tracking-widest">{noti.category}</span>
                              <span className="text-3xs text-slate-400 dark:text-slate-500">{noti.time}</span>
                            </div>
                            <h5 className="text-xs font-bold text-slate-800 dark:text-slate-100 truncate mt-0.5">{noti.title}</h5>
                            <p className="text-2xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">{noti.description}</p>
                          </div>
                          {!noti.read && (
                            <button 
                              onClick={(e) => { e.stopPropagation(); markNotificationAsRead(noti.id); }}
                              className="w-5 h-5 rounded-md flex items-center justify-center hover:bg-slate-203 text-slate-350 hover:text-blue-500 dark:hover:bg-slate-700 self-center"
                              title="Mark read"
                            >
                              <Check className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      ))
                    )}
                  </div>

                  <div 
                    onClick={() => { setActiveTab('notifications'); setIsNotiDropdownOpen(false); }}
                    className="px-4 py-2 text-center text-xs font-bold text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 border-t border-slate-100 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 cursor-pointer"
                  >
                    View Operational Logs
                  </div>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>

        {/* Profile Dropdown Menu */}
        <div className="relative">
          <button
            id="btn-user-profile-menu"
            onClick={() => setIsProfileDropdownOpen(!isProfileDropdownOpen)}
            className="flex items-center space-x-1.5 cursor-pointer pl-2 py-1 pr-1 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors shrink-0"
          >
            <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-850 dark:bg-slate-800 dark:text-slate-300 font-extrabold flex items-center justify-center text-xs ring-2 ring-blue-500/10">
              AH
            </div>
            <ChevronDown className="w-4 h-4 text-slate-400 dark:text-slate-400 shrink-0" />
          </button>

          <AnimatePresence>
            {isProfileDropdownOpen && (
              <>
                <div className="fixed inset-0 z-40 bg-transparent" onClick={() => setIsProfileDropdownOpen(false)} />
                <motion.div
                  initial={{ opacity: 0, y: 15, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 15, scale: 0.95 }}
                  className="absolute right-0 mt-2 w-56 bg-white dark:bg-slate-800 rounded-2xl shadow-2xl border border-slate-100 dark:border-slate-700 p-2 z-50"
                >
                  <div className="px-3 py-2.5 border-b border-slate-100 dark:border-slate-700/60 mb-2">
                    <p className="text-xs font-bold text-slate-800 dark:text-slate-100">Agency Principal</p>
                    <p className="text-2xs text-slate-400 dark:text-slate-500 font-medium leading-tight">ah777linkedin@gmail.com</p>
                  </div>
                  
                  <button
                    onClick={() => { setActiveTab('settings'); setIsProfileDropdownOpen(false); }}
                    className="w-full flex items-center space-x-2.5 px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-xl text-left transition-colors"
                  >
                    <User className="w-4 h-4 text-slate-400" />
                    <span>User Profile Settings</span>
                  </button>
                  <button
                    onClick={() => { setActiveTab('dashboard'); setIsProfileDropdownOpen(false); }}
                    className="w-full flex items-center space-x-2.5 px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-xl text-left transition-colors"
                  >
                    <Laptop className="w-4 h-4 text-slate-400" />
                    <span>Workspace Dashboard</span>
                  </button>
                  <div className="border-t border-slate-100 dark:border-slate-700/60 my-2" />
                  <button
                    onClick={() => alert("Simulation session log-out. Safe credentials preserved.")}
                    className="w-full flex items-center space-x-2.5 px-3 py-2 text-xs font-bold text-red-500 hover:bg-red-50 dark:hover:bg-red-900/10 rounded-xl text-left transition-colors"
                  >
                    <ChevronDown className="w-4 h-4 text-red-500 rotate-90" />
                    <span>Log Out (Simulation)</span>
                  </button>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>

      </div>
    </header>
  );
}
