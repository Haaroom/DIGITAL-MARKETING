/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useStore } from '../../store';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Plus, 
  Search, 
  Filter, 
  Percent, 
  Target, 
  Tv, 
  Calendar, 
  DollarSign, 
  MousePointerClick, 
  Sparkles, 
  TrendingUp, 
  ArrowLeft,
  X,
  Megaphone,
  Briefcase
} from 'lucide-react';

export default function CampaignsView() {
  const { 
    campaigns, 
    clients, 
    addCampaign, 
    updateCampaign, 
    selectedCampaignId, 
    setSelectedCampaignId,
    isCreateCampaignOpen,
    setCreateCampaignOpen,
    globalSearchQuery
  } = useStore();

  // Search & Filters state
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [pageNum, setPageNum] = useState(1);

  // Form Creation state
  const [formName, setFormName] = useState('');
  const [formClientId, setFormClientId] = useState('');
  const [formType, setFormType] = useState<any>('PPC');
  const [formBudget, setFormBudget] = useState(15000);
  const [formObjective, setFormObjective] = useState('');
  const [formAudience, setFormAudience] = useState('');

  const effectiveSearch = (searchTerm || globalSearchQuery).toLowerCase();

  // Form submission
  const handleCreateCampaignSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName || !formClientId) return;
    const client = clients.find(c => c.id === formClientId);
    if (!client) return;

    addCampaign({
      name: formName,
      clientId: client.id,
      clientName: client.name,
      type: formType,
      status: 'Active',
      budget: Number(formBudget),
      spent: 0,
      startDate: new Date().toISOString().split('T')[0],
      endDate: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], // 90 days out
      objective: formObjective || 'Drive high quality traffic and qualified conversions.',
      roas: formType === 'SEO' || formType === 'Email' ? 0 : 3.5,
      conversions: 0,
      impressions: 0,
      clicks: 0,
      ctr: 0,
      targetAudience: formAudience || 'Corporate Decision Makers, Purchasing Agents',
      channels: [formType, 'Social Media'],
      progress: 0
    });

    setFormName('');
    setFormClientId('');
    setFormObjective('');
    setFormAudience('');
    setCreateCampaignOpen(false);
  };

  // Processing listing
  const filteredCampaigns = campaigns.filter(c => {
    const matchesSearch = c.name.toLowerCase().includes(effectiveSearch) || 
                          c.clientName.toLowerCase().includes(effectiveSearch) ||
                          c.type.toLowerCase().includes(effectiveSearch);
    const matchesStatus = statusFilter === 'all' || c.status === statusFilter;
    const matchesType = typeFilter === 'all' || c.type === typeFilter;
    return matchesSearch && matchesStatus && matchesType;
  });

  const PAGE_SIZE = 8;
  const totalPages = Math.ceil(filteredCampaigns.length / PAGE_SIZE) || 1;
  const paginatedCampaigns = filteredCampaigns.slice((pageNum - 1) * PAGE_SIZE, pageNum * PAGE_SIZE);

  const selectedCampaign = campaigns.find(c => c.id === selectedCampaignId) || null;

  const getCampaignIconType = (type: string) => {
    switch (type) {
      case 'PPC': return 'bg-amber-500';
      case 'SEO': return 'bg-blue-500';
      case 'Social': return 'bg-purple-500';
      case 'Email': return 'bg-emerald-500';
      case 'Content': return 'bg-pink-500';
      default: return 'bg-indigo-505';
    }
  };

  return (
    <div className="space-y-6">

      {selectedCampaign ? (
        
        /* Campaign Focus View */
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          {/* Back link */}
          <button 
            id="btn-back-to-campaigns"
            onClick={() => setSelectedCampaignId(null)}
            className="inline-flex items-center space-x-2 text-sm font-semibold text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Campaign Hub</span>
          </button>

          {/* Banner overview layout */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200/60 dark:border-slate-800 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-center space-x-4">
              <span className={`w-14 h-14 rounded-2xl ${getCampaignIconType(selectedCampaign.type)} flex items-center justify-center text-white text-xl font-bold`}>
                <Megaphone className="w-6 h-6" />
              </span>
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">{selectedCampaign.name}</h3>
                <div className="flex items-center space-x-2.5 mt-1 text-xs text-slate-400 dark:text-slate-500 font-semibold">
                  <span className="text-blue-600 dark:text-blue-400 font-bold hover:underline select-none">Under Client {selectedCampaign.clientName}</span>
                  <span>•</span>
                  <span>Domain: {selectedCampaign.type}</span>
                </div>
              </div>
            </div>

            {/* Quick State adjustments */}
            <div className="flex space-x-2.5">
              {selectedCampaign.status === 'Active' ? (
                <button
                  id="btn-pause-campaign"
                  onClick={() => updateCampaign(selectedCampaign.id, { status: 'Paused' })}
                  className="px-4 py-2 text-xs font-bold bg-amber-50 text-amber-700 hover:bg-amber-100 border border-amber-200 rounded-xl transition-colors cursor-pointer"
                >
                  Pause Campaign
                </button>
              ) : (
                <button
                  id="btn-resume-campaign"
                  onClick={() => updateCampaign(selectedCampaign.id, { status: 'Active' })}
                  className="px-4 py-2 text-xs font-bold bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200 rounded-xl transition-colors cursor-pointer"
                >
                  Resume Campaign
                </button>
              )}
              {selectedCampaign.status !== 'Completed' && (
                <button
                  id="btn-complete-campaign"
                  onClick={() => updateCampaign(selectedCampaign.id, { status: 'Completed', progress: 100 })}
                  className="px-4 py-2 text-xs font-bold bg-blue-50 text-blue-700 hover:bg-blue-101 border border-blue-200 rounded-xl transition-colors cursor-pointer"
                >
                  Mark Completed
                </button>
              )}
            </div>
          </div>

          {/* Performance Data Counters */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5">
            <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-200/60 dark:border-slate-800 shadow-sm">
              <span className="text-3xs text-slate-400 dark:text-slate-500 font-bold uppercase tracking-wider block">Campaign Budget</span>
              <p className="text-base font-black text-slate-800 dark:text-slate-100 mt-1">${selectedCampaign.budget.toLocaleString()}</p>
              <div className="mt-2 text-3xs text-slate-400 font-bold">Spent to date: ${(selectedCampaign.spent).toLocaleString()}</div>
            </div>

            <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-200/60 dark:border-slate-800 shadow-sm">
              <span className="text-3xs text-slate-400 dark:text-slate-500 font-bold uppercase tracking-wider block">Return on Ad spend</span>
              <p className="text-base font-black text-blue-600 dark:text-blue-450 mt-1">{selectedCampaign.roas > 0 ? `${selectedCampaign.roas}x` : 'SEO (Organic)'}</p>
              <div className="mt-2 text-3xs text-slate-400 font-bold">Target portfolio ratio</div>
            </div>

            <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-200/60 dark:border-slate-800 shadow-sm">
              <span className="text-3xs text-slate-400 dark:text-slate-500 font-bold uppercase tracking-wider block">Conversions</span>
              <p className="text-base font-black text-emerald-500 mt-1">{selectedCampaign.conversions.toLocaleString()}</p>
              <div className="mt-2 text-3xs text-slate-400 font-bold">Leads & registration logs</div>
            </div>

            <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-200/60 dark:border-slate-800 shadow-sm">
              <span className="text-3xs text-slate-400 dark:text-slate-500 font-bold uppercase tracking-wider block">Absolute Clicks</span>
              <p className="text-base font-black text-indigo-500 mt-1">{selectedCampaign.clicks.toLocaleString()}</p>
              <div className="mt-2 text-3xs text-slate-400 font-bold">Impressions: {selectedCampaign.impressions.toLocaleString()}</div>
            </div>

            <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-200/60 dark:border-slate-800 shadow-sm">
              <span className="text-3xs text-slate-400 dark:text-slate-500 font-bold uppercase tracking-wider block">Click-thru Rate</span>
              <p className="text-base font-black text-rose-500 mt-1">{selectedCampaign.ctr}%</p>
              <div className="mt-2 text-3xs text-slate-400 font-bold">Click viability efficiency</div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Objective Specs */}
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200/60 dark:border-slate-800 shadow-sm space-y-4">
                <h4 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest border-b border-slate-100 dark:border-slate-700/60 pb-2">Campaign Core Objective</h4>
                <div className="flex items-start space-x-3 text-xs leading-relaxed text-slate-600 dark:text-slate-400 bg-slate-50 dark:bg-slate-800 p-4 rounded-xl">
                  <Target className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-slate-800 dark:text-slate-150">Strategic Mandate:</p>
                    <p className="mt-1">{selectedCampaign.objective}</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3 text-xs leading-relaxed text-slate-600 dark:text-slate-400 bg-slate-50 dark:bg-slate-800 p-4 rounded-xl">
                  <Percent className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-slate-800 dark:text-slate-150">Target Demography Auditing:</p>
                    <p className="mt-1">{selectedCampaign.targetAudience}</p>
                  </div>
                </div>
              </div>

              {/* Marketing media assets list */}
              <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200/60 dark:border-slate-800 shadow-sm space-y-4">
                <h4 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest border-b border-slate-100 dark:border-slate-700/60 pb-2">Design Media Materials Accompanying</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-3 border border-slate-100 dark:border-slate-700 rounded-xl flex items-center space-x-3 text-xs bg-slate-50/50 dark:bg-slate-800/10 hover:border-blue-500 transition-colors">
                    <Tv className="w-4 h-4 text-pink-500" />
                    <div>
                      <p className="font-bold text-slate-800 dark:text-slate-200">Creative_Deck_Autumn_V2.pdf</p>
                      <span className="text-3xs text-slate-400">12.4 MB • Marketing asset</span>
                    </div>
                  </div>
                  <div className="p-3 border border-slate-100 dark:border-slate-700 rounded-xl flex items-center space-x-3 text-xs bg-slate-50/50 dark:bg-slate-800/10 hover:border-blue-500 transition-colors">
                    <MousePointerClick className="w-4 h-4 text-emerald-500" />
                    <div>
                      <p className="font-bold text-slate-800 dark:text-slate-200">Retargeting_Carousels.zip</p>
                      <span className="text-3xs text-slate-400">45.8 MB • Interactive assets</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Campaign Spend pacing tracking */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200/60 dark:border-slate-800 shadow-sm space-y-4">
              <h4 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest border-b border-slate-100 dark:border-slate-700/60 pb-2">Allotted Spend Pacing</h4>
              
              <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl border border-slate-150 dark:border-slate-700/65">
                <div className="flex justify-between text-xs font-bold mb-2">
                  <span className="text-slate-500">Spend Burndown Ratio</span>
                  <span className="text-blue-600 dark:text-blue-450">{Math.round((selectedCampaign.spent / selectedCampaign.budget) * 100)}%</span>
                </div>
                <div className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-blue-600 rounded-full" 
                    style={{ width: `${Math.round((selectedCampaign.spent / selectedCampaign.budget) * 100)}%` }}
                  />
                </div>
                <div className="flex justify-between text-3xs text-slate-400 font-semibold mt-3">
                  <span>Burned: ${selectedCampaign.spent.toLocaleString()}</span>
                  <span>Allotted: ${selectedCampaign.budget.toLocaleString()}</span>
                </div>
              </div>

              {/* Progress Tracker toward completions */}
              <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl border border-slate-150 dark:border-slate-700/65">
                <div className="flex justify-between text-xs font-bold mb-2">
                  <span className="text-slate-500">Timeframe Progress</span>
                  <span className="text-indigo-600 dark:text-indigo-405">{selectedCampaign.progress}%</span>
                </div>
                <div className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-indigo-500 rounded-full" 
                    style={{ width: `${selectedCampaign.progress}%` }}
                  />
                </div>
                <div className="flex justify-between text-3xs text-slate-400 font-semibold mt-3">
                  <span>Initiated: {selectedCampaign.startDate}</span>
                  <span>End Goal: {selectedCampaign.endDate}</span>
                </div>
              </div>
            </div>

          </div>

        </motion.div>

      ) : (

        /* Listing Dashboard grid */
        <div className="space-y-6">
          
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 tracking-tight">Campaign Hub Console</h2>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Monitor live budget usage, campaign burndowns, exact CTR thresholds, and portfolio conversion targets.
              </p>
            </div>
            <button
              id="btn-trigger-add-campaign-modal"
              onClick={() => setCreateCampaignOpen(true)}
              className="flex items-center space-x-1.5 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold shadow-md shadow-blue-600/10 active:scale-97 cursor-pointer self-start animate-fade-in"
            >
              <Plus className="w-4.5 h-4.5" />
              <span>Launch Campaign</span>
            </button>
          </div>

          {/* Search, Filter bar */}
          <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200/60 dark:border-slate-800 shadow-sm flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="relative w-full md:max-w-xs">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center">
                <Search className="w-4 h-4 text-slate-400 dark:text-slate-500" />
              </span>
              <input 
                id="campaign-local-search"
                type="text" 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search campaigns..."
                className="w-full bg-slate-50 dark:bg-slate-900 text-slate-808 dark:text-slate-100 pl-9 pr-3 py-2 rounded-xl border-none focus:outline-none focus:ring-2 focus:ring-blue-500/50 text-xs transition-all placeholder-slate-400 dark:placeholder-slate-500"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
              <div className="flex items-center space-x-2 text-xs font-bold text-slate-600 dark:text-slate-400">
                <Filter className="w-3.5 h-3.5 text-slate-400" />
                <span>Filters:</span>
              </div>

              <select
                id="campaign-type-filter"
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="bg-slate-50 dark:bg-slate-800 border-none rounded-xl text-xs font-bold text-slate-700 dark:text-slate-200 py-2 px-3 focus:outline-none cursor-pointer"
              >
                <option value="all">All Channels</option>
                <option value="PPC">PPC (Google/Meta)</option>
                <option value="SEO">Organic SEO</option>
                <option value="Social">Social Network</option>
                <option value="Email">Email Nurture</option>
                <option value="Content">Leadership Content</option>
              </select>

              <select
                id="campaign-status-filter"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="bg-slate-50 dark:bg-slate-800 border-none rounded-xl text-xs font-bold text-slate-700 dark:text-slate-200 py-2 px-3 focus:outline-none cursor-pointer"
              >
                <option value="all">All Campaign Statuses</option>
                <option value="Active">Active Running</option>
                <option value="Paused">Paused / Draft</option>
                <option value="Completed">Completed Records</option>
              </select>
            </div>
          </div>

          {/* Grid Cards of Campaigns */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {paginatedCampaigns.map((cam, i) => {
              const spendPercentage = Math.round((cam.spent / cam.budget) * 100) || 0;
              return (
                <motion.div
                  id={`camp-card-${cam.id}`}
                  key={cam.id}
                  initial={{ opacity: 0, scale: 0.96 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.2, delay: i * 0.04 }}
                  whileHover={{ y: -4, scale: 1.02 }}
                  onClick={() => setSelectedCampaignId(cam.id)}
                  className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200/60 dark:border-slate-800 shadow-sm flex flex-col justify-between cursor-pointer group"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className={`px-2 py-0.5 rounded-full text-4xs font-black uppercase tracking-wider ${
                        cam.status === 'Active' ? 'bg-green-100 text-green-800 dark:bg-green-950/20 dark:text-emerald-400' :
                        cam.status === 'Paused' ? 'bg-amber-100 text-amber-800 dark:bg-amber-950/20 dark:text-amber-400' :
                        cam.status === 'Completed' ? 'bg-blue-105 text-blue-800 dark:bg-blue-950/20 dark:text-blue-400' :
                        'bg-slate-100 text-slate-700 dark:bg-slate-700/50'
                      }`}>
                        {cam.status}
                      </span>
                      <span className="text-3xs text-slate-400 font-extrabold uppercase tracking-wide">{cam.type}</span>
                    </div>

                    <h4 className="text-xs font-extrabold text-slate-800 dark:text-slate-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors mt-3 line-clamp-2 leading-snug">
                      {cam.name}
                    </h4>

                    <span className="text-4xs font-bold text-slate-400 hover:underline mt-1.5 inline-block select-none truncate max-w-full">
                      Client: {cam.clientName}
                    </span>
                  </div>

                  <div className="mt-4 border-t border-slate-100 dark:border-slate-700/70 pt-3 space-y-3">
                    {/* Budget progress bar */}
                    <div>
                      <div className="flex justify-between text-3xs font-extrabold text-slate-400 dark:text-slate-500 mb-1">
                        <span>Spend Track</span>
                        <span>{spendPercentage}%</span>
                      </div>
                      <div className="w-full h-1 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-blue-600 rounded-full" 
                          style={{ width: `${spendPercentage}%` }}
                        />
                      </div>
                    </div>

                    {/* Simple summary numbers */}
                    <div className="flex justify-between items-center text-xs">
                      <div>
                        <span className="text-4xs text-slate-400 font-bold block uppercase tracking-wider">Campaign Cost</span>
                        <span className="font-extrabold text-slate-755 dark:text-slate-200">${cam.budget.toLocaleString()}</span>
                      </div>
                      <div className="text-right">
                        <span className="text-4xs text-slate-400 font-bold block uppercase tracking-wider">Metrics Peak</span>
                        <span className="font-extrabold text-emerald-500">{cam.roas > 0 ? `${cam.roas}x ROAS` : 'SEO High Content'}</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Empty search layout */}
          {filteredCampaigns.length === 0 && (
            <div className="text-center p-12 text-slate-400 dark:text-slate-500 bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-700">
              <Briefcase className="w-12 h-12 mx-auto opacity-30 mb-2" />
              <h4 className="text-sm font-bold">No Campaign Matrix Found</h4>
              <p className="text-xs mt-1">Adjust filters or register new campaigns above.</p>
            </div>
          )}

          {/* simple paginator */}
          {totalPages > 1 && (
            <div className="flex justify-between items-center bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200/60 dark:border-slate-800 shadow-sm text-xs text-slate-500 dark:text-slate-400">
              <span>Showing accounts {(pageNum - 1)*PAGE_SIZE + 1} to {Math.min(pageNum*PAGE_SIZE, filteredCampaigns.length)} of {filteredCampaigns.length} campaigns</span>
              <div className="flex space-x-2">
                <button
                  disabled={pageNum === 1}
                  onClick={() => setPageNum(p => Math.max(p - 1, 1))}
                  className="px-3.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-bold disabled:opacity-40 cursor-pointer"
                >
                  Previous
                </button>
                <button
                  disabled={pageNum === totalPages}
                  onClick={() => setPageNum(p => Math.min(p + 1, totalPages))}
                  className="px-3.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-bold disabled:opacity-40 cursor-pointer"
                >
                  Next
                </button>
              </div>
            </div>
          )}

        </div>
      )}

      {/* Creation Modal */}
      <AnimatePresence>
        {isCreateCampaignOpen && (
          <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setCreateCampaignOpen(false)}
              className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs" 
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative bg-white dark:bg-slate-900 rounded-3xl max-w-lg w-full border border-slate-100 dark:border-slate-700 p-6 shadow-2xl z-50 overflow-hidden"
            >
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-700 pb-3 mb-4">
                <h3 className="text-sm font-extrabold text-slate-800 dark:text-slate-100 tracking-wider uppercase">Configure Campaign Hub</h3>
                <button 
                  onClick={() => setCreateCampaignOpen(false)}
                  className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleCreateCampaignSubmit} className="space-y-4 text-xs">
                <div>
                  <label className="block text-2xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-1.5">Campaign Name</label>
                  <input 
                    type="text" 
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    placeholder="e.g. Meta Lead Generation - Phase Q3"
                    required
                    className="w-full bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 mt-1 font-semibold"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-2xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-1.5">Corporate Client Assignment</label>
                    <select
                      value={formClientId}
                      onChange={(e) => setFormClientId(e.target.value)}
                      required
                      className="w-full bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 font-semibold"
                    >
                      <option value="">Select Corporate Client...</option>
                      {clients.map(c => (
                        <option key={c.id} value={c.id}>{c.name}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-2xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-1.5">Media Channel Domain</label>
                    <select
                      value={formType}
                      onChange={(e) => setFormType(e.target.value as any)}
                      className="w-full bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 font-semibold"
                    >
                      <option value="PPC">PPC (Google/Meta Search)</option>
                      <option value="SEO">Organic SEO Search Boost</option>
                      <option value="Social">Social Network Outreach</option>
                      <option value="Email">Email Lifecycle Automation</option>
                      <option value="Content">Leadership Content Writeups</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-2xs font-bold uppercase tracking-wider text-slate-455 dark:text-slate-500 mb-1.5">Allocated Media Budget</label>
                    <div className="relative mt-1">
                      <span className="absolute inset-y-0 left-3 flex items-center text-slate-400 font-bold">$</span>
                      <input 
                        type="number" 
                        value={formBudget}
                        onChange={(e) => setFormBudget(Number(e.target.value))}
                        className="w-full bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100 pl-7 pr-3 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 font-semibold"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-2xs font-bold uppercase tracking-wider text-slate-455 dark:text-slate-500 mb-1.5">Target Audience Segment</label>
                    <input 
                      type="text" 
                      value={formAudience}
                      onChange={(e) => setFormAudience(e.target.value)}
                      placeholder="e.g. CMOs, Directors of Ops"
                      className="w-full bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 font-semibold"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-2xs font-bold uppercase tracking-wider text-slate-455 dark:text-slate-500 mb-1.5">Primary Core Objective</label>
                  <textarea 
                    value={formObjective}
                    onChange={(e) => setFormObjective(e.target.value)}
                    placeholder="Describe specific goal metrics (e.g. Increase qualified signups by 25%)..."
                    rows={3}
                    className="w-full bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 font-semibold"
                  />
                </div>

                <div className="pt-4 flex justify-end space-x-2">
                  <button 
                    type="button"
                    onClick={() => setCreateCampaignOpen(false)}
                    className="px-4 py-2 text-slate-500 dark:text-slate-400 hover:text-slate-700 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 rounded-lg font-bold"
                  >
                    Cancel Action
                  </button>
                  <button 
                    type="submit"
                    className="px-5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-bold transition-all cursor-pointer"
                  >
                    Launch Campaign
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
