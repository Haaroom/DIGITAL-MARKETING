/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useStore } from '../../store';
import { motion } from 'motion/react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  Legend
} from 'recharts';
import { 
  DollarSign, 
  Megaphone, 
  Users, 
  Flame, 
  TrendingUp, 
  Percent, 
  ArrowUpRight, 
  Clock, 
  CheckCircle,
  AlertCircle
} from 'lucide-react';
import { financialRecords } from '../../data';

export default function DashboardView() {
  const { clients, campaigns, leads, notifications, setActiveTab, setSelectedClientId } = useStore();

  // Dynamic calculations from living store state
  const activeClients = clients.filter(c => c.status === 'Active');
  const totalMRR = clients.reduce((acc, c) => acc + (c.status === 'Active' ? c.mrr : 0), 0);
  const activeCampaignsCount = campaigns.filter(c => c.status === 'Active').length;
  
  const averageHealthScore = Math.round(
    clients.reduce((acc, c) => acc + c.healthScore, 0) / (clients.length || 1)
  );

  const activePPC = campaigns.filter(c => c.status === 'Active' && c.roas > 0);
  const averageROAS = (
    activePPC.reduce((acc, c) => acc + c.roas, 0) / (activePPC.length || 1)
  ).toFixed(2);

  const totalPipelineValue = leads
    .filter(l => l.status !== 'Won' && l.status !== 'Lost')
    .reduce((acc, l) => acc + l.value, 0);

  // Take recent activities across elite active clients
  const recentActivities = clients
    .flatMap(c => c.activities.map(a => ({ ...a, clientName: c.name, clientId: c.id })))
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 5);

  const stats = [
    {
      id: 'stat-mrr',
      title: 'Current Managed MRR',
      value: `$${totalMRR.toLocaleString()}`,
      change: '+12.4%',
      isPositive: true,
      desc: 'from active clients',
      icon: DollarSign,
      color: 'blue'
    },
    {
      id: 'stat-campaigns',
      title: 'Active Campaigns',
      value: activeCampaignsCount.toString(),
      change: '+8 new',
      isPositive: true,
      desc: 'performance pacing',
      icon: Megaphone,
      color: 'emerald'
    },
    {
      id: 'stat-roas',
      title: 'Portfolio PPC ROAS',
      value: `${averageROAS}x`,
      change: '+0.34x',
      isPositive: true,
      desc: 'average return on ad spend',
      icon: TrendingUp,
      color: 'indigo'
    },
    {
      id: 'stat-leads',
      title: 'Sales Funnel Value',
      value: `$${totalPipelineValue.toLocaleString()}`,
      change: '+15.2%',
      isPositive: true,
      desc: `${leads.filter(l => l.status === 'Qualified').length} SQL leads pacing`,
      icon: Flame,
      color: 'amber'
    },
    {
      id: 'stat-health',
      title: 'Client Net Health',
      value: `${averageHealthScore}%`,
      change: '-1.2%',
      isPositive: false,
      desc: 'across all active tiers',
      icon: Users,
      color: 'purple'
    },
    {
      id: 'stat-conversion',
      title: 'Conv. Efficiency',
      value: '4.85%',
      change: '+0.5%',
      isPositive: true,
      desc: 'click-to-lead average',
      icon: Percent,
      color: 'rose'
    }
  ];

  // Map campaigns to budget charting
  const campaignChartData = campaigns
    .slice(0, 6)
    .map(c => ({
      name: c.name.length > 20 ? c.name.substring(0, 18) + '...' : c.name,
      budget: c.budget,
      spent: c.spent
    }));

  return (
    <div className="space-y-6">
      
      {/* Header Profile Title section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 tracking-tight">Enterprise Cockpit</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Realtime monitoring of marketing pipelines, operational expenditures, and client health vectors.
          </p>
        </div>
        <div className="flex items-center space-x-3 shrink-0">
          <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-100 dark:bg-emerald-950/20 text-emerald-800 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800/30">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse mr-1.5" />
            Core Servers Live
          </span>
          <div className="text-xs font-mono text-slate-400 dark:text-slate-500">
            PST: 2026-06-19
          </div>
        </div>
      </div>

      {/* Grid of Dynamic Counters */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-5">
        {stats.map((stat, i) => (
          <motion.div
            id={`kpi-${stat.id}`}
            key={stat.title}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: i * 0.05 }}
            whileHover={{ y: -4, scale: 1.02 }}
            className="bg-white dark:bg-slate-900 rounded-2xl p-4 shadow-sm border border-slate-200/60 dark:border-slate-800 flex flex-col justify-between transition-colors hover:shadow-md hover:border-slate-300 dark:hover:border-slate-700 transition-all duration-200"
          >
            <div className="flex items-center justify-between">
              <span className="text-3xs font-extrabold text-slate-400 dark:text-slate-500 uppercase tracking-widest leading-none">
                {stat.title}
              </span>
              <div className={`p-2 rounded-xl bg-slate-50 dark:bg-slate-800 text-slate-500 ${
                stat.color === 'blue' ? 'text-blue-500' :
                stat.color === 'emerald' ? 'text-emerald-500' :
                stat.color === 'indigo' ? 'text-indigo-500' :
                stat.color === 'amber' ? 'text-amber-500' :
                stat.color === 'purple' ? 'text-purple-500' : 'text-rose-500'
              }`}>
                <stat.icon className="w-4 h-4" />
              </div>
            </div>
            
            <div className="mt-2.5">
              <h3 className="text-xl font-black text-slate-900 dark:text-slate-100 tracking-tight leading-none">
                {stat.value}
              </h3>
              <div className="flex items-center space-x-1.5 mt-1.5 leading-none">
                <span className={`text-2xs font-extrabold ${stat.isPositive ? 'text-emerald-500' : 'text-red-500'}`}>
                  {stat.change}
                </span>
                <span className="text-3xs text-slate-400 dark:text-slate-500 font-medium">
                  {stat.desc}
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Main Charts Array */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Financial Flow area chart */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200/60 dark:border-slate-800 shadow-sm col-span-1 lg:col-span-2 hover:shadow-md transition-all duration-200">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h4 className="text-sm font-extrabold text-slate-800 dark:text-slate-100 tracking-wide uppercase">Financial Velocity</h4>
              <p className="text-2xs text-slate-400 dark:text-slate-500">Trailing 12-month agency billing vs expenses matrix</p>
            </div>
            <div className="flex space-x-4 text-2xs font-bold">
              <div className="flex items-center space-x-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-blue-500 inline-block" />
                <span className="text-slate-600 dark:text-slate-400">Revenue</span>
              </div>
              <div className="flex items-center space-x-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-indigo-500 inline-block" />
                <span className="text-slate-600 dark:text-slate-400">Profit</span>
              </div>
            </div>
          </div>
          
          <div className="w-full h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={financialRecords} margin={{ top: 5, right: 10, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563EB" stopOpacity={0.25}/>
                    <stop offset="95%" stopColor="#2563EB" stopOpacity={0.01}/>
                  </linearGradient>
                  <linearGradient id="colorProfit" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.25}/>
                    <stop offset="95%" stopColor="#4f46e5" stopOpacity={0.01}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" className="dark:stroke-slate-800" />
                <XAxis 
                  dataKey="month" 
                  stroke="#94A3B8" 
                  fontSize={10} 
                  tickLine={false} 
                  axisLine={false}
                />
                <YAxis 
                  stroke="#94A3B8" 
                  fontSize={10} 
                  tickLine={false} 
                  axisLine={false}
                  tickFormatter={(val) => `$${val/1000}k`}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#1E293B', 
                    borderRadius: '12px', 
                    border: 'none', 
                    color: '#F8FAFC' 
                  }}
                  itemStyle={{ fontSize: '11px', fontWeight: 'bold' }}
                  labelStyle={{ fontSize: '11px', color: '#94A3B8', fontWeight: 'bold' }}
                  formatter={(val: number) => [`$${val.toLocaleString()}`, '']}
                />
                <Area type="monotone" dataKey="revenue" stroke="#2563EB" strokeWidth={2.5} fillOpacity={1} fill="url(#colorRevenue)" />
                <Area type="monotone" dataKey="profit" stroke="#4f46e5" strokeWidth={2.5} fillOpacity={1} fill="url(#colorProfit)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Campaign Budgets Bar chart */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200/60 dark:border-slate-800 shadow-sm hover:shadow-md transition-all duration-200">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h4 className="text-sm font-extrabold text-slate-800 dark:text-slate-100 tracking-wide uppercase">Campaign Allotment</h4>
              <p className="text-2xs text-slate-400 dark:text-slate-500">Pace ratio (assigned budget vs spent to-date)</p>
            </div>
            <Megaphone className="w-4 h-4 text-slate-400 dark:text-slate-500" />
          </div>

          <div className="w-full h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={campaignChartData} margin={{ top: 5, right: 0, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" className="dark:stroke-slate-800" />
                <XAxis 
                  dataKey="name" 
                  stroke="#94A3B8" 
                  fontSize={8} 
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis 
                  stroke="#94A3B8" 
                  fontSize={9} 
                  tickLine={false} 
                  axisLine={false}
                  tickFormatter={(val) => `$${val/1000}k`}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#1E293B', 
                    borderRadius: '12px', 
                    border: 'none', 
                    color: '#F8FAFC' 
                  }}
                  itemStyle={{ fontSize: '11px', fontWeight: 'bold' }}
                />
                <Bar dataKey="budget" fill="#cbd5e1" name="Allocated" radius={[4, 4, 0, 0]} className="dark:fill-slate-700" />
                <Bar dataKey="spent" fill="#10b981" name="Burned" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      {/* Lower Row Grid: Recent Activities & Fast Tasks */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Core Live Activity Feed */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200/60 dark:border-slate-800 shadow-sm lg:col-span-2 flex flex-col justify-between hover:shadow-md transition-all duration-200">
          <div>
            <div className="flex items-center justify-between mb-4 border-b border-slate-100 dark:border-slate-700 pb-3">
              <div>
                <h4 className="text-sm font-extrabold text-slate-800 dark:text-slate-100 tracking-wide uppercase">Operational Audit Feed</h4>
                <p className="text-2xs text-slate-400 dark:text-slate-500">Live transaction logs across portfolio accounts</p>
              </div>
              <Clock className="w-4 h-4 text-slate-400" />
            </div>

            <div className="space-y-4">
              {recentActivities.map((act) => (
                <div key={act.id} className="flex gap-4 p-2 rounded-xl hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors">
                  <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center shrink-0 border border-slate-200 dark:border-slate-700 text-xs text-slate-500 font-extrabold">
                    {act.user.split(' ').map(n=>n[0]).join('')}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold text-slate-800 dark:text-slate-100 leading-snug">
                      {act.action}
                    </p>
                    <div className="flex items-center space-x-2 mt-1">
                      <span 
                        onClick={() => { setSelectedClientId(act.clientId); setActiveTab('clients'); }}
                        className="text-2xs font-extrabold text-blue-600 dark:text-blue-400 hover:underline cursor-pointer"
                      >
                        {act.clientName}
                      </span>
                      <span className="text-3xs text-slate-400 dark:text-slate-500">•</span>
                      <span className="text-3xs text-slate-400 dark:text-slate-500 font-medium">{act.date}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={() => setActiveTab('clients')}
            className="w-full text-center text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline pt-4 border-t border-slate-100 dark:border-slate-700 mt-4 cursor-pointer"
          >
            Audit All Clients & Accounts
          </button>
        </div>

        {/* Action Taskboard Lists */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200/60 dark:border-slate-800 shadow-sm flex flex-col justify-between hover:shadow-md transition-all duration-200">
          <div>
            <div className="flex items-center justify-between mb-4 border-b border-slate-100 dark:border-slate-700 pb-3">
              <div>
                <h4 className="text-sm font-extrabold text-slate-800 dark:text-slate-100 tracking-wide uppercase">Critical Actions Checklist</h4>
                <p className="text-2xs text-slate-400 dark:text-slate-500">Critical items requiring immediate execution</p>
              </div>
              <CheckCircle className="w-4 h-4 text-indigo-500" />
            </div>

            <div className="space-y-3.5">
              <div className="flex items-start space-x-3 text-xs">
                <CheckCircle className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                <div className="flex-1">
                  <span className="font-bold text-slate-800 dark:text-slate-100">Deliver Apex SEO Audit</span>
                  <p className="text-3xs text-slate-400 dark:text-slate-500">Review schemas and organic cluster matrixes.</p>
                </div>
              </div>

              <div className="flex items-start space-x-3 text-xs">
                <Clock className="w-4 h-4 text-amber-500 mt-0.5 shrink-0" />
                <div className="flex-1">
                  <span className="font-bold text-slate-800 dark:text-slate-100">Overhaul E-commerce Meta campaign</span>
                  <p className="text-3xs text-slate-400 dark:text-slate-500">Pacing at 2.8x. Needs fresh static carousels.</p>
                </div>
              </div>

              <div className="flex items-start space-x-3 text-xs">
                <AlertCircle className="w-4 h-4 text-red-500 mt-0.5 shrink-0" />
                <div className="flex-1">
                  <span className="font-bold text-slate-800 dark:text-slate-100">Review past-due Starlight outstanding INV</span>
                  <p className="text-3xs text-slate-400 dark:text-slate-500">Passed deadline on 2026-05-29. Remittance notice wire verification required.</p>
                </div>
              </div>

              <div className="flex items-start space-x-3 text-xs">
                <CheckCircle className="w-4 h-4 text-slate-300 dark:text-slate-600 mt-0.5 shrink-0" />
                <div className="flex-1">
                  <span className="font-bold text-slate-400 dark:text-slate-400 dark:line-through">Calibrate Content Calendars</span>
                  <p className="text-3xs text-slate-400 dark:text-slate-500">Publish aerospace hyper-automation blog post drafts.</p>
                </div>
              </div>
            </div>
          </div>

          <button
            onClick={() => setActiveTab('calendar')}
            className="w-full text-center text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline pt-4 border-t border-slate-100 dark:border-slate-700 mt-4 cursor-pointer"
          >
            Access Content Calendar Schedule
          </button>
        </div>

      </div>

    </div>
  );
}
