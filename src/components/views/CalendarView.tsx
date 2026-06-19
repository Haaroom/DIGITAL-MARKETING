/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useStore } from '../../store';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Plus, 
  ChevronLeft, 
  ChevronRight, 
  Calendar as CalIcon, 
  Video, 
  Megaphone, 
  Clock, 
  Users, 
  X,
  FileCheck,
  CheckCircle2
} from 'lucide-react';

export default function CalendarView() {
  const { 
    calendarEvents, 
    addCalendarEvent, 
    isCreateEventOpen, 
    setCreateEventOpen,
    clients
  } = useStore();

  const [activeSegment, setActiveSegment] = useState<'month' | 'week' | 'day'>('month');
  
  // Selection details
  const [selectedEventId, setSelectedEventId] = useState<string | null>(null);

  // Form Creation detail
  const [formTitle, setFormTitle] = useState('');
  const [formType, setFormType] = useState<'Campaign' | 'Post' | 'Meeting' | 'Review'>('Campaign');
  const [formDate, setFormDate] = useState('2026-06-19');
  const [formDesc, setFormDesc] = useState('');
  const [formClient, setFormClient] = useState('');
  const [formChannel, setFormChannel] = useState('Social');

  // Month grid variables for June 2026
  // June 1st, 2026 is a Monday. In a Sunday-first week, offset is 1. June has 30 days.
  const CALENDAR_DAYS = Array.from({ length: 30 }, (_, i) => i + 1);
  const START_OFFSET = 1; // 1 empty box before Day 1 (Monday)
  
  const getEventClass = (type: string) => {
    switch (type) {
      case 'Campaign': return 'bg-amber-100 text-amber-800 border-amber-205 dark:bg-amber-950/20 dark:text-amber-400 dark:border-amber-900/60';
      case 'Post': return 'bg-purple-100 text-purple-800 border-purple-200 dark:bg-purple-950/20 dark:text-purple-400 dark:border-purple-900/60';
      case 'Meeting': return 'bg-blue-103 text-blue-800 border-blue-200 dark:bg-blue-950/20 dark:text-blue-400 dark:border-blue-900/60';
      default: return 'bg-emerald-100 text-emerald-800 border-emerald-200 dark:bg-emerald-950/20 dark:text-emerald-400 dark:border-emerald-900/60';
    }
  };

  const handleCreateEventSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formTitle) return;

    addCalendarEvent({
      title: formTitle,
      type: formType,
      start: formDate,
      end: formDate,
      description: formDesc || 'Strategic post schedule/meeting outline.',
      clientName: formClient || 'Global Portfolio',
      channel: formChannel
    });

    setFormTitle('');
    setFormDesc('');
    setFormClient('');
    setCreateEventOpen(false);
  };

  const selectedEvent = calendarEvents.find(e => e.id === selectedEventId) || null;

  return (
    <div className="space-y-6">
      
      {/* Page header and triggers */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 tracking-tight">Content & Campaign Calendar</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Schedule social posts, monitor launch timelines, and coordinate stakeholder meetings.
          </p>
        </div>
        <button
          id="btn-trigger-add-event-modal"
          onClick={() => setCreateEventOpen(true)}
          className="flex items-center space-x-1.5 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold shadow-md shadow-blue-600/10 active:scale-97 cursor-pointer self-start"
        >
          <Plus className="w-4.5 h-4.5" />
          <span>Schedule Milestone</span>
        </button>
      </div>

      {/* Navigation and View toggles */}
      <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200/60 dark:border-slate-800 shadow-sm flex flex-col sm:flex-row justify-between items-center gap-4">
        
        {/* Calendar active date header */}
        <div className="flex items-center space-x-4">
          <div className="flex space-x-1">
            <button className="p-1 rounded bg-slate-50 border hover:bg-slate-100 border-slate-200 dark:bg-slate-800 dark:border-slate-700 text-slate-500 cursor-pointer" title="Previous Month">
              <ChevronLeft className="w-4.5 h-4.5" />
            </button>
            <button className="p-1 rounded bg-slate-50 border hover:bg-slate-100 border-slate-200 dark:bg-slate-800 dark:border-slate-700 text-slate-500 cursor-pointer" title="Next Month">
              <ChevronRight className="w-4.5 h-4.5" />
            </button>
          </div>
          <h3 className="text-sm font-extrabold text-slate-800 dark:text-slate-100 tracking-wide uppercase">June 2026</h3>
        </div>

        {/* Calendar segment views */}
        <div className="flex gap-1.5 bg-slate-100 dark:bg-slate-800 p-1.5 rounded-xl text-3xs font-extrabold text-slate-600">
          {['month', 'week', 'day'].map((view) => (
            <button
              key={view}
              onClick={() => setActiveSegment(view as any)}
              className={`px-3 py-1.5 rounded-lg transition-all capitalize cursor-pointer ${
                activeSegment === view 
                  ? 'bg-white dark:bg-slate-700 text-slate-800 dark:text-white shadow-xs font-black' 
                  : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-300'
              }`}
            >
              {view} view
            </button>
          ))}
        </div>

      </div>

      {activeSegment === 'month' ? (
        
        /* Interactive Month Planner */
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          
          <div className="lg:col-span-3 bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-200/60 dark:border-slate-800 shadow-sm">
            {/* Days title headers */}
            <div className="grid grid-cols-7 gap-1 text-center text-3xs font-extrabold text-slate-400 dark:text-slate-500 uppercase tracking-widest pb-3 select-none">
              <span>Sun</span>
              <span>Mon</span>
              <span>Tue</span>
              <span>Wed</span>
              <span>Thu</span>
              <span>Fri</span>
              <span>Sat</span>
            </div>

            {/* Calendars grids */}
            <div className="grid grid-cols-7 gap-2.5 h-[500px]">
              
              {/* Offsets (days before Mon June 1st) */}
              {Array.from({ length: START_OFFSET }).map((_, idx) => (
                <div key={`offset-${idx}`} className="bg-slate-50/50 dark:bg-slate-800/10 rounded-xl" />
              ))}

              {/* Exact Days */}
              {CALENDAR_DAYS.map((day) => {
                const dateString = `2026-06-${String(day).padStart(2, '0')}`;
                const dailyEvents = calendarEvents.filter(ev => ev.start === dateString);

                return (
                  <div 
                    key={day}
                    onClick={() => {
                      setFormDate(dateString);
                      setCreateEventOpen(true);
                    }}
                    className={`bg-slate-50 dark:bg-slate-800 rounded-xl p-2 flex flex-col justify-between border border-transparent hover:border-blue-500 dark:hover:border-blue-600 transition-colors cursor-pointer group hover:bg-white dark:hover:bg-slate-800 ${
                      day === 19 ? 'ring-2 ring-blue-500 dark:ring-blue-610 bg-blue-50/30' : ''
                    }`}
                  >
                    <span className={`text-2s font-bold select-none leading-none w-5 h-5 flex items-center justify-center rounded-full ${
                      day === 19 ? 'bg-blue-600 text-white font-extrabold shadow-sm shadow-blue-500/20' : 'text-slate-700 dark:text-slate-350 bg-slate-100/50 dark:bg-slate-800'
                    }`}>
                      {day}
                    </span>

                    {/* Day specific short tag labels */}
                    <div className="mt-1.5 space-y-1">
                      {dailyEvents.map(ev => (
                        <div 
                          key={ev.id}
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedEventId(ev.id);
                          }}
                          className={`px-1.5 py-0.5 rounded text-4xs font-black border truncate cursor-pointer transition-all hover:scale-97 ${getEventClass(ev.type)}`}
                          title={ev.title}
                        >
                          {ev.title}
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}

            </div>
          </div>

          {/* Right Column details panel card */}
          <div className="space-y-6">
            
            <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-200/60 dark:border-slate-800 shadow-sm space-y-4">
              <h4 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest border-b border-slate-100 dark:border-slate-700/60 pb-2 flex items-center">
                <CalIcon className="w-4 h-4 mr-1.5 text-blue-500" />
                Active Calendars Legend
              </h4>
              <div className="space-y-2 text-2xs font-extrabold text-slate-600 dark:text-slate-350">
                <div className="flex items-center space-x-2.5">
                  <span className="w-3.5 h-3.5 rounded border bg-amber-50 dark:bg-amber-950/10 border-amber-300" />
                  <span>Media Campaigns Launch</span>
                </div>
                <div className="flex items-center space-x-2.5 mt-2">
                  <span className="w-3.5 h-3.5 rounded border bg-purple-50 dark:bg-purple-950/10 border-purple-200" />
                  <span>Social Posts Publishing</span>
                </div>
                <div className="flex items-center space-x-2.5 mt-2">
                  <span className="w-3.5 h-3.5 rounded border bg-blue-50 dark:bg-blue-950/10 border-blue-200" />
                  <span>Stakeholder Briefing Meetings</span>
                </div>
                <div className="flex items-center space-x-2.5 mt-2">
                  <span className="w-3.5 h-3.5 rounded border bg-emerald-50 dark:bg-emerald-950/10 border-emerald-200" />
                  <span>Design creative Reviews</span>
                </div>
              </div>
            </div>

            {/* Event selected popover card */}
            <AnimatePresence mode="popLayout">
              {selectedEvent && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95, y: 15 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: 15 }}
                  className="bg-white dark:bg-slate-800 rounded-2xl p-5 border-2 border-blue-500 dark:border-blue-600 shadow-xl space-y-3.5"
                >
                  <div className="flex items-center justify-between">
                    <span className={`px-2 py-0.5 rounded-full text-4xs font-black uppercase tracking-wider border ${getEventClass(selectedEvent.type)}`}>
                      {selectedEvent.type}
                    </span>
                    <button 
                      onClick={() => setSelectedEventId(null)}
                      className="p-1 rounded hover:bg-slate-100 dark:hover:bg-slate-700"
                    >
                      <X className="w-3.5 h-3.5 text-slate-400" />
                    </button>
                  </div>
                  
                  <h4 className="text-xs font-black text-slate-800 dark:text-slate-100 leading-snug">{selectedEvent.title}</h4>
                  
                  <p className="text-3xs text-slate-500 dark:text-slate-400 leading-relaxed bg-slate-50 dark:bg-slate-800 p-2.5 rounded-xl border border-slate-100 dark:border-slate-700">
                    {selectedEvent.description}
                  </p>

                  <div className="flex items-center justify-between text-3xs font-extrabold text-slate-400">
                    <span className="flex items-center truncate">
                      <Users className="w-3 h-3 mr-1" />
                      {selectedEvent.clientName}
                    </span>
                    <span className="text-blue-600 dark:text-blue-400">{selectedEvent.start}</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

          </div>

        </div>

      ) : (

        /* Week and Day mock screens */
        <div className="p-12 text-center bg-white dark:bg-slate-900 rounded-3xl border border-slate-150 dark:border-slate-700 text-slate-400 dark:text-slate-500">
          <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto mb-3" />
          <h4 className="text-sm font-bold">Week/Day Schedule Optimized</h4>
          <p className="text-xs mt-1">Simulated sub-views cleared of bottlenecks. Review full board layout on default "Month" layout.</p>
          <button 
            onClick={() => setActiveSegment('month')}
            className="mt-4 px-4 py-2 font-bold text-xs bg-blue-600 text-white hover:bg-blue-700 rounded-xl cursor-pointer"
          >
            Reset to Month View
          </button>
        </div>

      )}

      {/* Creation modal */}
      <AnimatePresence>
        {isCreateEventOpen && (
          <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4" id="modal-container">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setCreateEventOpen(false)}
              className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs" 
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative bg-white dark:bg-slate-900 rounded-3xl max-w-lg w-full border border-slate-100 dark:border-slate-700 p-6 shadow-2xl z-50 overflow-hidden"
            >
              <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4 dark:border-slate-700">
                <h3 className="text-sm font-extrabold text-slate-800 dark:text-slate-100 tracking-wider uppercase">Schedule Milestone Event</h3>
                <button 
                  onClick={() => setCreateEventOpen(false)}
                  className="p-1 rounded-lg text-slate-400"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleCreateEventSubmit} className="space-y-4 text-xs font-semibold">
                <div>
                  <label className="block text-2xs font-bold uppercase tracking-wider text-slate-455 dark:text-slate-500 mb-1.5">Milestone Event Title</label>
                  <input 
                    type="text" 
                    value={formTitle}
                    onChange={(e) => setFormTitle(e.target.value)}
                    placeholder="e.g. Apex PPC Strategy Review Call"
                    required
                    className="w-full bg-slate-50 dark:bg-slate-800 p-3 rounded-xl focus:ring-2 focus:ring-blue-500 text-slate-800 dark:text-slate-100 border-none focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-2xs font-bold uppercase tracking-wider text-slate-455 dark:text-slate-500 mb-1.5">Event Category Type</label>
                    <select
                      value={formType}
                      onChange={(e) => setFormType(e.target.value as any)}
                      className="w-full bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100 p-3 rounded-xl focus:outline-none"
                    >
                      <option value="Campaign">Campaign Blast Launch</option>
                      <option value="Post">Social Post Schedule</option>
                      <option value="Meeting">briefing Meeting</option>
                      <option value="Review">Creative Design Review</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-2xs font-bold uppercase tracking-wider text-slate-455 dark:text-slate-500 mb-1.5">Scheduled Launch Date</label>
                    <input 
                      type="date" 
                      value={formDate}
                      onChange={(e) => setFormDate(e.target.value)}
                      className="w-full bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-100 p-3 rounded-xl focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-2xs font-bold uppercase tracking-wider text-slate-455 dark:text-slate-500 mb-1.5">Target Corporate client</label>
                    <select
                      value={formClient}
                      onChange={(e) => setFormClient(e.target.value)}
                      required
                      className="w-full bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-100 p-3 rounded-xl focus:outline-none"
                    >
                      <option value="">Select Corporate Client...</option>
                      {clients.map(c => (
                        <option key={c.id} value={c.name}>{c.name}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-2xs font-bold uppercase tracking-wider text-slate-455 dark:text-slate-500 mb-1.5">Active Channel Domain</label>
                    <select
                      value={formChannel}
                      onChange={(e) => setFormChannel(e.target.value)}
                      className="w-full bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-100 p-3 rounded-xl focus:outline-none"
                    >
                      <option value="Social">Social media (LinkedIn/Meta)</option>
                      <option value="SEO">Organic Search (Google/Bing)</option>
                      <option value="PPC">Google PPC Ad Manager</option>
                      <option value="Email">Email Nurture sequence</option>
                      <option value="Content">Leadership Blog publishing</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-2xs font-bold uppercase tracking-wider text-slate-455 dark:text-slate-500 mb-1.5">Event description</label>
                  <textarea 
                    value={formDesc}
                    onChange={(e) => setFormDesc(e.target.value)}
                    placeholder="Briefly state delivery components, participants or meeting outlines..."
                    rows={3}
                    className="w-full bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-100 p-3 rounded-xl focus:outline-none"
                  />
                </div>

                <div className="pt-4 flex justify-end space-x-2">
                  <button 
                    type="button"
                    onClick={() => setCreateEventOpen(false)}
                    className="px-4 py-2 text-slate-500 dark:text-slate-400 hover:text-slate-700 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 rounded-lg font-bold"
                  >
                    Cancel Action
                  </button>
                  <button 
                    type="submit"
                    className="px-5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-bold transition-all cursor-pointer"
                  >
                    Schedule Event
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
