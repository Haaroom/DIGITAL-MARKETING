/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useStore } from './store';
import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';
import { motion, AnimatePresence } from 'motion/react';

// Views
import DashboardView from './components/views/DashboardView';
import ClientsView from './components/views/ClientsView';
import CampaignsView from './components/views/CampaignsView';
import AnalyticsView from './components/views/AnalyticsView';
import LeadsView from './components/views/LeadsView';
import TeamView from './components/views/TeamView';
import CalendarView from './components/views/CalendarView';
import ReportsView from './components/views/ReportsView';
import FinanceView from './components/views/FinanceView';
import AIAssistantView from './components/views/AIAssistantView';
import NotificationsView from './components/views/NotificationsView';
import SettingsView from './components/views/SettingsView';

export default function App() {
  const { activeTab, darkMode, sidebarCollapsed } = useStore();

  const renderActiveView = () => {
    switch (activeTab) {
      case 'dashboard':
        return <DashboardView key="dashboard" />;
      case 'clients':
        return <ClientsView key="clients" />;
      case 'campaigns':
        return <CampaignsView key="campaigns" />;
      case 'analytics':
        return <AnalyticsView key="analytics" />;
      case 'leads':
        return <LeadsView key="leads" />;
      case 'team':
        return <TeamView key="team" />;
      case 'calendar':
        return <CalendarView key="calendar" />;
      case 'reports':
        return <ReportsView key="reports" />;
      case 'finance':
        return <FinanceView key="finance" />;
      case 'ai':
        return <AIAssistantView key="ai" />;
      case 'notifications':
        return <NotificationsView key="notifications" />;
      case 'settings':
        return <SettingsView key="settings" />;
      default:
        return <DashboardView key="default" />;
    }
  };

  return (
    <div className={darkMode ? 'dark' : ''}>
      <div id="marketflow-app-root" className="min-h-screen bg-[#F8FAFC] dark:bg-slate-950 text-slate-800 dark:text-slate-100 transition-colors duration-250 flex">
        
        {/* Main Sticky/Collapsible Left Sidebar Panel */}
        <Sidebar />

        {/* Right Fluid Operations Content wrapper */}
        <div className="flex-1 flex flex-col min-h-screen min-w-0">
          {/* Top Sticky Breadcrumbs & search utility bar */}
          <Topbar />

          {/* Fluid view panel with gorgeous fade page animation transitions */}
          <main className="flex-1 p-6 lg:p-8 max-w-7xl w-full mx-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.28, ease: 'easeOut' }}
                className="h-full"
              >
                {renderActiveView()}
              </motion.div>
            </AnimatePresence>
          </main>

        </div>

      </div>
    </div>
  );
}
