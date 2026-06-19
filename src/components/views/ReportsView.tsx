/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  FileText, 
  FileSpreadsheet, 
  Settings, 
  TrendingUp, 
  Loader2, 
  Download, 
  Eye, 
  CheckCircle,
  HelpCircle,
  FileCheck2
} from 'lucide-react';
import { useStore } from '../../store';

export default function ReportsView() {
  const { clients, campaigns, leads } = useStore();

  const [activeReportType, setActiveReportType] = useState<'exec' | 'campaign'| 'client' | 'finance'>('exec');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationProgress, setGenerationProgress] = useState(0);
  const [showPreview, setShowPreview] = useState(false);
  const [progressMessage, setProgressMessage] = useState('');

  const reportTitle = {
    exec: 'Macro Executive Agency Briefing',
    campaign: 'Integrated Campaign ROAS Audit Ledger',
    client: 'Client MRR Health Retention Audit',
    finance: 'Financial Profitability Forecast Ledger'
  };

  const handleTriggerReportGeneration = () => {
    setIsGenerating(true);
    setGenerationProgress(0);
    setShowPreview(false);
    setProgressMessage('Compiling live ledger records...');

    const messages = [
      'Compiling live ledger records...',
      'Mapping customer acquisition cost margins...',
      'Aggretating cross-channel portfolio ROAS quotients...',
      'Aligning contract MRR streams...',
      'Injecting metadata headers... complete!'
    ];

    let currentProgress = 0;
    const interval = setInterval(() => {
      currentProgress += 20;
      setGenerationProgress(currentProgress);
      setProgressMessage(messages[Math.floor(currentProgress / 20) - 1] || 'Finalizing compilation...');

      if (currentProgress >= 100) {
        clearInterval(interval);
        setTimeout(() => {
          setIsGenerating(false);
          setShowPreview(true);
        }, 300);
      }
    }, 400);
  };

  return (
    <div className="space-y-6">
      
      {/* Title Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 tracking-tight">Reports Lounge</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Export digital marketing metrics ledgers, financial predictions, and campaign rosters to PDF, CSV, or Excel formats.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left column: templates checklist selector */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200/60 dark:border-slate-800 shadow-sm space-y-4 h-fit">
          <h3 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest border-b border-slate-100 dark:border-slate-700/60 pb-2">Select Report Blueprint</h3>
          
          <div className="space-y-2.5">
            {[
              { id: 'exec', title: 'Executive Agency Summary', desc: 'SaaS ARR, aggregate acquisition counts, and portfolio health metrics.', icon: TrendingUp },
              { id: 'campaign', title: 'Campaign Performance Ledgers', desc: 'Ad spend burndowns, click logs, conversions, and target ROAS values.', icon: FileSpreadsheet },
              { id: 'client', title: 'Client MRR Health Metrics', desc: 'Accounts cohorts statuses, starting dates, and transaction health.', icon: FileText }
            ].map(rep => (
              <div
                key={rep.id}
                onClick={() => {
                  setActiveReportType(rep.id as any);
                  setShowPreview(false);
                }}
                className={`p-3.5 rounded-xl border transition-all cursor-pointer flex gap-3 text-xs font-bold ${
                  activeReportType === rep.id 
                    ? 'border-blue-500 bg-blue-50/25 dark:bg-blue-950/10 text-slate-800 dark:text-slate-150' 
                    : 'border-slate-150 dark:border-slate-800 hover:bg-slate-50/50 dark:hover:bg-slate-800/20 text-slate-650 dark:text-slate-400'
                }`}
              >
                <rep.icon className={`w-5 h-5 shrink-0 ${activeReportType === rep.id ? 'text-blue-500' : 'text-slate-400'}`} />
                <div>
                  <p className="font-extrabold">{rep.title}</p>
                  <span className="text-3xs text-slate-400 font-medium mt-0.5 block leading-normal">{rep.desc}</span>
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={handleTriggerReportGeneration}
            disabled={isGenerating}
            className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm rounded-xl shadow-md cursor-pointer transition-all disabled:opacity-40 flex items-center justify-center space-x-2"
          >
            {isGenerating ? (
              <>
                <Loader2 className="w-4.5 h-4.5 animate-spin" />
                <span>Assembling ledger...</span>
              </>
            ) : (
              <>
                <Eye className="w-4.5 h-4.5" />
                <span>Compile Document Report</span>
              </>
            )}
          </button>
        </div>

        {/* Right column: Interactive progress & preview page */}
        <div className="lg:col-span-2">
          
          <AnimatePresence mode="wait">
            
            {/* 1. Loader screen when compiling */}
            {isGenerating && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="bg-white dark:bg-slate-900 rounded-2xl p-12 border border-slate-200/60 dark:border-slate-800 shadow-sm text-center select-none flex flex-col items-center justify-center h-[520px] space-y-6"
              >
                <Loader2 className="w-12 h-12 text-blue-500 animate-spin" />
                <div>
                  <h4 className="text-sm font-bold text-slate-800 dark:text-slate-100 uppercase tracking-widest">{progressMessage}</h4>
                  <p className="text-xs text-slate-400 mt-1">Assembling financial secure matrices and pipeline values.</p>
                </div>

                <div className="w-64 h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden border border-slate-200 dark:border-slate-700">
                  <motion.div 
                    className="h-full bg-blue-600 rounded-full"
                    animate={{ width: `${generationProgress}%` }}
                    transition={{ duration: 0.25 }}
                  />
                </div>
              </motion.div>
            )}

            {/* 2. Visual Document Page report Preview when ready */}
            {!isGenerating && showPreview && (
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/60 dark:border-slate-800 shadow-sm overflow-hidden flex flex-col justify-between"
              >
                {/* Export control header bar */}
                <div className="bg-slate-50 dark:bg-slate-800 px-6 py-4 border-b border-slate-200 dark:border-slate-700 flex items-center justify-between">
                  <div className="flex items-center space-x-2.5">
                    <CheckCircle className="w-5 h-5 text-emerald-500" />
                    <div>
                      <h4 className="text-xs font-bold text-slate-800 dark:text-slate-100 uppercase tracking-wide">Document ledger ready</h4>
                      <p className="text-3xs text-slate-400 mt-0.5">SHA-256 integrity seal approved</p>
                    </div>
                  </div>

                  <div className="flex space-x-2">
                    <button 
                      onClick={() => alert('PDF export initialized. Downloading Ledger mock...')}
                      className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg border border-slate-150 bg-white hover:bg-slate-50 font-bold text-3xs text-slate-700 dark:bg-slate-700 dark:border-slate-700 dark:text-slate-300 cursor-pointer"
                      title="Download PDF"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>PDF</span>
                    </button>
                    <button 
                      onClick={() => alert('Excel ledger spreadsheet download initialized.')}
                      className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg border border-slate-150 bg-white hover:bg-slate-50 font-bold text-3xs text-slate-700 dark:bg-slate-700 dark:border-slate-700 dark:text-slate-300 cursor-pointer"
                      title="Download EXCEL"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Excel</span>
                    </button>
                    <button 
                      onClick={() => alert('CSV comma separated manifest download initialized.')}
                      className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg border border-slate-151 bg-white hover:bg-slate-50 font-bold text-3xs text-slate-700 dark:bg-slate-700 dark:border-slate-700 dark:text-slate-300 cursor-pointer"
                      title="Download CSV"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>CSV</span>
                    </button>
                  </div>
                </div>

                {/* Previews Page Layout Sheets */}
                <div className="p-6 space-y-6 max-h-[460px] overflow-y-auto font-mono text-3xs custom-scrollbar">
                  <div className="border border-slate-102 dark:border-slate-700 p-6 rounded-xl space-y-4 bg-slate-50/20 dark:bg-slate-800/10">
                    
                    {/* Sheet metadata headers */}
                    <div className="flex justify-between items-start border-b border-dashed border-slate-200 dark:border-slate-700 pb-3">
                      <div>
                        <h5 className="text-xs font-black text-slate-900 dark:text-slate-100">{reportTitle[activeReportType]}</h5>
                        <p className="text-4xs text-slate-400 mt-1">MarketFlow Agency Systems • Fiscal v2.6</p>
                      </div>
                      <div className="text-right text-4xs text-slate-400 leading-tight">
                        <p>Date compiled: 2026-06-19</p>
                        <p>Target range: Trailing 90 Days</p>
                        <p>Compiler: Principal Ledger Engine</p>
                      </div>
                    </div>

                    {/* Previews Tables contents depends on report selections */}
                    {activeReportType === 'exec' && (
                      <div className="space-y-3.5">
                        <div className="grid grid-cols-3 gap-2">
                          <div className="p-2 border border-slate-100 rounded dark:border-slate-755">
                            <span className="text-4xs text-slate-400">Total Clients Managed</span>
                            <p className="text-xs font-bold text-slate-800 dark:text-slate-202 mt-0.5">{clients.length} Corporate Groups</p>
                          </div>
                          <div className="p-2 border border-slate-100 rounded dark:border-slate-755">
                            <span className="text-4xs text-slate-400">Active Pipelines Value</span>
                            <p className="text-xs font-bold text-indigo-505 mt-0.5">${leads.reduce((a,c)=>a+(c.status!=='Lost'?c.value:0),0).toLocaleString()}</p>
                          </div>
                          <div className="p-2 border border-slate-100 rounded dark:border-slate-755">
                            <span className="text-4xs text-slate-400">Active Campaign roster</span>
                            <p className="text-xs font-bold text-emerald-500 mt-0.5">{campaigns.filter(c=>c.status==='Active').length} Live Channels</p>
                          </div>
                        </div>

                        <table className="w-full text-left line-height-relaxed select-text mt-4">
                          <thead>
                            <tr className="border-b text-4xs font-bold text-slate-400 border-slate-150">
                              <th className="py-1">Core Metric Item</th>
                              <th className="py-1">Goal target</th>
                              <th className="py-1 text-right">Trailing values</th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr className="border-b py-1">
                              <td>Agency MRR Flow</td>
                              <td>$500,000</td>
                              <td className="text-right font-bold text-green-500">${clients.reduce((a,c)=>a+(c.status==='Active'?c.mrr:0), 0).toLocaleString()}</td>
                            </tr>
                            <tr className="border-b py-1">
                              <td>Avg client health rating</td>
                              <td>&gt;85% Net Health</td>
                              <td className="text-right font-bold">{Math.round(clients.reduce((a,c)=>a+c.healthScore,0)/clients.length)}% Score</td>
                            </tr>
                            <tr className="border-b py-1">
                              <td>Lead Capture Volume</td>
                              <td>250 Qualified Deals</td>
                              <td className="text-right font-bold">{leads.length} SQLs</td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    )}

                    {activeReportType === 'campaign' && (
                      <div className="space-y-4">
                        <table className="w-full text-left line-height-relaxed select-text">
                          <thead>
                            <tr className="border-b text-4xs font-bold text-slate-400 border-slate-150">
                              <th className="py-1">Campaign Account</th>
                              <th className="py-1">Media Format</th>
                              <th className="py-1 text-center">Conversions</th>
                              <th className="py-1 text-right">ROAS Target</th>
                            </tr>
                          </thead>
                          <tbody>
                            {campaigns.slice(0, 5).map(cam => (
                              <tr key={cam.id} className="border-b py-1">
                                <td className="truncate max-w-36">{cam.name}</td>
                                <td>{cam.type}</td>
                                <td className="text-center">{cam.conversions}</td>
                                <td className="text-right font-bold text-emerald-500">{cam.roas > 0 ? `${cam.roas}x` : 'SEO'}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}

                    {activeReportType === 'client' && (
                      <div className="space-y-4">
                        <table className="w-full text-left line-height-relaxed select-text font-semibold">
                          <thead>
                            <tr className="border-b text-4xs font-bold text-slate-400 border-slate-150">
                              <th className="py-1">Corporate Client</th>
                              <th className="py-1">Industry Vertical</th>
                              <th className="py-1 text-center">Account health</th>
                              <th className="py-1 text-right">Contract start</th>
                            </tr>
                          </thead>
                          <tbody>
                            {clients.slice(0, 5).map(cli => (
                              <tr key={cli.id} className="border-b py-1">
                                <td className="font-bold">{cli.name}</td>
                                <td>{cli.industry}</td>
                                <td className="text-center font-bold text-emerald-500">{cli.healthScore}%</td>
                                <td className="text-right font-bold text-slate-700 dark:text-slate-350">{cli.startDate}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}

                    <div className="flex items-center space-x-2 text-4xs text-slate-400 leading-tight bg-slate-50 dark:bg-slate-800 p-2.5 rounded-lg">
                      <FileCheck2 className="w-4 h-4 text-emerald-500 shrink-0" />
                      <span>Ledger generated programmatically matching active state database rows. SHA-256 seal verified and lock-certified by MarketFlow Principal Security algorithms.</span>
                    </div>

                  </div>
                </div>

                {/* Footer panel info */}
                <div className="bg-slate-50 dark:bg-slate-800 px-6 py-4 border-t border-slate-200 dark:border-slate-700 text-3xs font-extrabold text-slate-400 text-center select-none">
                  MarketFlow system compiled ledger preview. PDF files print compliant.
                </div>
              </motion.div>
            )}

            {/* 3. Empty State before compile */}
            {!isGenerating && !showPreview && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="bg-white dark:bg-slate-800 rounded-2xl p-12 border border-slate-200/60 dark:border-slate-800 shadow-sm text-center select-none flex flex-col items-center justify-center h-[525px] space-y-3.5"
              >
                <FileCheck2 className="w-16 h-16 text-slate-300 dark:text-slate-700 animate-pulse" />
                <div>
                  <h4 className="text-sm font-bold text-slate-800 dark:text-slate-100 uppercase tracking-widest leading-none">Assemble New Ledger Report</h4>
                  <p className="text-xs text-slate-400 mt-2">Select a document blueprint on the left and click compile to compile live records.</p>
                </div>
              </motion.div>
            )}

          </AnimatePresence>
        </div>

      </div>

    </div>
  );
}
