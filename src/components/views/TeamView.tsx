/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { useStore } from '../../store';
import { motion } from 'motion/react';
import { 
  CheckCircle, 
  Clock, 
  Mail, 
  Award, 
  Layers, 
  HelpCircle, 
  AlertCircle,
  TrendingUp,
  UserCheck
} from 'lucide-react';

export default function TeamView() {
  const { teamMembers } = useStore();
  const [deptFilter, setDeptFilter] = useState('all');

  const filteredTeam = deptFilter === 'all' 
    ? teamMembers 
    : teamMembers.filter(member => member.department === deptFilter);

  const getAvailabilityClass = (avail: string) => {
    switch (avail) {
      case 'Available': return 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/20 dark:text-emerald-400 border-emerald-200';
      case 'Busy': return 'bg-amber-100 text-amber-800 dark:bg-amber-950/20 dark:text-amber-400 border-amber-200';
      default: return 'bg-red-100 text-red-700 dark:bg-red-950/20 dark:text-red-400 border-red-200';
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Title Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 tracking-tight">Operations Team Directory</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Audit team workloads, availability statuses, professional skill sets, and performance KPIs.
          </p>
        </div>
      </div>

      {/* Department Filter tabs */}
      <div className="bg-white dark:bg-slate-900 p-3 rounded-2xl border border-slate-200/60 dark:border-slate-800 shadow-sm flex flex-wrap gap-2">
        {['all', 'Marketing', 'Creative', 'Engineering', 'Sales', 'Executive'].map((dept) => (
          <button
            key={dept}
            onClick={() => setDeptFilter(dept)}
            className={`px-4 py-2 text-xs font-bold rounded-xl transition-all capitalize cursor-pointer ${
              deptFilter === dept 
                ? 'bg-blue-600 text-white shadow-md shadow-blue-600/10' 
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            {dept === 'all' ? 'All Departments' : dept}
          </button>
        ))}
      </div>

      {/* Grid of Team Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredTeam.map((member, i) => {
          return (
            <motion.div
              id={`team-card-${member.id}`}
              key={member.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.2, delay: i * 0.05 }}
              whileHover={{ y: -4, scale: 1.02 }}
              className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200/60 dark:border-slate-800 shadow-sm flex flex-col justify-between"
            >
              <div>
                {/* Meta details */}
                <div className="flex justify-between items-start">
                  <span className={`px-2 py-0.5 rounded-full text-4xs font-black uppercase tracking-wider border ${getAvailabilityClass(member.availability)}`}>
                    {member.availability}
                  </span>
                  <div className="text-right">
                    <span className="text-4xs text-slate-400 font-bold block uppercase tracking-wider">Perf Index</span>
                    <span className="text-xs font-black text-slate-800 dark:text-slate-100 flex items-center justify-end mt-0.5">
                      <Award className="w-3.5 h-3.5 text-amber-500 mr-1" />
                      {member.performance}%
                    </span>
                  </div>
                </div>

                {/* Profile Photo and name */}
                <div className="text-center mt-4">
                  <div className="relative inline-block select-none">
                    <img 
                      src={member.avatar} 
                      alt={member.name}
                      referrerPolicy="no-referrer"
                      className="w-16 h-16 rounded-full object-cover mx-auto ring-4 ring-slate-50 dark:ring-slate-800 shadow-md"
                    />
                    <span className={`absolute bottom-0 right-1 block h-3.5 w-3.5 rounded-full ring-2 ring-white dark:ring-slate-900 ${
                      member.availability === 'Available' ? 'bg-green-400' :
                      member.availability === 'Busy' ? 'bg-amber-400' : 'bg-red-400'
                    }`} />
                  </div>

                  <h4 className="text-xs font-bold text-slate-800 dark:text-slate-100 mt-3">{member.name}</h4>
                  <p className="text-3xs text-slate-400 dark:text-slate-500 uppercase tracking-widest mt-0.5 font-extrabold">{member.role}</p>

                  <p className="text-3xs text-slate-400 dark:text-slate-400 mt-2 flex items-center justify-center">
                    <Mail className="w-3.5 h-3.5 mr-1 text-slate-400 shrink-0" />
                    <span className="truncate">{member.email}</span>
                  </p>
                </div>

                {/* Skills section */}
                <div className="mt-4 border-t border-slate-100 dark:border-slate-800/80 pt-3">
                  <span className="text-4xs text-slate-400 font-bold uppercase tracking-wider block mb-1.5">Domain Skills Matrix</span>
                  <div className="flex flex-wrap gap-1">
                    {member.skills.map(sk => (
                      <span key={sk} className="text-4xs font-bold px-1.5 py-0.5 rounded bg-slate-50 dark:bg-slate-800 text-slate-500 dark:text-slate-400">
                        {sk}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Workload and capacity meter */}
              <div className="mt-5 pt-3 border-t border-slate-100 dark:border-slate-800/80">
                <div className="flex justify-between items-center text-3xs font-extrabold text-slate-400 dark:text-slate-500 mb-1">
                  <span>Workload Capacity</span>
                  <span className={member.capacity > 85 ? 'text-amber-500' : 'text-blue-500'}>{member.capacity}%</span>
                </div>
                <div className="w-full h-1 bg-slate-50 dark:bg-slate-700/70 rounded-full overflow-hidden">
                  <div 
                    className={`h-full rounded-full ${member.capacity > 85 ? 'bg-amber-500' : 'bg-blue-600'}`}
                    style={{ width: `${member.capacity}%` }}
                  />
                </div>
                <div className="flex items-center justify-between text-4xs text-slate-400 font-bold mt-2">
                  <span className="flex items-center">
                    <Clock className="w-3 h-3 text-slate-400 mr-1" />
                    {member.activeTasks} Active Tasks
                  </span>
                  <span>{member.completedTasks} Closed Cases</span>
                </div>
              </div>

            </motion.div>
          );
        })}
      </div>

    </div>
  );
}
