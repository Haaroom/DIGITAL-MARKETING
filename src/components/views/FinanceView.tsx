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
  DollarSign, 
  TrendingUp, 
  Percent, 
  TrendingDown, 
  X,
  CreditCard,
  FileCheck,
  CheckCircle,
  HelpCircle,
  Clock,
  AlertTriangle
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import { financialRecords } from '../../data';

export default function FinanceView() {
  const { invoices, addInvoice, clients } = useStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [isAddInvoiceOpen, setIsAddInvoiceOpen] = useState(false);

  // Form Creation state
  const [formClientName, setFormClientName] = useState('');
  const [formAmount, setFormAmount] = useState(5000);
  const [formStatus, setFormStatus] = useState<'Paid' | 'Unpaid' | 'Overdue' | 'Draft'>('Unpaid');

  const handleCreateInvoiceSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formClientName) return;

    addInvoice({
      invoiceNumber: `INV-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      clientName: formClientName,
      amount: Number(formAmount),
      status: formStatus,
      issueDate: new Date().toISOString().split('T')[0],
      dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString().split('T')[0] // 14 days net
    });

    setFormClientName('');
    setIsAddInvoiceOpen(false);
  };

  const filteredInvoices = invoices.filter(inv => {
    const matchesSearch = inv.clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          inv.invoiceNumber.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || inv.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  // Calculate stats from living invoices
  const totalInvoicedSum = invoices.reduce((acc, inv) => acc + inv.amount, 0);
  const paidSecuredSum = invoices.filter(inv => inv.status === 'Paid').reduce((acc, inv) => acc + inv.amount, 0);
  
  const outstandingOverdueSum = invoices
    .filter(inv => inv.status === 'Unpaid' || inv.status === 'Overdue')
    .reduce((acc, inv) => acc + inv.amount, 0);

  const getInvoiceStatusClass = (status: string) => {
    switch (status) {
      case 'Paid': return 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/20 dark:text-emerald-400';
      case 'Unpaid': return 'bg-blue-100 text-blue-800 dark:bg-blue-950/20 dark:text-blue-400';
      case 'Overdue': return 'bg-rose-100 text-rose-800 dark:bg-rose-950/10 dark:text-rose-400';
      default: return 'bg-slate-100 text-slate-800 dark:bg-slate-700/50';
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Title Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 tracking-tight">Financial Ledger Matrix</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Audit client billing accounts, monitor outstanding balances, view monthly profit metrics, and forecast revenue.
          </p>
        </div>
        <button
          id="btn-trigger-add-invoice-modal"
          onClick={() => setIsAddInvoiceOpen(true)}
          className="flex items-center space-x-1.5 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold shadow-md shadow-blue-600/10 active:scale-97 cursor-pointer self-start"
        >
          <Plus className="w-4.5 h-4.5" />
          <span>Write Invoice</span>
        </button>
      </div>

      {/* Grid of Financial Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200/60 dark:border-slate-800 shadow-sm flex flex-col justify-between">
          <span className="text-3xs uppercase tracking-widest text-slate-400 dark:text-slate-500 font-bold">Total Invoiced Amount</span>
          <p className="text-lg font-black text-slate-800 dark:text-slate-100 mt-1.5">${totalInvoicedSum.toLocaleString()}</p>
          <span className="text-4xs text-slate-400 font-bold block mt-2">Historical operations sum</span>
        </div>

        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200/60 dark:border-slate-800 shadow-sm flex flex-col justify-between">
          <span className="text-3xs uppercase tracking-widest text-slate-400 dark:text-slate-500 font-bold">Cash Cleared Secured</span>
          <p className="text-lg font-black text-emerald-500 mt-1.5">${paidSecuredSum.toLocaleString()}</p>
          <span className="text-4xs text-emerald-500 font-bold block mt-2">Collections rate: {Math.round((paidSecuredSum / totalInvoicedSum)*100)}%</span>
        </div>

        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200/60 dark:border-slate-800 shadow-sm flex flex-col justify-between">
          <span className="text-3xs uppercase tracking-widest text-slate-400 dark:text-slate-500 font-bold">Outstanding Balances</span>
          <p className="text-lg font-black text-rose-500 mt-1.5">${outstandingOverdueSum.toLocaleString()}</p>
          <span className="text-4xs text-rose-500 font-bold block mt-2">Unpaid + Overdue timelines</span>
        </div>

        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200/60 dark:border-slate-800 shadow-sm flex flex-col justify-between">
          <span className="text-3xs uppercase tracking-widest text-slate-400 dark:text-slate-500 font-bold">Profitable Margin</span>
          <p className="text-lg font-black text-blue-600 dark:text-blue-450 mt-1.5">54.5%</p>
          <span className="text-4xs text-slate-400 font-bold block mt-2">Aggregate efficiency Index</span>
        </div>
      </div>

      {/* Cashflow visual Area plot */}
      <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm col-span-1">
        <div className="flex items-center justify-between mb-6 border-b border-slate-100 dark:border-slate-700 pb-3">
          <div>
            <h4 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">Financial cashflow Progression</h4>
            <p className="text-3xs text-slate-400 dark:text-slate-500">Revenue billing billing vs administrative spend (USD)</p>
          </div>
          <TrendingUp className="w-4 h-4 text-slate-400" />
        </div>

        <div className="w-full h-72">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={financialRecords} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#2563EB" stopOpacity={0.25}/>
                  <stop offset="95%" stopColor="#2563EB" stopOpacity={0.01}/>
                </linearGradient>
                <linearGradient id="colorSpend" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#EF4444" stopOpacity={0.15}/>
                  <stop offset="95%" stopColor="#EF4444" stopOpacity={0.01}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" className="dark:stroke-slate-800" />
              <XAxis dataKey="month" stroke="#94A3B8" fontSize={9} tickLine={false} />
              <YAxis stroke="#94A3B8" fontSize={9} tickLine={false} />
              <Tooltip contentStyle={{ backgroundColor: '#1E293B', borderRadius: '12px', border: 'none', color: '#F8FAFC' }} />
              <Area type="monotone" dataKey="revenue" stroke="#2563EB" strokeWidth={2.5} fillOpacity={1} fill="url(#colorRev)" name="Cash Collections" />
              <Area type="monotone" dataKey="expenses" stroke="#EF4444" strokeWidth={2} fillOpacity={1} fill="url(#colorSpend)" name="Administrative costs" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Invoices listings Section */}
      <div className="space-y-4">
        
        {/* Search & filters */}
        <div className="bg-white dark:bg-slate-900 p-3.5 rounded-2xl border border-slate-200/60 dark:border-slate-800 shadow-sm flex flex-col sm:flex-row gap-4 items-center justify-between">
          <div className="relative w-full sm:max-w-xs">
            <span className="absolute inset-y-0 left-0 pl-3 flex items-center">
              <Search className="w-4 h-4 text-slate-400" />
            </span>
            <input 
              id="invoice-local-search"
              type="text" 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search invoices by id/client..."
              className="w-full bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-100 pl-9 pr-3 py-2 rounded-xl text-xs focus:ring-2 focus:ring-blue-500/50 border-none focus:outline-none placeholder-slate-400 dark:placeholder-slate-500"
            />
          </div>

          <select
            id="invoice-status-filter"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="bg-slate-50 dark:bg-slate-800 border-none rounded-xl text-xs font-bold text-slate-700 dark:text-slate-200 py-2 px-3.5 focus:outline-none cursor-pointer"
          >
            <option value="all">All Invoices States</option>
            <option value="Paid">Paid Ledger</option>
            <option value="Unpaid">Unpaid Open</option>
            <option value="Overdue">Overdue Delinquent</option>
            <option value="Draft">Draft Statements</option>
          </select>
        </div>

        {/* Invoices Listing Table */}
        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200/60 dark:border-slate-800 shadow-sm overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[700px]">
            <thead>
              <tr className="border-b text-3xs font-extrabold uppercase tracking-widest text-slate-400 dark:text-slate-500 bg-slate-50/50 dark:bg-slate-800/10">
                <th className="py-2.5 px-4">Invoice ID</th>
                <th className="py-2.5 px-4">Branding Client</th>
                <th className="py-2.5 px-4">Issue & Deadline</th>
                <th className="py-2.5 px-4">Amount</th>
                <th className="py-2.5 px-4 text-right">Payments Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700/70">
              {filteredInvoices.map((inv) => {
                return (
                  <tr key={inv.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/20 text-xs font-semibold">
                    <td className="py-3 px-4 font-mono text-slate-400 dark:text-slate-500">
                      {inv.invoiceNumber}
                    </td>
                    <td className="py-3 px-4 font-bold text-slate-800 dark:text-slate-100">
                      {inv.clientName}
                    </td>
                    <td className="py-3 px-4 text-slate-650 dark:text-slate-400">
                      <div>
                        <span>On: {inv.issueDate}</span>
                        <span className="text-3xs text-slate-400 dark:text-slate-500 block mt-0.5">Due deadline: {inv.dueDate}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4 font-black text-slate-800 dark:text-slate-202 text-base">
                      ${inv.amount.toLocaleString()}
                    </td>
                    <td className="py-3 px-4 text-right">
                      <span className={`px-2.5 py-1 rounded-full text-4xs font-black uppercase tracking-wider ${getInvoiceStatusClass(inv.status)}`}>
                        {inv.status}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          {filteredInvoices.length === 0 && (
            <div className="text-center p-12 text-slate-400 dark:text-slate-500">
              <CreditCard className="w-12 h-12 mx-auto opacity-30 mb-2 shrink-0 animate-pulse" />
              <h4 className="text-sm font-bold">No Invoices Located</h4>
              <p className="text-xs mt-1">Refine your lookups or draft brand new statements of work above.</p>
            </div>
          )}
        </div>

      </div>

      {/* Creation Modal */}
      <AnimatePresence>
        {isAddInvoiceOpen && (
          <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsAddInvoiceOpen(false)}
              className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs" 
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative bg-white dark:bg-slate-900 rounded-3xl max-w-lg w-full border border-slate-100 dark:border-slate-700 p-6 shadow-2xl z-50 overflow-hidden"
            >
              <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4 dark:border-slate-700">
                <h3 className="text-sm font-extrabold text-slate-900 dark:text-slate-100 tracking-wider uppercase leading-none">Write Invoice Statement</h3>
                <button 
                  onClick={() => setIsAddInvoiceOpen(false)}
                  className="p-1 rounded-lg text-slate-400"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleCreateInvoiceSubmit} className="space-y-4 text-xs font-semibold">
                <div>
                  <label className="block text-2xs font-bold uppercase tracking-wider text-slate-455 dark:text-slate-500 mb-1.5">Branding Client Association</label>
                  <select
                    value={formClientName}
                    onChange={(e) => setFormClientName(e.target.value)}
                    required
                    className="w-full bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 p-3 rounded-xl focus:outline-none"
                  >
                    <option value="">Select Accounts Client...</option>
                    {clients.map(c => (
                      <option key={c.id} value={c.name}>{c.name}</option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-2xs font-bold uppercase tracking-wider text-slate-455 dark:text-slate-500 mb-1.5">Billing fee ($ USD)</label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-3 flex items-center text-slate-400 font-bold">$</span>
                      <input 
                        type="number" 
                        value={formAmount}
                        onChange={(e) => setFormAmount(Number(e.target.value))}
                        required
                        className="w-full bg-slate-50 dark:bg-slate-900 pl-7 pr-3 py-3 rounded-xl focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-2xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-1.5">Ledger Status</label>
                    <select
                      value={formStatus}
                      onChange={(e) => setFormStatus(e.target.value as any)}
                      className="w-full bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 p-3 rounded-xl focus:outline-none"
                    >
                      <option value="Paid">Paid Secured</option>
                      <option value="Unpaid">Unpaid Open Net-14</option>
                      <option value="Overdue">Overdue Delinquent</option>
                      <option value="Draft">Draft proposal statement</option>
                    </select>
                  </div>
                </div>

                <div className="pt-4 flex justify-end space-x-2">
                  <button 
                    type="button"
                    onClick={() => setIsAddInvoiceOpen(false)}
                    className="px-4 py-2 text-slate-500 dark:text-slate-400 hover:text-slate-700 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 rounded-lg font-bold"
                  >
                    Cancel Action
                  </button>
                  <button 
                    type="submit"
                    className="px-5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-bold transition-all cursor-pointer animate-fade-in"
                  >
                    Commit Invoice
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
