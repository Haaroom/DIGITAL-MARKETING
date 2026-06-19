/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { useStore } from '../../store';
import { motion } from 'motion/react';
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  BarChart, 
  Bar, 
  PieChart, 
  Pie, 
  Cell, 
  Legend,
  LineChart,
  Line
} from 'recharts';
import { 
  Calendar, 
  BarChart3, 
  TrendingUp, 
  MousePointerClick, 
  PieChart as PieIcon, 
  Activity, 
  ChevronDown,
  Info
} from 'lucide-react';

export default function AnalyticsView() {
  const { clients, campaigns, leads } = useStore();
  
  const [timeRange, setTimeRange] = useState('90');
  const [activeSegment, setActiveSegment] = useState<'exec' | 'traffic' | 'leads' | 'channels'>('exec');

  // Compute live slices
  const totalCampaigns = campaigns.length;
  const activeCampaigns = campaigns.filter(c => c.status === 'Active');
  
  // Calculate budget sums by channel type
  const channelBudgets = campaigns.reduce((acc: Record<string, number>, c) => {
    acc[c.type] = (acc[c.type] || 0) + c.budget;
    return acc;
  }, {});

  const pieData = Object.keys(channelBudgets).map(key => ({
    name: key === 'PPC' ? 'Paid Search (PPC)' : 
          key === 'SEO' ? 'Organic SEO' : 
          key === 'Social' ? 'Social Network' : 
          key === 'Email' ? 'Email lifecycles' : 'Leadership Content',
    value: channelBudgets[key]
  }));

  const COLORS = ['#2563EB', '#10B981', '#F59E0B', '#6366F1', '#EC4899'];

  // Lead status aggregation for horizontal charts
  const leadStageDistribution = leads.reduce((acc: Record<string, number>, l) => {
    acc[l.status] = (acc[l.status] || 0) + 1;
    return acc;
  }, {});

  const leadChartData = Object.keys(leadStageDistribution).map(key => ({
    stage: key,
    count: leadStageDistribution[key],
    value: leads.filter(l => l.status === key).reduce((sum, l) => sum + l.value, 0) / 1000 // in $k
  }));

  // Average conversions pacing of campaigns
  const conversionData = campaigns.slice(0, 10).map(c => ({
    campaign: c.name.substring(0, 14) + '...',
    clicks: c.clicks,
    conversions: c.conversions
  }));

  // Computed insights
  const sumBudgets = campaigns.reduce((acc, c) => acc + c.budget, 0);
  const sumSpent = campaigns.reduce((acc, c) => acc + c.spent, 0);
  const averageCTR = (campaigns.reduce((acc, c) => acc + c.ctr, 0) / campaigns.length).toFixed(2);

  return (
    <div className="space-y-6">
      
      {/* Page Title & Pacing selectors */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 tracking-tight">Analytics Center</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Advanced diagnostic charts tracking transaction multipliers, audience engagement limits, and revenue vectors.
          </p>
        </div>

        {/* Date Pacing dropdown */}
        <div className="flex items-center space-x-2 bg-white dark:bg-slate-900 px-3 py-2 rounded-xl border border-slate-200/60 dark:border-slate-800 shadow-sm self-start text-xs font-bold text-slate-700 dark:text-slate-300">
          <Calendar className="w-4 h-4 text-slate-400" />
          <span>Range:</span>
          <select 
            value={timeRange} 
            onChange={(e) => setTimeRange(e.target.value)}
            className="border-none bg-transparent focus:outline-none cursor-pointer font-bold"
          >
            <option value="30">Trailing 30 Days</option>
            <option value="90">Trailing 90 Days</option>
            <option value="180">Trailing 6 Months</option>
            <option value="365">Fiscal Year 2026</option>
          </select>
        </div>
      </div>

      {/* Analytics Subviews Option bar */}
      <div className="flex flex-wrap border-b border-slate-200 dark:border-slate-800 gap-1 pb-1">
        <button
          onClick={() => setActiveSegment('exec')}
          className={`px-4 py-2 text-xs font-bold rounded-xl transition-all ${
            activeSegment === 'exec' 
              ? 'bg-blue-50 text-blue-600 dark:bg-blue-950/20 dark:text-blue-400 font-extrabold' 
              : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
          }`}
        >
          Executive Boardroom
        </button>
        <button
          onClick={() => setActiveSegment('traffic')}
          className={`px-4 py-2 text-xs font-bold rounded-xl transition-all ${
            activeSegment === 'traffic' 
              ? 'bg-blue-50 text-blue-600 dark:bg-blue-950/20 dark:text-blue-400 font-extrabold' 
              : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
          }`}
        >
          Traffic & Engagement Audience
        </button>
        <button
          onClick={() => setActiveSegment('leads')}
          className={`px-4 py-2 text-xs font-bold rounded-xl transition-all ${
            activeSegment === 'leads' 
              ? 'bg-blue-50 text-blue-600 dark:bg-blue-950/20 dark:text-blue-400 font-extrabold' 
              : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
          }`}
        >
          Lead CRMs & Pipeline Funnels
        </button>
        <button
          onClick={() => setActiveSegment('channels')}
          className={`px-4 py-2 text-xs font-bold rounded-xl transition-all ${
            activeSegment === 'channels' 
              ? 'bg-blue-50 text-blue-600 dark:bg-blue-950/20 dark:text-blue-400 font-extrabold' 
              : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
          }`}
        >
          Media Channel Allocation
        </button>
      </div>

      {/* Grid overview values */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
        <div className="bg-white dark:bg-slate-800 p-4 border rounded-2xl border-slate-200/60 dark:border-slate-800 shadow-sm text-xs">
          <span className="text-4xs uppercase tracking-widest text-slate-400 dark:text-slate-500 font-bold block">Aggregated Media Portfolio</span>
          <p className="text-lg font-black text-slate-800 dark:text-slate-100 mt-1">${sumBudgets.toLocaleString()}</p>
          <span className="text-3xs text-slate-400 block mt-2">Allocated across {totalCampaigns} active campaigns</span>
        </div>
        
        <div className="bg-white dark:bg-slate-800 p-4 border rounded-2xl border-slate-200/60 dark:border-slate-800 shadow-sm text-xs">
          <span className="text-4xs uppercase tracking-widest text-slate-400 dark:text-slate-500 font-bold block">Actual Capital Burned</span>
          <p className="text-lg font-black text-indigo-501 dark:text-indigo-400 mt-1">${sumSpent.toLocaleString()}</p>
          <span className="text-3xs text-slate-400 block mt-2">Spend burndown ratio: {Math.round((sumSpent / sumBudgets)*100)}%</span>
        </div>

        <div className="bg-white dark:bg-slate-800 p-4 border rounded-2xl border-slate-200/60 dark:border-slate-800 shadow-sm text-xs">
          <span className="text-4xs uppercase tracking-widest text-slate-400 dark:text-slate-500 font-bold block">Estimated CTR Pacing</span>
          <p className="text-lg font-black text-rose-500 mt-1">{averageCTR}%</p>
          <span className="text-3xs text-slate-400 block mt-2">Click-to-impression capability rating</span>
        </div>

        <div className="bg-white dark:bg-slate-800 p-4 border rounded-2xl border-slate-200/60 dark:border-slate-800 shadow-sm text-xs">
          <span className="text-4xs uppercase tracking-widest text-slate-400 dark:text-slate-500 font-bold block">SQL Capture conversion</span>
          <p className="text-lg font-black text-emerald-500 mt-1">11.45%</p>
          <span className="text-3xs text-slate-400 block mt-2">Form-completing lead registrations</span>
        </div>
      </div>

      {/* Main Graph Panels depends on sub-tab choice */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200/60 dark:border-slate-800 shadow-sm transition-all duration-300">
        
        {activeSegment === 'exec' && (
          <div className="space-y-6">
            <div className="flex items-start justify-between border-b border-slate-100 dark:border-slate-700 pb-4">
              <div>
                <h3 className="text-xs font-extrabold uppercase tracking-widest text-slate-404">Executive Business Performance</h3>
                <span className="text-2xs text-slate-400 dark:text-slate-500">Continuous billing progression tracking</span>
              </div>
              <TrendingUp className="w-4 h-4 text-blue-500" />
            </div>

            {/* Simulated Line representation */}
            <div className="w-full h-80">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={campaigns.slice(0, 12)} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" className="dark:stroke-slate-800" />
                  <XAxis dataKey="clientName" stroke="#94A3B8" fontSize={8} tickLine={false} />
                  <YAxis stroke="#94A3B8" fontSize={9} tickLine={false} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1E293B', borderRadius: '12px', border: 'none', color: '#F8FAFC' }}
                  />
                  <Legend wrapperStyle={{ fontSize: '10px', fontWeight: 'bold' }} />
                  <Line type="monotone" dataKey="budget" stroke="#2563EB" strokeWidth={2} name="Assigned budget" />
                  <Line type="monotone" dataKey="spent" stroke="#10b981" strokeWidth={2} name="Total spent" />
                </LineChart>
              </ResponsiveContainer>
            </div>
            
            <div className="flex items-start space-x-2 bg-blue-50 dark:bg-slate-800 p-3.5 rounded-xl text-3xs border border-blue-150 dark:border-slate-700 font-semibold leading-relaxed">
              <Info className="w-4.5 h-4.5 text-blue-500 shrink-0 mt-0.5" />
              <p className="text-slate-655 dark:text-slate-400">
                **AI Diagnostic Recommendation**: Multiple accounts are maintaining zero media spend because of delayed design assets uploads. Schedule a collaborative creative layout wireframe session with Team member **Emily Thorne** immediately to unlock these delayed budgets.
              </p>
            </div>
          </div>
        )}

        {timeRange && activeSegment === 'traffic' && (
          <div className="space-y-6">
            <div className="flex items-start justify-between border-b border-slate-100 dark:border-slate-700 pb-4">
              <div>
                <h3 className="text-xs font-extrabold uppercase tracking-widest text-slate-404">Traffic Clicks vs Conversions</h3>
                <span className="text-2xs text-slate-400 dark:text-slate-500">Ratio tracking per individual campaigns</span>
              </div>
              <MousePointerClick className="w-4 h-4 text-emerald-500" />
            </div>

            <div className="w-full h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={conversionData} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" className="dark:stroke-slate-800" />
                  <XAxis dataKey="campaign" stroke="#94A3B8" fontSize={8} tickLine={false} />
                  <YAxis stroke="#94A3B8" fontSize={9} tickLine={false} />
                  <Tooltip contentStyle={{ backgroundColor: '#1E293B', borderRadius: '12px', border: 'none', color: '#F8FAFC' }} />
                  <Legend wrapperStyle={{ fontSize: '10px', fontWeight: 'bold' }} />
                  <Bar dataKey="clicks" fill="#6366f1" radius={[4, 4, 0, 0]} name="Ad Clicks" />
                  <Bar dataKey="conversions" fill="#10b981" radius={[4, 4, 0, 0]} name="Successful Conversions" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {activeSegment === 'leads' && (
          <div className="space-y-6">
            <div className="flex items-start justify-between border-b border-slate-100 dark:border-slate-700 pb-4">
              <div>
                <h3 className="text-xs font-extrabold uppercase tracking-widest text-slate-404">Lead Pipelines Value Distribution</h3>
                <span className="text-2xs text-slate-400 dark:text-slate-500">Sum value of prospects grouped by Kanban column tiers (in $Thousands)</span>
              </div>
              <Activity className="w-4 h-4 text-pink-500" />
            </div>

            <div className="w-full h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={leadChartData} layout="vertical" margin={{ top: 5, right: 10, left: 10, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#E2E8F0" className="dark:stroke-slate-800" />
                  <XAxis type="number" stroke="#94A3B8" fontSize={9} tickLine={false} tickFormatter={(v)=>`$${v}k`} />
                  <YAxis dataKey="stage" type="category" stroke="#94A3B8" fontSize={8} tickLine={false} />
                  <Tooltip contentStyle={{ backgroundColor: '#1E293B', borderRadius: '12px', border: 'none', color: '#F8FAFC' }} />
                  <Legend wrapperStyle={{ fontSize: '10px', fontWeight: 'bold' }} />
                  <Bar dataKey="value" fill="#ec4899" radius={[0, 4, 4, 0]} name="Deal Value Potential ($k)" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {activeSegment === 'channels' && (
          <div className="space-y-6">
            <div className="flex items-start justify-between border-b border-slate-100 dark:border-slate-755 pb-4">
              <div>
                <h3 className="text-xs font-extrabold uppercase tracking-widest text-slate-404">Channel Distribution Weighting</h3>
                <span className="text-2xs text-slate-400 dark:text-slate-500">Capital allocations split across active strategic domains</span>
              </div>
              <PieIcon className="w-4 h-4 text-purple-500" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
              <div className="w-full h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={pieData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={95}
                      paddingAngle={4}
                      dataKey="value"
                    >
                      {pieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(v: number)=>[ `$${v.toLocaleString()}`, 'Total Allotted']}/>
                  </PieChart>
                </ResponsiveContainer>
              </div>

              {/* Legends details list */}
              <div className="space-y-3.5">
                {pieData.map((entry, i) => {
                  const percentage = Math.round((entry.value / sumBudgets) * 100);
                  return (
                    <div key={entry.name} className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800 rounded-xl">
                      <div className="flex items-center space-x-2.5 text-xs text-slate-700 dark:text-slate-200">
                        <span className="w-3 h-3 rounded-full inline-block shrink-0" style={{ backgroundColor: COLORS[i % COLORS.length] }} />
                        <span className="font-bold">{entry.name}</span>
                      </div>
                      <div className="text-right text-xs">
                        <span className="font-black text-slate-800 dark:text-slate-100 block">${entry.value.toLocaleString()}</span>
                        <span className="text-3xs text-slate-400 font-bold mt-0.5 block">{percentage}% weight ratio</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

      </div>

    </div>
  );
}
