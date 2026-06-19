/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { useStore } from '../../store';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Bell, 
  CheckCircle, 
  Clock, 
  Trash2, 
  AlertTriangle, 
  X,
  CreditCard,
  TrendingUp,
  Inbox,
  UserPlus
} from 'lucide-react';
import { AppNotification } from '../../types';

export default function NotificationsView() {
  const { notifications, markNotificationAsRead, markAllNotificationsRead } = useStore();
  const [activeFilter, setActiveFilter] = useState<'all' | 'Campaign' | 'Lead' | 'Finance'>('all');

  const filteredNotifications = activeFilter === 'all'
    ? notifications
    : notifications.filter(n => n.category === activeFilter);

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'Campaign': return <TrendingUp className="w-4 h-4 text-amber-500 shrink-0" />;
      case 'Lead': return <UserPlus className="w-4 h-4 text-blue-500 shrink-0" />;
      default: return <CreditCard className="w-4 h-4 text-emerald-500 shrink-0" />;
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Title Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100 tracking-tight">Activity Hub</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Chronological operational log tracking marketing campaigns execution, invoicing billing, and lead entries.
          </p>
        </div>

        {notifications.filter(n => !n.read).length > 0 && (
          <button
            id="btn-mark-all-notifications-read"
            onClick={() => markAllNotificationsRead()}
            className="flex items-center space-x-1 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700 font-bold text-xs rounded-xl cursor-pointer self-start"
          >
            <CheckCircle className="w-4 h-4" />
            <span>Mark all as cleared</span>
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        
        {/* Left column: categories */}
        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 h-fit space-y-3.5">
          <h3 className="text-3xs font-extrabold text-slate-400 dark:text-slate-500 uppercase tracking-widest border-b border-slate-100 dark:border-slate-700/60 pb-2 leading-none">Classifications</h3>
          
          <div className="space-y-1.5 text-xs font-bold text-slate-650 dark:text-slate-300">
            {[
              { id: 'all', label: 'All Operations log' },
              { id: 'Campaign', label: 'Active Campaigns Alerts' },
              { id: 'Lead', label: 'CRM Sales pipelines' },
              { id: 'Finance', label: 'Finances & Invoices' }
            ].map(tab => {
              const count = tab.id === 'all' 
                ? notifications.filter(n => !n.read).length 
                : notifications.filter(n => n.category === tab.id && !n.read).length;

              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveFilter(tab.id as any)}
                  className={`w-full flex items-center justify-between p-2.5 rounded-xl transition-all cursor-pointer ${
                    activeFilter === tab.id 
                      ? 'bg-blue-600 text-white shadow-sm' 
                      : 'hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
                >
                  <span className="truncate">{tab.label}</span>
                  {count > 0 && (
                    <span className={`px-1.5 py-0.5 rounded-full text-4xs font-black ${
                      activeFilter === tab.id ? 'bg-white text-blue-600' : 'bg-red-500 text-white'
                    }`}>
                      {count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right column: list of notifications */}
        <div className="lg:col-span-3 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200/60 dark:border-slate-800 shadow-sm overflow-hidden divide-y divide-slate-100 dark:divide-slate-800">
          
          {filteredNotifications.length === 0 ? (
            <div className="text-center p-20 text-slate-400 dark:text-slate-500 select-none">
              <Inbox className="w-12 h-12 mx-auto mb-3 text-slate-300 dark:text-slate-700" />
              <h4 className="text-sm font-bold leading-none">Activity logs clear</h4>
              <p className="text-xs mt-1">No pending operational warnings located.</p>
            </div>
          ) : (
            filteredNotifications.map((notif) => (
              <div 
                id={`notification-row-${notif.id}`}
                key={notif.id}
                className={`p-4 flex gap-4 transition-colors items-start ${
                  notif.read ? 'bg-white dark:bg-slate-800' : 'bg-slate-50/50 dark:bg-slate-800/40 border-l-4 border-blue-600 dark:border-blue-500'
                }`}
              >
                {/* Visual Type indicator sphere badge */}
                <span className="w-9 h-9 rounded-xl bg-slate-50 border dark:bg-slate-800 dark:border-slate-700 flex items-center justify-center shrink-0 mt-0.5 select-none font-bold">
                  {getNotificationIcon(notif.category)}
                </span>

                {/* Body Details */}
                <div className="flex-1 space-y-1 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="px-1.5 py-0.5 rounded text-4xs font-black uppercase bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-350">
                      {notif.category}
                    </span>
                    <span className="text-[10px] text-slate-400 font-bold flex items-center">
                      <Clock className="w-3.5 h-3.5 mr-1" />
                      {notif.time}
                    </span>
                  </div>

                  <p className="font-extrabold text-slate-800 dark:text-slate-150 leading-relaxed">
                    {notif.title}
                  </p>
                  <p className="text-slate-500 dark:text-slate-400 pr-6 leading-relaxed font-semibold">
                    {notif.description}
                  </p>

                  {!notif.read && (
                    <button
                      id={`btn-read-notification-${notif.id}`}
                      onClick={() => markNotificationAsRead(notif.id)}
                      className="mt-2.5 font-bold text-3xs text-blue-600 hover:text-blue-700 dark:text-blue-450 dark:hover:text-blue-400 cursor-pointer"
                    >
                      Clear message
                    </button>
                  )}
                </div>
              </div>
            ))
          )}

        </div>

      </div>

    </div>
  );
}
