/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Note {
  id: string;
  author: string;
  content: string;
  date: string;
}

export interface Document {
  id: string;
  name: string;
  size: string;
  uploadedAt: string;
  type: string;
}

export interface ClientActivity {
  id: string;
  action: string;
  date: string;
  user: string;
}

export interface Client {
  id: string;
  name: string;
  industry: string;
  logo: string;
  healthScore: number; // 0 to 100
  status: 'Active' | 'Onboarding' | 'Paused' | 'Inactive';
  mrr: number; // Monthly Recurring Revenue
  contractValue: number;
  contactName: string;
  contactEmail: string;
  contactPhone: string;
  startDate: string;
  campaignCount: number;
  notes: Note[];
  documents: Document[];
  activities: ClientActivity[];
}

export interface Campaign {
  id: string;
  name: string;
  clientId: string;
  clientName: string;
  type: 'SEO' | 'PPC' | 'Social' | 'Email' | 'Content' | 'Influencer';
  status: 'Active' | 'Paused' | 'Completed' | 'Draft';
  budget: number;
  spent: number;
  startDate: string;
  endDate: string;
  objective: string;
  roas: number; // Return on Ad Spend (e.g. 4.2)
  conversions: number;
  impressions: number;
  clicks: number;
  ctr: number; // Click-through rate in %
  targetAudience: string;
  channels: string[];
  progress: number; // 0 to 100
}

export interface Lead {
  id: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  status: 'New' | 'Qualified' | 'Proposal' | 'Negotiation' | 'Won' | 'Lost';
  value: number;
  source: 'Google Search' | 'LinkedIn' | 'Referral' | 'Cold Outreach' | 'Webinar' | 'Meta Ads';
  owner: string;
  logo: string;
  notes: string[];
  lastContacted: string;
  interest: string;
  priority: 'Low' | 'Medium' | 'High';
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  department: 'Marketing' | 'Creative' | 'Engineering' | 'Operations' | 'Sales' | 'Executive';
  avatar: string;
  email: string;
  activeTasks: number;
  completedTasks: number;
  capacity: number; // 0 - 100
  availability: 'Available' | 'Busy' | 'Out of Office';
  skills: string[];
  performance: number; // score 0-100
}

export interface CalendarEvent {
  id: string;
  title: string;
  type: 'Campaign' | 'Post' | 'Meeting' | 'Review';
  start: string; // ISO date string (YYYY-MM-DD)
  end: string;
  description: string;
  clientName: string;
  channel?: string;
}

export interface Invoice {
  id: string;
  invoiceNumber: string;
  clientName: string;
  amount: number;
  status: 'Paid' | 'Unpaid' | 'Overdue' | 'Draft';
  issueDate: string;
  dueDate: string;
}

export interface FinancialRecord {
  month: string;
  revenue: number;
  expenses: number;
  profit: number;
  projectedRevenue: number;
}

export interface AppNotification {
  id: string;
  title: string;
  description: string;
  category: 'Campaign' | 'Lead' | 'Finance' | 'System';
  time: string;
  read: boolean;
}

export interface MarketingGoal {
  id: string;
  metric: string;
  target: string;
  current: string;
  progress: number;
}
