/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { useStore } from '../../store';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, 
  Send, 
  RefreshCw, 
  User, 
  Compass, 
  Lightbulb, 
  AlertTriangle, 
  Flame,
  Info
} from 'lucide-react';

interface ChatMessage {
  id: string;
  sender: 'user' | 'agent';
  text: string;
  timestamp: string;
}

export default function AIAssistantView() {
  const { clients, campaigns, leads } = useStore();
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'agent',
      text: "Salutations, Agency Principal. I am the Quantum AI Counsel. I have evaluated your client rosters, active campaign expenditures, and CRM pipeline streams. Ask me for critical diagnostics, ad burndown warnings or client health reports.",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [userInput, setUserInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userInput.trim()) return;

    const userMsgText = userInput.trim();
    const newMsg: ChatMessage = {
      id: Math.random().toString(),
      sender: 'user',
      text: userMsgText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, newMsg]);
    setUserInput('');
    setIsTyping(true);

    // Simulate smart agent responses that parse state fields
    setTimeout(() => {
      let agentResponse = "I have recognized your prompt, but am auditing further records. Ask about 'high-risk accounts' or 'media spend totals' to trigger specific structural lookups.";
      
      const normalized = userMsgText.toLowerCase();

      if (normalized.includes('high-risk') || normalized.includes('risk') || normalized.includes('health')) {
        const atRisk = clients.filter(c => c.healthScore < 80);
        if (atRisk.length > 0) {
          agentResponse = `**Client Account Risk Audit**: Identified ${atRisk.length} active client accounts displaying health scores below critical 80% threshold:\n\n${atRisk.map(c => `- **${c.name}** is at **${c.healthScore}% health** (represented by ${c.contactName}). Major threat: resource blockages.`).join('\n')}\n\n*Action suggested*: Trigger immediate client briefing calls on the content calendar.`;
        } else {
          agentResponse = "Excellent news! All active corporate managed client accounts are currently maintaining a secure health rating above the 80% threshold. No immediate risk mitigation necessary.";
        }
      } else if (normalized.includes('spend') || normalized.includes('budget') || normalized.includes('finance')) {
        const totalAllocated = campaigns.reduce((acc, c) => acc + c.budget, 0);
        const totalBurned = campaigns.reduce((acc, c) => acc + c.spent, 0);
        const percentage = Math.round((totalBurned / totalAllocated) * 100);
        agentResponse = `**SaaS Media Spend Matrix**:\n- Total Allotted Portfolio Budget: **$${totalAllocated.toLocaleString()}**\n- Cash burned to date: **$${totalBurned.toLocaleString()}**\n- Budget burn-rate: **${percentage}%**\n\n*Analysis*: Media channels are pacing within secure limits. Highly recommend adding more leads to won status to generate next-quarter billing capacity.`;
      } else if (normalized.includes('lead') || normalized.includes('funnel') || normalized.includes('value')) {
        const sumValue = leads.filter(l => l.status !== 'Lost').reduce((acc, l) => acc + l.value, 0);
        const hotLeads = leads.filter(l => l.status === 'New' || l.status === 'Qualified');
        agentResponse = `**Current Pipeline Diagnostics**:\n- Cumulative Pipeline Contract Value: **$${sumValue.toLocaleString()}** (Excluding lost cases)\n- Hot prospective targets: **${hotLeads.length} deals** in New/Qualified stages.\n\n*Strategic suggestion*: Draft custom proposal sheets in the Reports Lounge for **${hotLeads.slice(0,2).map(l=>l.company).join(', ')}** to lock down this revenue.`;
      } else if (normalized.includes('hello') || normalized.includes('hi')) {
        agentResponse = "Greetings! Ask me about: 'high-risk accounts', 'media spend diagnostics', or 'lead funnels value'.";
      }

      const agentMsg: ChatMessage = {
        id: Math.random().toString(),
        sender: 'agent',
        text: agentResponse,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, agentMsg]);
      setIsTyping(false);
    }, 1000);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 h-[calc(100vh-140px)]">
      
      {/* Left panel: Recommended prompt widgets */}
      <div className="space-y-4 lg:col-span-1 flex flex-col justify-between">
        <div className="space-y-4">
          <div className="bg-slate-900 text-white rounded-2xl p-5 border border-slate-800 shadow-xl relative overflow-hidden shrink-0 select-none">
            <span className="absolute -right-2 -bottom-2 opacity-5 blur-xs">
              <Sparkles className="w-32 h-32 text-blue-500" />
            </span>
            <div className="flex items-center space-x-2 text-xs font-black uppercase tracking-widest text-blue-400">
              <Sparkles className="w-4 h-4 text-blue-400 animate-spin" />
              <span>Quantum Intelligence</span>
            </div>
            <h3 className="text-sm font-bold text-slate-100 uppercase mt-2.5">AI Coprocessor</h3>
            <p className="text-3xs text-slate-400 mt-2 leading-relaxed font-semibold">
              Leverage stateful diagnostic models tracing active clients, high-risk ratios, and deal pipelines to counsel marketing decisions.
            </p>
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-200/60 dark:border-slate-800 shadow-sm space-y-3 shrink-0">
            <h5 className="text-3xs font-extrabold uppercase tracking-widest text-slate-400 dark:text-slate-500">Suggested Inquiries</h5>
            
            <div className="space-y-2 text-3xs font-bold text-slate-701 dark:text-slate-350">
              {[
                { text: 'Isolate High-Risk Client Accounts', param: 'risk' },
                { text: 'Analyze Campaign Spend Burn-Rate', param: 'spend' },
                { text: 'Evaluate Lead Funnel Potentials', param: 'funnel' }
              ].map((rec, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setUserInput(rec.text);
                  }}
                  className="w-full text-left p-2.5 rounded-xl border border-slate-150/50 hover:border-blue-500 dark:border-slate-800 dark:hover:border-blue-600 bg-slate-50/50 hover:bg-slate-50 dark:bg-slate-900/60 font-semibold cursor-pointer flex items-center gap-2"
                >
                  <Compass className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                  <span>{rec.text}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-blue-600/5 dark:bg-slate-900 border border-blue-500/10 p-3.5 rounded-2xl text-4xs leading-relaxed font-semibold text-slate-500 dark:text-slate-400">
          <Info className="w-4.5 h-4.5 text-blue-500 mb-1" />
          <span>This diagnostic console accesses Zustand store data tables directly to maintain real-time mathematical validation against client directories.</span>
        </div>
      </div>

      {/* Right panel: Modern visual conversation log scroll */}
      <div className="lg:col-span-3 bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-3xl shadow-sm flex flex-col justify-between overflow-hidden h-full">
        
        {/* Chat message header log */}
        <div className="p-4 bg-slate-50 dark:bg-slate-800 border-b border-slate-100 dark:border-slate-700 flex items-center justify-between select-none">
          <div className="flex items-center space-x-2.5">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-420 block animate-pulse" />
            <h4 className="text-xs font-bold text-slate-800 dark:text-slate-100 uppercase tracking-widest leading-none">Diagnostic Chat Session</h4>
          </div>
          <button 
            onClick={() => setMessages([messages[0]])}
            className="p-1 px-2.5 border rounded-lg text-4xs font-bold text-slate-500 dark:text-slate-400 bg-white hover:bg-slate-100 dark:bg-slate-800 dark:border-slate-700 cursor-pointer"
          >
            Flush History
          </button>
        </div>

        {/* Message timeline viewport container */}
        <div className="flex-1 p-6 overflow-y-auto space-y-6 custom-scrollbar">
          {messages.map((m) => {
            const isUser = m.sender === 'user';
            return (
              <div 
                key={m.id}
                className={`flex gap-3 max-w-[85%] ${isUser ? 'ml-auto flex-row-reverse' : 'mr-auto'}`}
              >
                {/* Avatar sphere */}
                <span className={`w-9 h-9 rounded-full shrink-0 flex items-center justify-center font-bold text-xs shadow-xs select-none ${
                  isUser ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-200'
                }`}>
                  {isUser ? <User className="w-4.5 h-4.5" /> : 'Ω'}
                </span>

                {/* Message body bubbles text */}
                <div className="space-y-1">
                  <div className={`p-4 rounded-2xl text-xs whitespace-pre-wrap leading-relaxed shadow-3xs ${
                    isUser 
                      ? 'bg-blue-600 text-white rounded-tr-none font-bold' 
                      : 'bg-slate-100 dark:bg-slate-800/80 text-slate-800 dark:text-slate-200 rounded-tl-none font-semibold border border-slate-200/40 dark:border-slate-700/65'
                  }`}>
                    {m.text}
                  </div>
                  <span className={`text-[9px] text-slate-400 font-bold block ${isUser ? 'text-right' : ''}`}>
                    {m.timestamp}
                  </span>
                </div>
              </div>
            );
          })}

          {/* Typing delay indicator */}
          {isTyping && (
            <div className="flex gap-3 max-w-[80%]">
              <span className="w-9 h-9 rounded-full bg-slate-800 text-white shrink-0 flex items-center justify-center text-xs font-bold font-mono">
                Ω
              </span>
              <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-2xl rounded-tl-none border border-slate-200 flex items-center space-x-1.5 shadow-3xs shrink-0 self-start">
                <span className="w-2 h-2 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: '0ms' }} />
                <span className="w-2 h-2 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: '150ms' }} />
                <span className="w-2 h-2 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          )}

          <div ref={scrollRef} />
        </div>

        {/* Input submission footer forms */}
        <form onSubmit={handleSendMessage} className="p-4 border-t border-slate-100 dark:border-slate-700 flex gap-3.5 bg-slate-50/50 dark:bg-slate-800/20">
          <input 
            type="text" 
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
            placeholder="Query counsel database (e.g. 'high-risk accounts', 'lead funnel cost')..."
            className="flex-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 px-4 py-3 rounded-xl text-xs focus:ring-2 focus:ring-blue-500/50 focus:outline-none placeholder-slate-400 dark:placeholder-slate-500"
          />
          <button 
            type="submit"
            className="px-5 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl shadow-md cursor-pointer text-xs font-black shrink-0 flex items-center space-x-1.5 active:scale-97 transition-all"
          >
            <span>Consult</span>
            <Send className="w-3.5 h-3.5" />
          </button>
        </form>

      </div>

    </div>
  );
}
