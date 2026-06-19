/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useStore } from '../../store';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, 
  Filter, 
  ArrowUpDown, 
  Plus, 
  Heart, 
  Mail, 
  Phone, 
  Calendar, 
  DollarSign, 
  ChevronRight, 
  FileText, 
  Activity, 
  Upload, 
  ArrowLeft,
  X,
  Compass,
  FileCheck2
} from 'lucide-react';
import { Document } from '../../types';

export default function ClientsView() {
  const { 
    clients, 
    campaigns,
    addClient,
    selectedClientId, 
    setSelectedClientId, 
    addNoteToClient,
    addDocToClient,
    isCreateClientOpen,
    setCreateClientOpen,
    globalSearchQuery
  } = useStore();

  // Search & Filter state
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [industryFilter, setIndustryFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'name' | 'value' | 'health'>('name');
  const [pageNum, setPageNum] = useState(1);

  // Note entry
  const [newNoteText, setNewNoteText] = useState('');

  // Dropdown options
  const industries = Array.from(new Set(clients.map(c => c.industry)));

  // Combine global query from topbar and local search
  const effectiveSearch = (searchTerm || globalSearchQuery).toLowerCase();

  // Handle client creations state
  const [formName, setFormName] = useState('');
  const [formIndustry, setFormIndustry] = useState('Software & SaaS');
  const [formMRR, setFormMRR] = useState(10000);
  const [formContactName, setFormContactName] = useState('');
  const [formContactEmail, setFormContactEmail] = useState('');
  const [formContactPhone, setFormContactPhone] = useState('');

  const handleCreateClientSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName) return;
    addClient({
      name: formName,
      industry: formIndustry,
      logo: `https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=100&h=100&fit=crop&q=80`,
      healthScore: 100,
      status: 'Onboarding',
      mrr: Number(formMRR),
      contractValue: Number(formMRR) * 12,
      contactName: formContactName || 'Pending Assignment',
      contactEmail: formContactEmail || 'notassigned@marketflow.com',
      contactPhone: formContactPhone || '+1 (555) 000-0000',
      startDate: new Date().toISOString().split('T')[0],
      campaignCount: 0
    });
    setFormName('');
    setFormContactName('');
    setFormContactEmail('');
    setFormContactPhone('');
    setCreateClientOpen(false);
  };

  // Process mapping
  const filteredClients = clients.filter(c => {
    const matchesSearch = c.name.toLowerCase().includes(effectiveSearch) || 
                          c.contactName.toLowerCase().includes(effectiveSearch) ||
                          c.industry.toLowerCase().includes(effectiveSearch);
    const matchesStatus = statusFilter === 'all' || c.status === statusFilter;
    const matchesIndustry = industryFilter === 'all' || c.industry === industryFilter;
    return matchesSearch && matchesStatus && matchesIndustry;
  });

  const sortedClients = [...filteredClients].sort((a, b) => {
    if (sortBy === 'name') return a.name.localeCompare(b.name);
    if (sortBy === 'value') return b.contractValue - a.contractValue;
    if (sortBy === 'health') return b.healthScore - a.healthScore;
    return 0;
  });

  const PAGE_SIZE = 10;
  const totalPages = Math.ceil(sortedClients.length / PAGE_SIZE) || 1;
  const paginatedClients = sortedClients.slice((pageNum - 1) * PAGE_SIZE, pageNum * PAGE_SIZE);

  // Active Detail selection
  const selectedClient = clients.find(c => c.id === selectedClientId) || null;

  // Find related campaigns for the selected clients review path
  const relatedCampaigns = selectedClient 
    ? campaigns.filter(cam => cam.clientId === selectedClient.id)
    : [];

  const handleAddNewNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNoteText.trim() || !selectedClient) return;
    addNoteToClient(selectedClient.id, 'Sarah Jenkins (Account Lead)', newNoteText.trim());
    setNewNoteText('');
  };

  const handleMockDocUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !selectedClient) return;
    const newDoc: Document = {
      id: `doc-${Date.now()}`,
      name: file.name,
      size: `${(file.size / (1024 * 1024)).toFixed(1)} MB`,
      uploadedAt: new Date().toISOString().split('T')[0],
      type: file.name.split('.').pop() || 'pdf'
    };
    addDocToClient(selectedClient.id, newDoc);
  };

  return (
    <div className="space-y-6">
      
      {/* Detail Overlay View or Core Index List */}
      {selectedClient ? (
        
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-6"
        >
          {/* Back Navigation Bar */}
          <button 
            id="btn-back-to-directory"
            onClick={() => setSelectedClientId(null)}
            className="inline-flex items-center space-x-2 text-sm font-semibold text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Client Directory</span>
          </button>

          {/* Profile Header Grid Banner */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200/60 dark:border-slate-800 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="flex items-center space-x-4">
              <span className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-blue-500 to-indigo-600 flex items-center justify-center text-white text-2xl font-black shadow-lg shadow-blue-500/20">
                {selectedClient.name.split(' ').map(n=>n[0]).join('')}
              </span>
              <div>
                <div className="flex items-center space-x-2.5">
                  <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100">{selectedClient.name}</h3>
                  <span className={`px-2.5 py-0.5 rounded-full text-3xs font-extrabold uppercase tracking-wider ${
                    selectedClient.status === 'Active' ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/20 dark:text-emerald-400' :
                    selectedClient.status === 'Onboarding' ? 'bg-blue-100 text-blue-800 dark:bg-blue-950/20 dark:text-blue-400' :
                    selectedClient.status === 'Paused' ? 'bg-amber-100 text-amber-800 dark:bg-amber-950/20 dark:text-amber-400' :
                    'bg-slate-100 text-slate-800 dark:bg-slate-700/50 dark:text-slate-400'
                  }`}>
                    {selectedClient.status}
                  </span>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center mt-1">
                  <Compass className="w-3.5 h-3.5 mr-1.5 text-slate-400" />
                  {selectedClient.industry}
                </p>
              </div>
            </div>

            {/* Health Score and Financial Highlights */}
            <div className="flex flex-wrap gap-6 items-center border-t lg:border-t-0 border-slate-100 dark:border-slate-700 pt-4 lg:pt-0">
              <div className="text-center bg-slate-50 dark:bg-slate-800 p-3.5 rounded-2xl">
                <div className="flex items-center space-x-1.5 justify-center">
                  <Heart className={`w-4 h-4 ${selectedClient.healthScore > 85 ? 'text-emerald-500 animate-pulse' : 'text-amber-500'}`} />
                  <span className="text-base font-black text-slate-900 dark:text-slate-100">{selectedClient.healthScore}%</span>
                </div>
                <span className="text-3xs text-slate-400 dark:text-slate-500 font-extrabold uppercase tracking-widest mt-0.5 block">Health Gauge</span>
              </div>

              <div className="text-center bg-slate-50 dark:bg-slate-800 p-3.5 rounded-2xl min-w-32">
                <span className="text-base font-black text-slate-900 dark:text-slate-100">${selectedClient.mrr.toLocaleString()}</span>
                <span className="text-3xs text-slate-400 dark:text-slate-500 font-extrabold uppercase tracking-widest mt-0.5 block">Monthly MRR</span>
              </div>

              <div className="text-center bg-slate-100 dark:bg-slate-700 p-3.5 rounded-2xl min-w-36">
                <span className="text-base font-black text-blue-600 dark:text-blue-450">${selectedClient.contractValue.toLocaleString()}</span>
                <span className="text-3xs text-slate-400 dark:text-slate-500 font-extrabold uppercase tracking-widest mt-0.5 block">Contract Value</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Left Column: Client metadata details */}
            <div className="space-y-6">
              
              {/* Primary Contact details */}
              <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200/60 dark:border-slate-800 shadow-sm space-y-4">
                <h4 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest border-b border-slate-100 dark:border-slate-700/60 pb-2">Primary Stakeholder</h4>
                <p className="text-sm font-bold text-slate-800 dark:text-slate-100">{selectedClient.contactName}</p>
                
                <div className="space-y-2 text-xs text-slate-500 dark:text-slate-400">
                  <div className="flex items-center space-x-2.5">
                    <Mail className="w-4 h-4 text-slate-400 shrink-0" />
                    <span className="truncate">{selectedClient.contactEmail}</span>
                  </div>
                  <div className="flex items-center space-x-2.5 mt-1">
                    <Phone className="w-4 h-4 text-slate-400 shrink-0" />
                    <span>{selectedClient.contactPhone}</span>
                  </div>
                  <div className="flex items-center space-x-2.5 mt-1">
                    <Calendar className="w-4 h-4 text-slate-400 shrink-0" />
                    <span>Onboarded: {selectedClient.startDate}</span>
                  </div>
                </div>
              </div>

              {/* Campaign History section */}
              <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200/60 dark:border-slate-800 shadow-sm space-y-4">
                <h4 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest border-b border-slate-100 dark:border-slate-700/60 pb-2">Campaign Logs ({relatedCampaigns.length})</h4>
                
                {relatedCampaigns.length === 0 ? (
                  <p className="text-xs text-slate-400 dark:text-slate-500 italic">No marketing campaigns active for this corporate group.</p>
                ) : (
                  <div className="space-y-3.5">
                    {relatedCampaigns.map(cam => (
                      <div key={cam.id} className="flex justify-between items-center bg-slate-50 dark:bg-slate-800 p-2.5 rounded-xl border border-slate-100 dark:border-slate-700/60">
                        <div className="min-w-0 pr-2">
                          <h5 className="text-xs font-extrabold text-slate-800 dark:text-slate-150 truncate leading-snug">{cam.name}</h5>
                          <span className="text-3xs text-slate-400 dark:text-slate-500 mt-0.5 block">{cam.type} • ROAS: {cam.roas > 0 ? `${cam.roas}x` : 'N/A (Organic)'}</span>
                        </div>
                        <span className={`px-2 py-0.5 rounded-full text-4xs font-black uppercase tracking-wider ${
                          cam.status === 'Active' ? 'bg-green-100 text-green-800 dark:bg-green-950/20' : 'bg-slate-100 text-slate-600 dark:bg-slate-700'
                        }`}>
                          {cam.status}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Uploaded Documents List */}
              <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200/60 dark:border-slate-800 shadow-sm space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-700/60 pb-2">
                  <h4 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">Client Documents</h4>
                  <label className="text-blue-600 dark:text-blue-400 transition-colors text-2xs cursor-pointer font-bold hover:underline flex items-center">
                    <Upload className="w-3.5 h-3.5 mr-1" />
                    <span>Upload Mock</span>
                    <input type="file" onChange={handleMockDocUpload} className="hidden" />
                  </label>
                </div>

                <div className="space-y-2">
                  {selectedClient.documents.map(doc => (
                    <div key={doc.id} className="flex items-center justify-between p-2 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl transition-colors">
                      <div className="flex items-center space-x-2.5 min-w-0">
                        <FileText className="w-4 h-4 text-slate-400 shrink-0" />
                        <span className="text-2xs text-slate-700 dark:text-slate-300 truncate font-semibold">{doc.name}</span>
                      </div>
                      <span className="text-3xs text-slate-400 font-semibold">{doc.size}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Middle and Right: Notes timeline & activity feed */}
            <div className="lg:col-span-2 space-y-6">
              
              {/* Activity Timeline notes component */}
              <div className="bg-white dark:bg-slate-900 rounded-md p-5 border border-slate-200/60 dark:border-slate-800 shadow-sm space-y-4">
                <h4 className="text-sm font-extrabold text-slate-800 dark:text-slate-100 tracking-wide uppercase">Operational Account Timeline</h4>
                
                {/* Note Insertion Form */}
                <form onSubmit={handleAddNewNote} className="flex gap-2 bg-slate-50 dark:bg-slate-800 p-2.5 rounded-xl border border-slate-150 dark:border-slate-700/60">
                  <input 
                    type="text" 
                    value={newNoteText}
                    onChange={(e) => setNewNoteText(e.target.value)}
                    placeholder="Append client notes or strategic feedback immediately..."
                    className="flex-1 bg-transparent border-none text-xs text-slate-800 dark:text-slate-100 focus:outline-none placeholder-slate-400 dark:placeholder-slate-500"
                  />
                  <button 
                    type="submit" 
                    className="px-3.5 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-all shrink-0 cursor-pointer"
                  >
                    Send File
                  </button>
                </form>

                {/* Timeline display */}
                <div className="relative pl-6 border-l-2 border-slate-100 dark:border-slate-700 py-2 space-y-6">
                  {selectedClient.notes.map(note => (
                    <div key={note.id} className="relative">
                      {/* Circle tracker */}
                      <span className="absolute -left-8.5 top-1 p-1 rounded-full bg-blue-105 border-2 border-white dark:border-slate-800 w-6.5 h-6.5 bg-blue-500 flex items-center justify-center text-white">
                        <FileCheck2 className="w-3 h-3" />
                      </span>
                      <div>
                        <div className="flex items-center space-x-2">
                          <span className="text-xs font-bold text-slate-800 dark:text-slate-150">{note.author}</span>
                          <span className="text-3xs text-slate-400 mt-0.5 font-medium">{note.date}</span>
                        </div>
                        <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed bg-slate-50 dark:bg-slate-800 p-3 rounded-2xl border border-slate-100 dark:border-slate-700/60">
                          {note.content}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Client Audit Activities log */}
              <div className="bg-white dark:bg-slate-900 rounded-xl p-5 border border-slate-200/60 dark:border-slate-800 shadow-sm space-y-4">
                <h4 className="text-sm font-extrabold text-slate-800 dark:text-slate-100 tracking-wide uppercase flex items-center">
                  <Activity className="w-4 h-4 text-emerald-500 mr-2" />
                  Recent Transaction Audit Logs
                </h4>
                <div className="divide-y divide-slate-100 dark:divide-slate-700">
                  {selectedClient.activities.map(act => (
                    <div key={act.id} className="py-3 flex justify-between text-xs font-semibold">
                      <div className="pr-4">
                        <p className="text-slate-800 dark:text-slate-150 font-bold">{act.action}</p>
                        <span className="text-3xs text-slate-400 dark:text-slate-400">Initiator: {act.user}</span>
                      </div>
                      <span className="text-3xs text-slate-400 font-bold self-center whitespace-nowrap">{act.date}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>

          </div>

        </motion.div>

      ) : (

        // Directory Index Grid
        <div className="space-y-6">
          
          {/* Header Actions bar */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 tracking-tight">Client Executive Directory</h2>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Track client health, MRR accounts, active campaigns volume, and core stakeholder metadata.
              </p>
            </div>
            <button
              id="btn-trigger-add-client-modal"
              onClick={() => setCreateClientOpen(true)}
              className="flex items-center space-x-1.5 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold shadow-md shadow-blue-600/10 active:scale-97 cursor-pointer self-start"
            >
              <Plus className="w-4.5 h-4.5" />
              <span>Configure Account</span>
            </button>
          </div>

          {/* Search, Filter, Sorting Controllers */}
          <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200/60 dark:border-slate-800 shadow-sm flex flex-col md:flex-row gap-4 items-center justify-between">
            
            {/* Left Local Search input */}
            <div className="relative w-full md:max-w-xs">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center">
                <Search className="w-4 h-4 text-slate-400 dark:text-slate-500" />
              </span>
              <input 
                id="client-local-search"
                type="text" 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search clients..."
                className="w-full bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100 pl-9 pr-3 py-2 rounded-xl border-none focus:outline-none focus:ring-2 focus:ring-blue-500/50 text-xs transition-all placeholder-slate-400 dark:placeholder-slate-500"
              />
            </div>

            {/* Middle Filters section */}
            <div className="flex flex-wrap items-center gap-3.5 w-full md:w-auto">
              <div className="flex items-center space-x-2 text-xs font-bold text-slate-600 dark:text-slate-400">
                <Filter className="w-3.5 h-3.5 text-slate-400" />
                <span>Filters:</span>
              </div>
              <select
                id="client-status-filter"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="bg-slate-50 dark:bg-slate-800 border-none rounded-xl text-xs font-bold text-slate-700 dark:text-slate-200 py-2 px-3 focus:outline-none cursor-pointer"
              >
                <option value="all">All Status Tiers</option>
                <option value="Active">Active Accounts</option>
                <option value="Onboarding">Onboarding Accounts</option>
                <option value="Paused">Paused Accounts</option>
                <option value="Inactive">Inactive Accounts</option>
              </select>

              <select
                id="client-industry-filter"
                value={industryFilter}
                onChange={(e) => setIndustryFilter(e.target.value)}
                className="bg-slate-50 dark:bg-slate-800 border-none rounded-xl text-xs font-bold text-slate-700 dark:text-slate-200 py-2 px-3 focus:outline-none cursor-pointer"
              >
                <option value="all">All Industries</option>
                {industries.map(ind => (
                  <option key={ind} value={ind}>{ind}</option>
                ))}
              </select>

              <select
                id="client-sorting-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="bg-slate-50 dark:bg-slate-800 border-none rounded-xl text-xs font-bold text-slate-700 dark:text-slate-200 py-2 px-3 focus:outline-none cursor-pointer"
              >
                <option value="name">Sort by Company Name</option>
                <option value="value">Sort by Contract Value</option>
                <option value="health">Sort by Health Score</option>
              </select>
            </div>

          </div>

          {/* Directory Listings Table */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-200/60 dark:border-slate-800 shadow-sm overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[700px]">
              <thead>
                <tr className="border-b border-slate-100 dark:border-slate-700 text-3xs font-extrabold uppercase tracking-widest text-slate-400 dark:text-slate-500 bg-slate-50/50 dark:bg-slate-800/10">
                  <th className="py-3 px-4">Brand Client</th>
                  <th className="py-3 px-4">Contact Anchor</th>
                  <th className="py-3 px-4">Account Health</th>
                  <th className="py-3 px-4">Billing MRR</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                {paginatedClients.map((client) => {
                  return (
                    <tr 
                      key={client.id}
                      onClick={() => setSelectedClientId(client.id)}
                      className="group hover:bg-slate-50/70 dark:hover:bg-slate-800/30 transition-colors cursor-pointer text-xs font-semibold"
                    >
                      {/* Name logo and Industry */}
                      <td className="py-3.5 px-4">
                        <div className="flex items-center space-x-3">
                          <span className="w-9 h-9 rounded-lg bg-blue-50 dark:bg-slate-800 text-blue-600 dark:text-blue-400 text-xs font-black flex items-center justify-center border-slate-100 border dark:border-slate-700 leading-none">
                            {client.name.split(' ').slice(0,2).map(n=>n[0]).join('')}
                          </span>
                          <div className="min-w-0">
                            <p className="text-slate-800 dark:text-slate-150 font-bold group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors truncate">
                              {client.name}
                            </p>
                            <span className="text-3xs text-slate-400 dark:text-slate-400 block mt-0.5">{client.industry}</span>
                          </div>
                        </div>
                      </td>

                      {/* Contact metadata */}
                      <td className="py-3.5 px-4 text-slate-600 dark:text-slate-400">
                        <div>
                          <p className="font-bold text-slate-700 dark:text-slate-200">{client.contactName}</p>
                          <span className="text-3xs text-slate-400 block mt-0.5">{client.contactEmail}</span>
                        </div>
                      </td>

                      {/* Health Indicator bar */}
                      <td className="py-3.5 px-4">
                        <div className="flex items-center space-x-2 max-w-28">
                          <div className="flex-1 bg-slate-100 dark:bg-slate-700 rounded-full h-1.5 overflow-hidden">
                            <div 
                              className={`h-full rounded-full ${
                                client.healthScore >= 90 ? 'bg-emerald-500' :
                                client.healthScore >= 75 ? 'bg-amber-500' : 'bg-red-500'
                              }`}
                              style={{ width: `${client.healthScore}%` }}
                            />
                          </div>
                          <span className={`text-2xs font-extrabold ${
                            client.healthScore >= 90 ? 'text-emerald-500' :
                            client.healthScore >= 75 ? 'text-amber-500' : 'text-red-500'
                          }`}>
                            {client.healthScore}%
                          </span>
                        </div>
                      </td>

                      {/* MRR, Status & Value */}
                      <td className="py-3.5 px-4 text-slate-700 dark:text-slate-100">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-bold text-slate-800 dark:text-slate-150">${client.mrr.toLocaleString()}/mo</p>
                            <span className="text-3xs text-slate-400 block mt-0.5">Value: ${(client.contractValue).toLocaleString()}</span>
                          </div>
                          <span className={`px-2 py-0.5 rounded-full text-4xs font-black uppercase tracking-wider ${
                            client.status === 'Active' ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/20 dark:text-emerald-400' :
                            client.status === 'Onboarding' ? 'bg-blue-100 text-blue-800 dark:bg-blue-950/20 dark:text-blue-400' :
                            client.status === 'Paused' ? 'bg-amber-100 text-amber-805 dark:bg-amber-950/20 dark:text-amber-400' :
                            'bg-slate-100 text-slate-800 dark:bg-slate-700/50'
                          }`}>
                            {client.status}
                          </span>
                        </div>
                      </td>

                      {/* Detail Chevron Trigger */}
                      <td className="py-3.5 px-4 text-right">
                        <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-blue-500 transition-transform group-hover:translate-x-1 inline" />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>

            {/* Empty Search State */}
            {paginatedClients.length === 0 && (
              <div className="text-center p-12 text-slate-400 dark:text-slate-500">
                <Compass className="w-12 h-12 mx-auto opacity-30 mb-2 shrink-0" />
                <h4 className="text-sm font-bold">No Match in Corporate Directory</h4>
                <p className="text-xs mt-1">Refine your search descriptors or budget scopes above.</p>
              </div>
            )}
          </div>

          {/* Simple Pagination Footer */}
          {totalPages > 1 && (
            <div className="flex justify-between items-center bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200/60 dark:border-slate-800 shadow-sm text-xs text-slate-500 dark:text-slate-400">
              <span>Showing results {(pageNum - 1)*PAGE_SIZE + 1} to {Math.min(pageNum*PAGE_SIZE, sortedClients.length)} of {sortedClients.length} clients</span>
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

      {/* Creation Modal Box */}
      <AnimatePresence>
        {isCreateClientOpen && (
          <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setCreateClientOpen(false)}
              className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs" 
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative bg-white dark:bg-slate-900 rounded-3xl max-w-lg w-full border border-slate-100 dark:border-slate-700 p-6 shadow-2xl z-50 overflow-hidden"
            >
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-700 pb-3 mb-4">
                <h3 className="text-sm font-extrabold text-slate-800 dark:text-slate-100 tracking-wider uppercase">Configure Brand Client</h3>
                <button 
                  onClick={() => setCreateClientOpen(false)}
                  className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleCreateClientSubmit} className="space-y-4 text-xs">
                <div>
                  <label className="block text-2xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-1.5">Company Name</label>
                  <input 
                    type="text" 
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    placeholder="e.g. Acme Tech Global"
                    required
                    className="w-full bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-501 mt-1 font-semibold"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-2xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-1.5">Vertical Domain</label>
                    <select
                      value={formIndustry}
                      onChange={(e) => setFormIndustry(e.target.value)}
                      className="w-full bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-100 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 font-semibold"
                    >
                      {industries.map(ind => (
                        <option key={ind} value={ind}>{ind}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-2xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-1.5">Monthly Billing (MRR)</label>
                    <div className="relative mt-1">
                      <span className="absolute inset-y-0 left-3 flex items-center text-slate-400 font-bold">$</span>
                      <input 
                        type="number" 
                        value={formMRR}
                        onChange={(e) => setFormMRR(Number(e.target.value))}
                        className="w-full bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100 pl-7 pr-3 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 font-semibold"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-2xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-1.5">Primary Contact Person</label>
                  <input 
                    type="text" 
                    value={formContactName}
                    onChange={(e) => setFormContactName(e.target.value)}
                    placeholder="Sarah Miller"
                    className="w-full bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 font-semibold"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-2xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-1.5">Corporate Email</label>
                    <input 
                      type="email" 
                      value={formContactEmail}
                      onChange={(e) => setFormContactEmail(e.target.value)}
                      placeholder="sarah@corp.com"
                      className="w-full bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 font-semibold"
                    />
                  </div>
                  <div>
                    <label className="block text-2xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-1.5">Phone Number</label>
                    <input 
                      type="text" 
                      value={formContactPhone}
                      onChange={(e) => setFormContactPhone(e.target.value)}
                      placeholder="+1 (555) 123-4567"
                      className="w-full bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 font-semibold"
                    />
                  </div>
                </div>

                <div className="pt-4 flex justify-end space-x-2">
                  <button 
                    type="button"
                    onClick={() => setCreateClientOpen(false)}
                    className="px-4 py-2 text-slate-500 dark:text-slate-400 hover:text-slate-700 bg-slate-102 hover:bg-slate-203 dark:bg-slate-800 rounded-lg font-bold"
                  >
                    Cancel Action
                  </button>
                  <button 
                    type="submit"
                    className="px-5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-bold transition-all cursor-pointer"
                  >
                    Configure Account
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
