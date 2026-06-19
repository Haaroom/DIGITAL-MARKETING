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
  MoveRight, 
  MoveLeft, 
  Trash2, 
  Mail, 
  Phone, 
  User, 
  Calendar, 
  X,
  Compass,
  DollarSign,
  AlertTriangle,
  Lightbulb,
  CornerDownRight
} from 'lucide-react';
import { Lead } from '../../types';

export default function LeadsView() {
  const { 
    leads, 
    addLead, 
    updateLead, 
    moveLeadStage, 
    selectedLeadId, 
    setSelectedLeadId,
    isCreateLeadOpen,
    setCreateLeadOpen,
    isLeadDrawerOpen,
    setLeadDrawerOpen,
    globalSearchQuery
  } = useStore();

  const [searchTerm, setSearchTerm] = useState('');
  
  // Registration Form details
  const [formName, setFormName] = useState('');
  const [formCompany, setFormCompany] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formPhone, setFormPhone] = useState('');
  const [formValue, setFormValue] = useState(25000);
  const [formSource, setFormSource] = useState<Lead['source']>('LinkedIn');
  const [formInterest, setFormInterest] = useState('SEO Optimization');
  const [formPriority, setFormPriority] = useState<Lead['priority']>('Medium');

  // Lead Timeline Note addition
  const [newLeadNoteText, setNewLeadNoteText] = useState('');

  const effectiveSearch = (searchTerm || globalSearchQuery).toLowerCase();

  const handleRegisterLeadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName || !formCompany) return;

    addLead({
      name: formName,
      company: formCompany,
      email: formEmail || 'prospect@leadflow.com',
      phone: formPhone || '+1 (555) 000-0000',
      status: 'New',
      value: Number(formValue),
      source: formSource,
      owner: 'Sarah Jenkins',
      logo: `https://images.unsplash.com/photo-1572021335469-31706a17aaef?w=100&h=100&fit=crop&q=80`,
      lastContacted: new Date().toISOString().split('T')[0],
      interest: formInterest,
      priority: formPriority
    });

    setFormName('');
    setFormCompany('');
    setFormEmail('');
    setFormPhone('');
    setCreateLeadOpen(false);
  };

  const filteredLeads = leads.filter(l => {
    const matchesQuery = l.name.toLowerCase().includes(effectiveSearch) ||
                          l.company.toLowerCase().includes(effectiveSearch) ||
                          l.owner.toLowerCase().includes(effectiveSearch);
    return matchesQuery;
  });

  const columns: { stage: Lead['status']; bg: string; text: string; dot: string }[] = [
    { stage: 'New', bg: 'bg-indigo-50/70', text: 'text-indigo-805', dot: 'bg-indigo-500' },
    { stage: 'Qualified', bg: 'bg-blue-50/70', text: 'text-blue-805', dot: 'bg-blue-500' },
    { stage: 'Proposal', bg: 'bg-cyan-50/70', text: 'text-cyan-805', dot: 'bg-cyan-500' },
    { stage: 'Negotiation', bg: 'bg-amber-50/70', text: 'text-amber-805', dot: 'bg-amber-500' },
    { stage: 'Won', bg: 'bg-emerald-50/70', text: 'text-emerald-800', dot: 'bg-emerald-500' },
    { stage: 'Lost', bg: 'bg-red-50/70', text: 'text-red-855', dot: 'bg-red-550' }
  ];

  const selectedLead = leads.find(l => l.id === selectedLeadId) || null;

  const handleAppendLeadNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLeadNoteText.trim() || !selectedLead) return;
    const author = 'Sarah Jenkins';
    const updatedNotes = [
      ...selectedLead.notes,
      `[${new Date().toISOString().split('T')[0]} - ${author}]: ${newLeadNoteText.trim()}`
    ];
    updateLead(selectedLead.id, { notes: updatedNotes });
    setNewLeadNoteText('');
  };

  return (
    <div className="space-y-6">
      
      {/* Header and trigger CTA */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 tracking-tight">CRM Sales Lead Funnel</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Monitor client acquisition conversions, negotiate pipeline contracts, and manage high-priority prospects.
          </p>
        </div>
        <button
          id="btn-trigger-add-lead-modal"
          onClick={() => setCreateLeadOpen(true)}
          className="flex items-center space-x-1.5 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold shadow-md shadow-blue-600/10 active:scale-97 cursor-pointer self-start"
        >
          <Plus className="w-4.5 h-4.5" />
          <span>Register Prospect</span>
        </button>
      </div>

      {/* Local Filter inputs */}
      <div className="bg-white dark:bg-slate-900 p-3.5 rounded-2xl border border-slate-200/60 dark:border-slate-800 shadow-sm flex flex-col sm:flex-row gap-4 items-center justify-between">
        <div className="relative w-full sm:max-w-xs">
          <span className="absolute inset-y-0 left-0 pl-3 flex items-center">
            <Search className="w-4 h-4 text-slate-400 dark:text-slate-500" />
          </span>
          <input 
            id="lead-local-search"
            type="text" 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search leads by contact or company name..."
            className="w-full bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-100 pl-9 pr-3 py-2 rounded-xl text-xs focus:ring-2 focus:ring-blue-500/50 border-none focus:outline-none transition-all placeholder-slate-400 dark:placeholder-slate-500"
          />
        </div>
        
        <div className="text-3xs font-extrabold text-slate-400 uppercase tracking-widest hidden md:block select-none leading-none">
          Active Pipelines aggregate value: <span className="text-indigo-600 font-black">${leads.reduce((a,c)=>a+(c.status!=='Lost'?c.value:0),0).toLocaleString()}</span>
        </div>
      </div>

      {/* Kanban Board Container */}
      <div className="overflow-x-auto select-none">
        <div className="flex space-x-4 min-w-[1200px]" id="kanban-scroller">
          {columns.map((col) => {
            const stageLeads = filteredLeads.filter(l => l.status === col.stage);
            const totalStageValue = stageLeads.reduce((acc, lead) => acc + lead.value, 0);

            return (
              <div 
                key={col.stage} 
                className="flex-1 min-w-[275px] max-w-[330px] bg-slate-50 dark:bg-slate-900 rounded-2xl p-4 flex flex-col h-[calc(100vh-270px)]"
              >
                
                {/* Column Header */}
                <div className="flex items-center justify-between border-b pb-2 mb-3 border-slate-200 dark:border-slate-800">
                  <div className="flex items-center space-x-2">
                    <span className={`w-2 h-2 rounded-full ${col.dot}`} />
                    <span className="text-xs font-bold text-slate-800 dark:text-slate-200">{col.stage}</span>
                    <span className="px-1.5 py-0.5 rounded-full text-4xs font-bold bg-slate-200 dark:bg-slate-800 text-slate-500 dark:text-slate-400 leading-none">
                      {stageLeads.length}
                    </span>
                  </div>
                  <span className="text-3xs font-bold text-slate-500 dark:text-slate-400">${(totalStageValue / 1000).toFixed(1)}k</span>
                </div>

                {/* Column Cards Listings */}
                <div className="flex-1 overflow-y-auto space-y-3 pr-1 custom-scrollbar scrollbar-thin">
                  {stageLeads.length === 0 ? (
                    <div className="text-center py-10 border-2 border-dashed border-slate-200 dark:border-slate-800/80 rounded-xl text-3xs text-slate-400 dark:text-slate-600 font-semibold italic">
                      Column Empty
                    </div>
                  ) : (
                    stageLeads.map((lead) => {
                      return (
                        <motion.div
                          id={`lead-card-${lead.id}`}
                          key={lead.id}
                          layoutId={lead.id}
                          onClick={() => { setSelectedLeadId(lead.id); setLeadDrawerOpen(true); }}
                          className="bg-white dark:bg-slate-800 p-3.5 rounded-xl border border-slate-200/50 dark:border-slate-800 shadow-xs hover:shadow-md cursor-pointer group flex flex-col justify-between"
                        >
                          <div>
                            <div className="flex items-center justify-between">
                              <span className={`px-1.5 py-0.5 rounded text-4xs font-black uppercase tracking-wider ${
                                lead.priority === 'High' ? 'bg-red-100 text-red-800 dark:bg-red-950/20' :
                                lead.priority === 'Medium' ? 'bg-amber-100 text-amber-800 dark:bg-amber-950/10' :
                                'bg-slate-100 text-slate-600 dark:bg-slate-700'
                              }`}>
                                {lead.priority} Priority
                              </span>
                              <span className="text-3xs text-slate-400 font-bold">{lead.source}</span>
                            </div>

                            <p className="text-xs font-black text-slate-800 dark:text-slate-100 mt-2.5 truncate group-hover:text-blue-600 dark:group-hover:text-blue-450 leading-snug">
                              {lead.company}
                            </p>
                            
                            <div className="flex items-center space-x-1 mt-1 text-4xs font-bold text-slate-400 dark:text-slate-500 leading-none">
                              <User className="w-3 h-3 text-slate-400" />
                              <span className="truncate">{lead.name}</span>
                            </div>
                          </div>

                          <div className="mt-3.5 border-t border-slate-100 dark:border-slate-800/80 pt-2 flex items-center justify-between text-3xs font-extrabold">
                            <span className="text-indigo-600 dark:text-slate-300">${lead.value.toLocaleString()}</span>
                            
                            {/* Relocation triggers for clickable safety */}
                            <div className="flex space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
                              {col.stage !== 'New' && (
                                <button
                                  id={`btn-move-left-${lead.id}`}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    const nextIdx = columns.findIndex(c => c.stage === col.stage) - 1;
                                    moveLeadStage(lead.id, columns[nextIdx].stage);
                                  }}
                                  className="p-1 rounded-md bg-slate-50 border hover:bg-slate-100 border-slate-202 text-slate-500 dark:bg-slate-800 dark:border-slate-700"
                                  title="Demote Stage"
                                >
                                  <MoveLeft className="w-3 h-3" />
                                </button>
                              )}
                              {col.stage !== 'Lost' && (
                                <button
                                  id={`btn-move-right-${lead.id}`}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    const nextIdx = columns.findIndex(c => c.stage === col.stage) + 1;
                                    moveLeadStage(lead.id, columns[nextIdx].stage);
                                  }}
                                  className="p-1 rounded-md bg-slate-50 border hover:bg-slate-100 border-slate-202 text-slate-500 dark:bg-slate-800 dark:border-slate-700"
                                  title="Promote Stage"
                                >
                                  <MoveRight className="w-3 h-3" />
                                </button>
                              )}
                            </div>
                          </div>

                        </motion.div>
                      );
                    })
                  )}
                </div>

              </div>
            );
          })}
        </div>
      </div>

      {/* Lead Detail side drawer */}
      <AnimatePresence>
        {isLeadDrawerOpen && selectedLead && (
          <div className="fixed inset-0 z-50 overflow-hidden">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setLeadDrawerOpen(false)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-xs" 
            />

            <div className="absolute inset-y-0 right-0 max-w-full flex">
              <motion.div
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'spring', damping: 28 }}
                className="w-screen max-w-md bg-white dark:bg-slate-900 h-full flex flex-col justify-between shadow-2xl border-l border-slate-200 dark:border-slate-700 p-6 overflow-hidden"
              >
                <div>
                  {/* Drawer Header */}
                  <div className="flex items-center justify-between border-b pb-3 mb-4 border-slate-100 dark:border-slate-700">
                    <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest leading-none">Deal Profiling</h3>
                    <button 
                      onClick={() => setLeadDrawerOpen(false)}
                      className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  {/* Company detail name */}
                  <div className="flex items-center space-x-3.5 mb-5 select-none">
                    <span className="w-10 h-10 rounded-xl bg-blue-105 text-blue-600 dark:bg-slate-800 dark:text-blue-400 text-xs font-black flex items-center justify-center">
                      {selectedLead.company.split(' ').map(n=>n[0]).join('')}
                    </span>
                    <div>
                      <h4 className="text-base font-bold text-slate-800 dark:text-slate-100">{selectedLead.company}</h4>
                      <p className="text-xs text-slate-400 mt-0.5 font-medium">{selectedLead.interest}</p>
                    </div>
                  </div>

                  {/* Core Metrics */}
                  <div className="grid grid-cols-2 gap-4 bg-slate-50 dark:bg-slate-800 p-3.5 rounded-2xl border border-slate-150 dark:border-slate-700/60 text-xs font-bold">
                    <div>
                      <span className="text-4xs text-slate-400 font-extrabold uppercase tracking-wider block">Estimated Value</span>
                      <span className="text-indigo-650 dark:text-slate-150 text-sm font-black mt-0.5 block">${selectedLead.value.toLocaleString()}</span>
                    </div>
                    <div>
                      <span className="text-4xs text-slate-400 font-extrabold uppercase tracking-wider block">Deal Stage</span>
                      <span className="text-blue-600 dark:text-blue-400 text-sm font-black mt-0.5 block capitalize">{selectedLead.status}</span>
                    </div>
                  </div>

                  {/* Stakeholder Details */}
                  <div className="mt-6 space-y-3 text-xs font-bold text-slate-650 dark:text-slate-300">
                    <h5 className="text-2xs text-slate-400 font-bold uppercase tracking-wider border-b border-slate-100 dark:border-slate-700/60 pb-1.5">Stakeholder Details</h5>
                    <div className="flex items-center space-x-2.5">
                      <User className="w-4 h-4 text-slate-400" />
                      <span>{selectedLead.name}</span>
                    </div>
                    <div className="flex items-center space-x-2.5 mt-1.5">
                      <Mail className="w-4 h-4 text-slate-400" />
                      <span className="truncate">{selectedLead.email}</span>
                    </div>
                    <div className="flex items-center space-x-2.5 mt-1.5">
                      <Phone className="w-4 h-4 text-slate-400" />
                      <span>{selectedLead.phone}</span>
                    </div>
                    <div className="flex items-center space-x-2.5 mt-1.5">
                      <Calendar className="w-4 h-4 text-slate-400" />
                      <span>Last contact: {selectedLead.lastContacted}</span>
                    </div>
                  </div>

                  {/* Notes Timeline logs */}
                  <div className="mt-8 space-y-4">
                    <h5 className="text-2xs text-slate-400 font-bold uppercase tracking-wider border-b border-slate-100 dark:border-slate-700/60 pb-1.5">CRM Timeline Activities</h5>
                    <div className="max-h-40 overflow-y-auto space-y-2 pr-1 custom-scrollbar scrollbar-thin">
                      {selectedLead.notes.map((n, i) => (
                        <div key={i} className="bg-slate-50/70 p-2.5 rounded-xl text-3xs text-slate-600 dark:bg-slate-800 dark:text-slate-400 border border-slate-100 dark:border-slate-700 leading-relaxed font-semibold">
                          {n}
                        </div>
                      ))}
                    </div>

                    <form onSubmit={handleAppendLeadNote} className="flex gap-2">
                      <input 
                        type="text" 
                        value={newLeadNoteText}
                        onChange={(e) => setNewLeadNoteText(e.target.value)}
                        placeholder="Append CRM activity log..."
                        className="flex-1 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100 p-2.5 rounded-xl text-xs focus:outline-none placeholder-slate-400"
                      />
                      <button 
                        type="submit"
                        className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-bold shrink-0 cursor-pointer"
                      >
                        Add
                      </button>
                    </form>
                  </div>
                </div>

                {/* Relocate Options from Dentro Drawer */}
                <div className="pt-4 border-t border-slate-100 dark:border-slate-700">
                  <span className="text-3xs uppercase text-slate-400 font-bold tracking-wider">Fast-track pipelines stage</span>
                  <div className="grid grid-cols-3 gap-2 mt-2 text-3xs font-extrabold text-slate-600 dark:text-slate-350">
                    {columns.filter(c => c.stage !== selectedLead.status).map(c => (
                      <button
                        id={`btn-jump-lead-${c.stage}`}
                        key={c.stage}
                        onClick={() => moveLeadStage(selectedLead.id, c.stage)}
                        className="p-2 border border-slate-200 dark:border-slate-700 rounded-lg hover:border-blue-600 dark:hover:border-blue-400 hover:text-blue-500 text-center cursor-pointer font-semibold capitalize bg-slate-100/60 dark:bg-slate-800"
                      >
                        {c.stage}
                      </button>
                    ))}
                  </div>
                </div>

              </motion.div>
            </div>
          </div>
        )}
      </AnimatePresence>

      {/* Creation Modal */}
      <AnimatePresence>
        {isCreateLeadOpen && (
          <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setCreateLeadOpen(false)}
              className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs" 
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative bg-white dark:bg-slate-900 rounded-3xl max-w-lg w-full border border-slate-100 dark:border-slate-700 p-6 shadow-2xl z-50 overflow-hidden"
            >
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-700 pb-3 mb-4">
                <h3 className="text-sm font-extrabold text-slate-800 dark:text-slate-100 tracking-wider uppercase">Prospect Registration</h3>
                <button 
                  onClick={() => setCreateLeadOpen(false)}
                  className="p-1 rounded-lg text-slate-400 hover:text-slate-600"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleRegisterLeadSubmit} className="space-y-4 text-xs">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-2xs font-bold uppercase tracking-wider text-slate-455 dark:text-slate-500 mb-1.5">Contact Person Name</label>
                    <input 
                      type="text" 
                      value={formName}
                      onChange={(e) => setFormName(e.target.value)}
                      placeholder="e.g. John Ross"
                      required
                      className="w-full bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 font-semibold"
                    />
                  </div>
                  <div>
                    <label className="block text-2xs font-bold uppercase tracking-wider text-slate-455 dark:text-slate-500 mb-1.5">Company Name</label>
                    <input 
                      type="text" 
                      value={formCompany}
                      onChange={(e) => setFormCompany(e.target.value)}
                      placeholder="e.g. Zenith Solutions"
                      required
                      className="w-full bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 font-semibold"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-2xs font-bold uppercase tracking-wider text-slate-455 dark:text-slate-500 mb-1.5">Prospect Email</label>
                    <input 
                      type="email" 
                      value={formEmail}
                      onChange={(e) => setFormEmail(e.target.value)}
                      placeholder="ross@corporate.io"
                      className="w-full bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 font-semibold"
                    />
                  </div>
                  <div>
                    <label className="block text-2xs font-bold uppercase tracking-wider text-slate-455 dark:text-slate-500 mb-1.5">Stakeholder Phone</label>
                    <input 
                      type="text" 
                      value={formPhone}
                      onChange={(e) => setFormPhone(e.target.value)}
                      placeholder="+1 (555) 555-5555"
                      className="w-full bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 font-semibold"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="block text-2xs font-bold uppercase tracking-wider text-slate-455 dark:text-slate-500 mb-1.5">Contract Potential</label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-3 flex items-center text-slate-400 font-bold">$</span>
                      <input 
                        type="number" 
                        value={formValue}
                        onChange={(e) => setFormValue(Number(e.target.value))}
                        className="w-full bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100 pl-6 pr-2 py-3 rounded-xl focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-2xs font-bold uppercase tracking-wider text-slate-455 dark:text-slate-500 mb-1.5">Attribution Channel</label>
                    <select
                      value={formSource}
                      onChange={(e) => setFormSource(e.target.value as any)}
                      className="w-full bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-100 p-3 rounded-xl focus:outline-none font-semibold"
                    >
                      <option value="LinkedIn">LinkedIn Outreach</option>
                      <option value="Google Search">Google Organic Search</option>
                      <option value="Referral">Direct Referral</option>
                      <option value="Cold Outreach">Cold Email Pitch</option>
                      <option value="Webinar">Educational Webinar</option>
                      <option value="Meta Ads">Meta Ad conversion</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-2xs font-bold uppercase tracking-wider text-slate-455 dark:text-slate-500 mb-1.5">Hot Priority</label>
                    <select
                      value={formPriority}
                      onChange={(e) => setFormPriority(e.target.value as any)}
                      className="w-full bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-100 p-3 rounded-xl focus:outline-none font-semibold"
                    >
                      <option value="High">High</option>
                      <option value="Medium">Medium</option>
                      <option value="Low">Low</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-2xs font-bold uppercase tracking-wider text-slate-455 dark:text-slate-500 mb-1.5">Market Interest Area</label>
                  <input 
                    type="text" 
                    value={formInterest}
                    onChange={(e) => setFormInterest(e.target.value)}
                    placeholder="e.g. Full-scale LinkedIn ABM + SEO Auditing Optimization"
                    className="w-full bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 font-semibold"
                  />
                </div>

                <div className="pt-4 flex justify-end space-x-2">
                  <button 
                    type="button"
                    onClick={() => setCreateLeadOpen(false)}
                    className="px-4 py-2 text-slate-500 dark:text-slate-400 hover:text-slate-700 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 rounded-lg font-bold"
                  >
                    Cancel Action
                  </button>
                  <button 
                    type="submit"
                    className="px-5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-bold transition-all cursor-pointer"
                  >
                    Register Prospect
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
