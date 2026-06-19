/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useStore } from '../store';
import { motion, AnimatePresence } from 'motion/react';
import { 
  LayoutDashboard, 
  Users, 
  Megaphone, 
  BarChart3, 
  Columns3, 
  UserCheck, 
  Calendar, 
  FileText, 
  DollarSign, 
  Sparkles, 
  Bell, 
  Settings, 
  ChevronLeft, 
  ChevronRight,
  TrendingUp
} from 'lucide-react';

interface SidebarItem {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  badgeCountKey?: 'notifications' | 'leads';
}

export default function Sidebar() {
  const { 
    sidebarCollapsed, 
    setSidebarCollapsed, 
    activeTab, 
    setActiveTab, 
    notifications,
    leads
  } = useStore();

  const [isHovered, setIsHovered] = useState(false);

  // Determine unread notification count
  const unreadNotificationsCount = notifications.filter(n => !n.read).length;
  
  // Determine active hot pipeline leads
  const activeLeadsCount = leads.filter(l => l.status === 'New' || l.status === 'Qualified').length;

  const getBadgeValue = (key?: string) => {
    if (!key) return null;
    if (key === 'notifications' && unreadNotificationsCount > 0) return unreadNotificationsCount;
    if (key === 'leads' && activeLeadsCount > 0) return activeLeadsCount;
    return null;
  };

  const menuItems: SidebarItem[] = [
    { id: 'dashboard', label: 'Agency Overview', icon: LayoutDashboard },
    { id: 'clients', label: 'Client Directory', icon: Users },
    { id: 'campaigns', label: 'Campaign Hub', icon: Megaphone },
    { id: 'analytics', label: 'Analytics Center', icon: BarChart3 },
    { id: 'leads', label: 'Lead Funnel (Kanban)', icon: Columns3, badgeCountKey: 'leads' },
    { id: 'team', label: 'Operations Team', icon: UserCheck },
    { id: 'calendar', label: 'Content Calendar', icon: Calendar },
    { id: 'reports', label: 'Reports Lounge', icon: FileText },
    { id: 'finance', label: 'Financial Matrix', icon: DollarSign },
    { id: 'ai', label: 'Quantum AI Counsel', icon: Sparkles },
    { id: 'notifications', label: 'Activity Hub', icon: Bell, badgeCountKey: 'notifications' },
    { id: 'settings', label: 'System Settings', icon: Settings },
  ];

  // Visual expanded state is true if explicitly expanded OR current hovered
  const isCurrentlyExpanded = !sidebarCollapsed || isHovered;

  return (
    <motion.aside
      id="main-sidebar"
      onMouseEnter={() => sidebarCollapsed && setIsHovered(true)}
      onMouseLeave={() => sidebarCollapsed && setIsHovered(false)}
      animate={{ 
        width: isCurrentlyExpanded ? 260 : 76 
      }}
      transition={{ type: 'spring', stiffness: 350, damping: 30 }}
      className="sticky top-0 h-screen bg-slate-900 text-slate-100 z-50 flex flex-col border-r border-slate-800 shadow-xl shrink-0"
    >
      {/* Header Brand */}
      <div className="h-16 flex items-center px-4 justify-between border-b border-slate-800/60 overflow-hidden">
        <div className="flex items-center space-x-3 shrink-0">
          <div className="w-9 h-9 rounded-lg bg-blue-600 flex items-center justify-center shadow-lg shadow-blue-500/20 text-white font-black text-xl tracking-wider">
            <TrendingUp className="w-5 h-5" />
          </div>
          <AnimatePresence mode="popLayout">
            {isCurrentlyExpanded && (
              <motion.span
                id="sidebar-brand-name"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.15 }}
                className="font-bold text-lg tracking-tight bg-gradient-to-r from-blue-400 to-indigo-300 bg-clip-text text-transparent truncate select-none"
              >
                MarketFlow
              </motion.span>
            )}
          </AnimatePresence>
        </div>

        {isCurrentlyExpanded && (
          <button
            id="btn-collapse-sidebar"
            onClick={() => {
              setSidebarCollapsed(!sidebarCollapsed);
              setIsHovered(false);
            }}
            className="p-1 rounded-md text-slate-400 hover:text-white hover:bg-slate-800 focus:outline-none transition-colors"
            title="Collapse Sidebar"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Embedded Collapsed Trigger - Floating toggle button visible in small bar */}
      {!isCurrentlyExpanded && (
        <div className="flex justify-center py-2 border-b border-slate-800/40">
          <button
            id="btn-expand-sidebar"
            onClick={() => setSidebarCollapsed(false)}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
            title="Expand Sidebar"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Navigation Options */}
      <nav className="flex-1 overflow-y-auto py-3.5 px-2.5 space-y-1 no-scrollbar">
        {menuItems.map((item) => {
          const isActive = activeTab === item.id;
          const badgeVal = getBadgeValue(item.badgeCountKey);
          
          return (
            <button
              id={`sidebar-tab-${item.id}`}
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center justify-between px-2.5 py-2 rounded-lg text-sm font-semibold transition-all group shrink-0 border-l-4 ${
                isActive 
                  ? 'bg-blue-600/10 text-blue-400 border-blue-600' 
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/55 border-transparent'
              }`}
            >
              <div className="flex items-center space-x-3">
                <item.icon className={`w-5 h-5 shrink-0 transition-colors ${isActive ? 'text-blue-400' : 'text-slate-400 group-hover:text-blue-400'}`} />
                {isCurrentlyExpanded && (
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="truncate select-none text-left font-medium"
                  >
                    {item.label}
                  </motion.span>
                )}
              </div>

              {/* Dynamic Badge indicator */}
              {badgeVal !== null && (
                <div className={`px-1.5 py-0.5 rounded-full text-2xs font-extrabold ${
                  isActive 
                    ? 'bg-blue-600/20 text-blue-400 border border-blue-500/30' 
                    : item.badgeCountKey === 'notifications' 
                      ? 'bg-red-500 text-white animate-pulse' 
                      : 'bg-slate-800 text-slate-400 border border-slate-700/50'
                }`}>
                  {badgeVal}
                </div>
              )}
            </button>
          );
        })}
      </nav>

      {/* Footer System Credits */}
      <div className="p-3 border-t border-slate-800/60 shrink-0">
        <div className="flex items-center space-x-3 overflow-hidden">
          <div className="relative shrink-0">
            <span className="inline-block w-8 h-8 rounded-full bg-indigo-600 bg-blue-100 flex items-center justify-center text-slate-800 font-bold text-sm border-2 border-slate-700">
              MF
            </span>
            <span className="absolute bottom-0 right-0 block h-2 w-2 rounded-full bg-green-400 ring-2 ring-slate-900" />
          </div>
          {isCurrentlyExpanded && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col truncate"
            >
              <span className="text-xs font-semibold text-slate-200">Agency Principal</span>
              <span className="text-2xs text-slate-500">ah777linkedin@gmail.com</span>
            </motion.div>
          )}
        </div>
      </div>
    </motion.aside>
  );
}
