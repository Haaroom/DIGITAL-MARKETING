/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Client, Campaign, Lead, TeamMember, CalendarEvent, Invoice, FinancialRecord, AppNotification, MarketingGoal } from './types';

// Helper for deterministic random generation so mock data is stable
class DeterministicRandom {
  private seed: number;
  constructor(seed: number) {
    this.seed = seed;
  }
  next(): number {
    const x = Math.sin(this.seed++) * 10000;
    return x - Math.floor(x);
  }
  nextInt(min: number, max: number): number {
    return Math.floor(this.next() * (max - min)) + min;
  }
  pick<T>(arr: T[]): T {
    return arr[this.nextInt(0, arr.length)];
  }
}

const rng = new DeterministicRandom(101);

const FIRST_NAMES = ['David', 'Sarah', 'Michael', 'Emily', 'James', 'Jessica', 'Robert', 'Ashley', 'William', 'Amanda', 'John', 'Melissa', 'Thomas', 'Jennifer', 'Charles', 'Elizabeth', 'Matthew', 'Stephanie', 'Daniel', 'Nicole', 'Christopher', 'Heather', 'Andrew', 'Tiffany', 'Joshua'];
const LAST_NAMES = ['Miller', 'Johnson', 'Smith', 'Williams', 'Brown', 'Jones', 'Davis', 'Rodriguez', 'Martinez', 'Hernandez', 'Lopez', 'Gonzalez', 'Wilson', 'Anderson', 'Thomas', 'Taylor', 'Moore', 'Jackson', 'Martin', 'Lee', 'Perez', 'Thompson', 'White', 'Harris', 'Sanchez'];

const INDUSTRIES = [
  'E-commerce & Retail',
  'Software & SaaS',
  'Healthcare & Biopharma',
  'FinTech & Banking',
  'Renewable Energy',
  'Real Estate & PropTech',
  'Logistics & Supply Chain',
  'EdTech & Education',
  'Corporate Legal Services',
  'Premium Hospitality'
];

const COMPANY_PREFIXES = ['Vanguard', 'Apex', 'Horizon', 'Frontier', 'Catalyst', 'Zenith', 'Ascent', 'Echo', 'Nexus', 'Vertex', 'Starlight', 'Velocity', 'Quantum', 'Aura', 'Summit', 'Prism', 'Beacon', 'Sovereign', 'Synergy', 'Nova'];
const COMPANY_SUFFIXES = ['SaaS', 'Digital', 'Systems', 'Retail', 'Biotech', 'Finance', 'Logistics', 'Health', 'Media', 'Solutions', 'Capital', 'Ventures', 'Global', 'Group', 'Partners', 'Energy', 'Labs', 'Aero', 'Concepts', 'Dynamics'];

const CAMPAIGN_OBJECTIVES = [
  'Increase Lead Conversions by 25%',
  'Improve Organic SEO Traffic by 45%',
  'Optimize PPC ROAS to 4.5x+',
  'Launch New Enterprise Product Tier',
  'Retarget Cart Abandonment Traffic',
  'Elevate Brand Voice & Social Share',
  'Automate B2B Email Nurturing Funnels',
  'Drive Event / Webinar Registrations',
  'Boost Local Presence & Foot Traffic'
];

// 1. Generate 52 Clients (50+)
export const clients: Client[] = [];
const clientStatusList: Client['status'][] = ['Active', 'Active', 'Active', 'Onboarding', 'Paused', 'Inactive'];

for (let i = 1; i <= 55; i++) {
  const prefix = COMPANY_PREFIXES[i % COMPANY_PREFIXES.length];
  const suffix = COMPANY_SUFFIXES[(i * 3) % COMPANY_SUFFIXES.length];
  const companyName = `${prefix} ${suffix}`;
  const industry = INDUSTRIES[i % INDUSTRIES.length];
  
  const mrr = rng.nextInt(3500, 24000);
  const contractValue = mrr * rng.nextInt(6, 12);
  const healthScore = rng.nextInt(65, 100);
  const status = i <= 40 ? 'Active' : clientStatusList[i % clientStatusList.length];
  
  const contactFirst = FIRST_NAMES[i % FIRST_NAMES.length];
  const contactLast = LAST_NAMES[(i * 2) % LAST_NAMES.length];
  const contactName = `${contactFirst} ${contactLast}`;
  const contactEmail = `${contactFirst.toLowerCase()}.${contactLast.toLowerCase()}@${companyName.replace(/\s+/g, '').toLowerCase()}.com`;
  const contactPhone = `+1 (555) ${rng.nextInt(200, 999)}-${rng.nextInt(1000, 9999)}`;
  const campaignCount = rng.nextInt(1, 4);
  const startYear = rng.nextInt(2023, 2026);
  const startMonth = String(rng.nextInt(1, 12)).padStart(2, '0');
  const startDay = String(rng.nextInt(1, 28)).padStart(2, '0');
  const startDate = `${startYear}-${startMonth}-${startDay}`;

  clients.push({
    id: `cli-${i}`,
    name: companyName,
    industry,
    logo: `https://images.unsplash.com/photo-${1500000000000 + (i * 20000)}?w=100&h=100&fit=crop&q=80`, // Reliable generic unsplash photos or fallback initials icon
    healthScore,
    status,
    mrr,
    contractValue,
    contactName,
    contactEmail,
    contactPhone,
    startDate,
    campaignCount,
    notes: [
      {
        id: `note-${i}-1`,
        author: 'Sarah Jenkins (Account Lead)',
        content: `Completed the onboarding session. client is highly focused on optimizing their PPC spent and achieving a target ROAS of 4.0x. Scheduled Q4 review.`,
        date: '2026-05-12'
      },
      {
        id: `note-${i}-2`,
        author: 'David Vance (SEO Lead)',
        content: `Delivered keyword research cluster analysis. Competitor gap is significant in high-intent keyword directories. Beginning backlink outreach campaigns.`,
        date: '2026-06-02'
      }
    ],
    documents: [
      { id: `doc-${i}-1`, name: 'Services_Agreement_Signed.pdf', size: '2.4 MB', uploadedAt: '2026-04-10', type: 'pdf' },
      { id: `doc-${i}-2`, name: 'Q2_Marketing_Plan_V3.pdf', size: '4.8 MB', uploadedAt: '2026-04-18', type: 'pdf' },
      { id: `doc-${i}-3`, name: 'Brand_Assets_Pack.zip', size: '18.1 MB', uploadedAt: '2026-04-20', type: 'zip' }
    ],
    activities: [
      { id: `act-${i}-1`, action: 'Budget Allocation Approved', date: '2026-06-18', user: 'Sarah Jenkins' },
      { id: `act-${i}-2`, action: 'Delivered Campaign Launch Deck', date: '2026-06-15', user: 'Michael Scott' },
      { id: `act-${i}-3`, action: 'Creative Session Completed', date: '2026-06-10', user: 'Emily Thorne' }
    ]
  });
}

// 2. Generate 110 Campaigns (100+)
export const campaigns: Campaign[] = [];
const campaignTypes: Campaign['type'][] = ['PPC', 'SEO', 'Social', 'Email', 'Content', 'Influencer'];
const campaignStatusList: Campaign['status'][] = ['Active', 'Active', 'Active', 'Paused', 'Completed', 'Draft'];

for (let i = 1; i <= 112; i++) {
  const type = campaignTypes[i % campaignTypes.length];
  const clientIndex = i % clients.length;
  const client = clients[clientIndex];
  
  let name = '';
  switch (type) {
    case 'PPC': name = `${client.name} - Google PPC Search Boost`; break;
    case 'SEO': name = `${client.name} - Organic Visibility Sprint`; break;
    case 'Social': name = `${client.name} - Q3 Social Retargeting Boost`; break;
    case 'Email': name = `${client.name} - Lifecycle Automation & Nurture`; break;
    case 'Content': name = `${client.name} - Enterprise Leadership Content`; break;
    case 'Influencer': name = `${client.name} - Micro-Creator Brand Outreach`; break;
  }

  const budget = rng.nextInt(5000, 85000);
  const status = i <= 75 ? 'Active' : campaignStatusList[i % campaignStatusList.length];
  const spent = status === 'Draft' ? 0 : rng.nextInt(2000, budget);
  
  const endYear = 2026;
  const endMonth = rng.nextInt(7, 12);
  const endDay = rng.nextInt(1, 28);
  const endDate = `${endYear}-${String(endMonth).padStart(2, '0')}-${String(endDay).padStart(2, '0')}`;
  
  const roas = type === 'SEO' || type === 'Email' ? 0 : Number((rng.next() * 3 + 2.5).toFixed(2));
  const conversions = status === 'Draft' ? 0 : rng.nextInt(120, 4500);
  const impressions = status === 'Draft' ? 0 : conversions * rng.nextInt(80, 150);
  const clicks = status === 'Draft' ? 0 : Math.round(conversions * rng.nextInt(8, 15));
  const ctr = clicks === 0 ? 0 : Number(((clicks / impressions) * 100).toFixed(2));

  campaigns.push({
    id: `cam-${i}`,
    name,
    clientId: client.id,
    clientName: client.name,
    type,
    status,
    budget,
    spent,
    startDate: client.startDate,
    endDate,
    objective: rng.pick(CAMPAIGN_OBJECTIVES),
    roas,
    conversions,
    impressions,
    clicks,
    ctr,
    targetAudience: `Primary: Corporate Directors, Secondary: Tech Leads, Age: 28-54, Key Interests: Infrastructure, Scaling, Operations Optimization`,
    channels: type === 'Social' ? ['Instagram', 'Meta Ads', 'LinkedIn'] : type === 'PPC' ? ['Google Ads', 'Bing Ads'] : ['LinkedIn', 'Company Blog', 'Medium'],
    progress: status === 'Completed' ? 100 : status === 'Draft' ? 0 : rng.nextInt(15, 95)
  });
}

// 3. Generate 205 Leads (200+)
export const leads: Lead[] = [];
const leadStages: Lead['status'][] = ['New', 'Qualified', 'Proposal', 'Negotiation', 'Won', 'Lost'];
const leadSources: Lead['source'][] = ['Google Search', 'LinkedIn', 'Referral', 'Cold Outreach', 'Webinar', 'Meta Ads'];
const leadKeywords = ['Innovations', 'Enterprises', 'Ventures', 'Labs', 'Analytics', 'Consulting', 'Studios', 'Logics', 'Networks', 'Holdings'];

for (let i = 1; i <= 210; i++) {
  const firstName = FIRST_NAMES[i % FIRST_NAMES.length];
  const lastName = LAST_NAMES[(i * 3) % LAST_NAMES.length];
  
  const companyPrefix = COMPANY_PREFIXES[(i * 2) % COMPANY_PREFIXES.length];
  const keyword = leadKeywords[i % leadKeywords.length];
  const company = `${companyPrefix} ${keyword}`;
  
  const status = leadStages[i % leadStages.length];
  const value = rng.nextInt(8000, 95000);
  const source = leadSources[(i * 4) % leadSources.length];
  const priority = i % 3 === 0 ? 'High' : (i % 3 === 1 ? 'Medium' : 'Low');
  
  const email = `${firstName.toLowerCase()}.${lastName.toLowerCase()}@${company.replace(/\s+/g, '').toLowerCase()}.io`;
  const phone = `+1 (555) ${rng.nextInt(200, 999)}-${rng.nextInt(1000, 9999)}`;
  const owner = i % 2 === 0 ? 'Marcus Brody' : i % 3 === 0 ? 'Leah Croft' : 'Jordan Vance';

  leads.push({
    id: `lead-${i}`,
    name: `${firstName} ${lastName}`,
    company,
    email,
    phone,
    status,
    value,
    source,
    owner,
    logo: `https://images.unsplash.com/photo-${1510000000000 + (i * 15000)}?w=100&h=100&fit=crop&q=80`,
    notes: [
      `Initial contact on ${source}. Expressed strong interest in full SEO audit and social media scaling packages.`,
      `Scheduled presentation deck for next Tuesday regarding custom PPC budget allocations.`
    ],
    lastContacted: `2026-06-${String(rng.nextInt(10, 18)).padStart(2, '0')}`,
    interest: rng.pick(['SEO Optimization', 'PPC Management', 'Comprehensive Digital Marketing', 'Social Media Branding', 'Full-Scale Video Ads']),
    priority
  });
}

// 4. Generate 10 Team Members
export const teamMembers: TeamMember[] = [
  {
    id: 'team-1',
    name: 'Sarah Jenkins',
    role: 'Director of Accounts',
    department: 'Executive',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&q=80',
    email: 'sarah.jenkins@marketflow.com',
    activeTasks: 3,
    completedTasks: 145,
    capacity: 75,
    availability: 'Available',
    skills: ['Client Relations', 'Strategy Planning', 'Financial Budgeting'],
    performance: 98
  },
  {
    id: 'team-2',
    name: 'Marcus Brody',
    role: 'Primary Account Exec & Sales',
    department: 'Sales',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&q=80',
    email: 'marcus.brody@marketflow.com',
    activeTasks: 5,
    completedTasks: 112,
    capacity: 90,
    availability: 'Busy',
    skills: ['B2B Sales', 'Negotiation', 'CRM', 'Contract Structuring'],
    performance: 92
  },
  {
    id: 'team-3',
    name: 'David Vance',
    role: 'Head of Search Operations (SEO)',
    department: 'Engineering',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&q=80',
    email: 'david.vance@marketflow.com',
    activeTasks: 8,
    completedTasks: 340,
    capacity: 85,
    availability: 'Available',
    skills: ['Core Web Vitals', 'Link Acquisition', 'Schema Markup', 'Python Analytics'],
    performance: 97
  },
  {
    id: 'team-4',
    name: 'Emma Stone',
    role: 'PPC Lead Strategist',
    department: 'Marketing',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&q=80',
    email: 'emma.stone@marketflow.com',
    activeTasks: 12,
    completedTasks: 215,
    capacity: 95,
    availability: 'Busy',
    skills: ['Google Ads', 'Meta Ad Manager', 'LinkedIn Business', 'ROAS Optimization'],
    performance: 95
  },
  {
    id: 'team-5',
    name: 'Emily Thorne',
    role: 'Creative Director',
    department: 'Creative',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&q=80',
    email: 'emily.thorne@marketflow.com',
    activeTasks: 4,
    completedTasks: 180,
    capacity: 60,
    availability: 'Available',
    skills: ['Brand Identity', 'Adobe Creative Cloud', 'Copywriting', 'Video Production'],
    performance: 94
  },
  {
    id: 'team-6',
    name: 'Leah Croft',
    role: 'Senior Lead Manager',
    department: 'Sales',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&h=150&fit=crop&q=80',
    email: 'leah.croft@marketflow.com',
    activeTasks: 7,
    completedTasks: 98,
    capacity: 80,
    availability: 'Available',
    skills: ['Lead Qualification', 'Nurture Sequences', 'Customer Journey Mapping'],
    performance: 89
  },
  {
    id: 'team-7',
    name: 'Jordan Vance',
    role: 'Growth Marketing Executive',
    department: 'Marketing',
    avatar: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=150&h=150&fit=crop&q=80',
    email: 'jordan.vance@marketflow.com',
    activeTasks: 9,
    completedTasks: 72,
    capacity: 85,
    availability: 'Available',
    skills: ['Performance Marketing', 'A/B Testing', 'Funnel Analytics'],
    performance: 91
  },
  {
    id: 'team-8',
    name: 'Tyler Durden',
    role: 'Viral Campaign Orchestrator',
    department: 'Creative',
    avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&h=150&fit=crop&q=80',
    email: 'tyler.durden@marketflow.com',
    activeTasks: 2,
    completedTasks: 35,
    capacity: 40,
    availability: 'Out of Office',
    skills: ['Guerilla Marketing', 'Social Arbitrage', 'Brand Disruption'],
    performance: 85
  }
];

// 5. Generate Calendar Events (for Campaign/Post Schedule Content Calendar)
export const calendarEvents: CalendarEvent[] = [
  { id: 'ev-1', title: 'Frontier Biotech Social Blast', type: 'Post', start: '2026-06-12', end: '2026-06-12', description: 'Schedule Instagram and Twitter threads with custom bio graphics.', clientName: 'Frontier Biotech', channel: 'Social' },
  { id: 'ev-2', title: 'Apex PPC Strategy Audit Meeting', type: 'Meeting', start: '2026-06-15', end: '2026-06-15', description: 'Present Q2 budget optimizations and pitch Google Video Retargeting integration.', clientName: 'Apex Capital', channel: 'PPC' },
  { id: 'ev-3', title: 'Starlight SEO Content Review', type: 'Review', start: '2026-06-18', end: '2026-06-18', description: 'Audit finalized leader directories and submit schemas for approval.', clientName: 'Starlight Media', channel: 'SEO' },
  { id: 'ev-4', title: 'Nexus Global Campaign Pitch', type: 'Meeting', start: '2026-06-20', end: '2026-06-20', description: 'Comprehensive B2B account onboarding and pipeline structure presentation.', clientName: 'Nexus Group', channel: 'All' },
  { id: 'ev-5', title: 'Summit Finance Meta Ads Rollout', type: 'Campaign', start: '2026-06-22', end: '2026-06-26', description: 'Launch new Lead form carousel targeting family offices and investment managers.', clientName: 'Summit Partners', channel: 'Social' },
  { id: 'ev-6', title: 'Velocity Labs Blog Launch', type: 'Post', start: '2026-06-25', end: '2026-06-25', description: 'Publish and distribute "The Future of Hyper-Automation in Aerospace Engineering" whitepaper.', clientName: 'Velocity Aero', channel: 'Content' },
  { id: 'ev-7', title: 'Quantum Group Executive Analytics Delivery', type: 'Review', start: '2026-06-29', end: '2026-06-29', description: 'Review conversion increases from automated lifecycle sequences.', clientName: 'Quantum Capital', channel: 'Email' }
];

// 6. Financial Records for Area Charting
export const financialRecords: FinancialRecord[] = [
  { month: 'Jul 2025', revenue: 210100, expenses: 145000, profit: 65100, projectedRevenue: 220000 },
  { month: 'Aug 2025', revenue: 235200, expenses: 151200, profit: 84000, projectedRevenue: 240000 },
  { month: 'Sep 2025', revenue: 242000, expenses: 149500, profit: 92500, projectedRevenue: 250000 },
  { month: 'Oct 2025', revenue: 265800, expenses: 153000, profit: 112800, projectedRevenue: 270000 },
  { month: 'Nov 2025', revenue: 289400, expenses: 161000, profit: 128400, projectedRevenue: 290000 },
  { month: 'Dec 2025', revenue: 312000, expenses: 172000, profit: 140000, projectedRevenue: 310000 },
  { month: 'Jan 2026', revenue: 345000, expenses: 181000, profit: 164000, projectedRevenue: 340000 },
  { month: 'Feb 2026', revenue: 362400, expenses: 192500, profit: 169900, projectedRevenue: 370000 },
  { month: 'Mar 2026', revenue: 395000, expenses: 201200, profit: 193800, projectedRevenue: 400000 },
  { month: 'Apr 2026', revenue: 418200, expenses: 205000, profit: 213200, projectedRevenue: 430000 },
  { month: 'May 2026', revenue: 452900, expenses: 212300, profit: 240600, projectedRevenue: 460000 },
  { month: 'Jun 2026', revenue: 494500, expenses: 228000, profit: 266500, projectedRevenue: 505000 }
];

// Recent invoices
export const invoices: Invoice[] = [
  { id: 'inv-1', invoiceNumber: 'INV-2026-601', clientName: 'Vanguard Biotech', amount: 12500, status: 'Paid', issueDate: '2026-06-01', dueDate: '2026-06-15' },
  { id: 'inv-2', invoiceNumber: 'INV-2026-602', clientName: 'Apex Capital', amount: 18450, status: 'Paid', issueDate: '2026-06-02', dueDate: '2026-06-16' },
  { id: 'inv-3', invoiceNumber: 'INV-2026-603', clientName: 'Horizon Media', amount: 9800, status: 'Unpaid', issueDate: '2026-06-10', dueDate: '2026-06-24' },
  { id: 'inv-4', invoiceNumber: 'INV-2026-604', clientName: 'Summit Partners', amount: 24000, status: 'Unpaid', issueDate: '2026-06-12', dueDate: '2026-06-26' },
  { id: 'inv-5', invoiceNumber: 'INV-2026-605', clientName: 'Starlight Biotech', amount: 15200, status: 'Overdue', issueDate: '2026-05-15', dueDate: '2026-05-29' },
  { id: 'inv-6', invoiceNumber: 'INV-2026-606', clientName: 'Dynamo SaaS', amount: 6400, status: 'Draft', issueDate: '2026-06-18', dueDate: '2026-07-02' }
];

// 7. Standard Notifications Pool
export const notificationsPool: AppNotification[] = [
  { id: 'n-1', title: 'Target ROAS Met', description: 'Vanguard Biotech Meta Retargeting campaign crossed the 4.8x ROAS milestone. Auto-allocated additional $2,500.', category: 'Campaign', time: '10m ago', read: false },
  { id: 'n-2', title: 'New Multi-Tier Lead Qualified', description: 'Starlight Energy requested a Proposal deck. Contract estimated value is $45,000 ARR.', category: 'Lead', time: '1h ago', read: false },
  { id: 'n-3', title: 'Invoice Paid Instantly', description: 'Apex Capital cleared Invoice INV-2026-602 via wire authorization ($18,450).', category: 'Finance', time: '3h ago', read: false },
  { id: 'n-4', title: 'System Security Health Check', description: 'Weekly access log report generated. 100% active endpoints checked and certified.', category: 'System', time: '12h ago', read: true },
  { id: 'n-5', title: 'Campaign Completing Soon', description: 'Nexus Global Autumn Lead drive ends in 36 hours. 98% of total budget utilized.', category: 'Campaign', time: '1d ago', read: true },
  { id: 'n-6', title: 'Lead Status Negotiated', description: 'Aura Media contract terms updated in the negotiation deck by Leah Croft.', category: 'Lead', time: '2d ago', read: true },
  { id: 'n-7', title: 'Invoice INV-2026-605 Overdue', description: 'Starlight Biotech outstanding balance is past due. Sent reminder notice.', category: 'Finance', time: '3d ago', read: true }
];

// 8. Dynamic Marketing Goals
export const marketingGoals: MarketingGoal[] = [
  { id: 'g-1', metric: 'Total Agency MRR Progress', target: '$500,000', current: '$476,320', progress: 95.2 },
  { id: 'g-2', metric: 'Target Average ROAS (Client Portfolio)', target: '4.2x', current: '4.45x', progress: 100 },
  { id: 'g-3', metric: 'Lead Capture Target Q2', target: '250 Leads', current: '210 Leads', progress: 84 },
  { id: 'g-4', metric: 'SLA Speed-to-Lead Response Time', target: '< 5 mins', current: '4.8 mins', progress: 100 }
];

// 9. AI Sugggested Prompts
export const aiSuggestedPrompts = [
  'Run ROAS efficiency audit on our PPC campaigns.',
  'Analyze channels with highest Conversions.',
  'Forecast Q3 revenue based on current lead ratios.',
  'Draft optimization notes for Client "Vanguard Biotech".'
];

export const aiInsightCards = [
  { title: 'ROAS Performance Peak', metric: 'Social Campaigns +18%', desc: 'Retargeting on LinkedIn Ads has reached 5.1x over the past 30 days.' },
  { title: 'Funnel Friction Node', metric: 'Negotiation Stage Duration', desc: 'Leads remain in the "Negotiation" column an average of 14.5 days. Recommend standard contract tier templates.' },
  { title: 'Projected Monthly Peak', metric: 'Estimated Profit Margin 53%', desc: 'Forecast shows record agency profitable months due to automated B2B system implementations.' }
];

// Predefined AI Conversation Answers
export const aiChatAnswers: Record<string, string> = {
  roas: `### ROAS Efficiency Audit Report

After parsing our **112 active campaigns**, here are the actionable high-efficiency insights:

1. **Top Performing Channel**: LinkedIn Ads (Targeting Enterprise Directors) is currently performing at an average **5.2x ROAS**, the highest in our agency portfolio.
2. **Channel Underperformance**: Meta Ad carousels for E-commerce are pacing at **2.8x ROAS**, which is holding back several retail clients.
3. **Recommendation**: Move **15%** of budget allocation from underperforming Meta lookalike segments to LinkedIn Conversions and Google Search retargeting.

This optimization could increase overall conversion metrics by **14%** with zero additional budget increase.`,

  channels: `### High-Yield Channel Analytics

Our lead tracking indicates the follow performance metrics across lead generators:

* **LinkedIn Outreach**: Accounted for **38%** of high-ARR qualified leads over the last quarter.
* **Google Search (Organic)**: Drives our most stable, long-term traffic with a **42% conversion rate** from reader to webinar signup.
* **Referral Networks**: Yields the highest contract value ($28,000 avg.) and carries a **91% Client Health Score**.

*Suggested Action*: Expand client leadership program with custom whitepapers next month to capitalize on organic channel authority.`,

  forecast: `### Finance & Business Forecast (Q3/Q4)

Based on the **210 active leads** in our Kanban funnel:

* **Pipeline Contract Value**: **$1,485,000** total opportunities.
* **Projected Revenue Growth**: Revenue is paced to climb **12.4%** in Q3, pushing agency MRR to **$510,000+** and satisfying our executive milestones ahead of schedule.
* **Expected Conversions**: At our current sales team conversion ratios (approx. 22% from Trial to Proposal), we correspond to winning **46 new accounts** within the next 45 days.`,

  optimize: `### Optimization Insights: Vanguard Biotech

Here is the speed-profile for Account **Vanguard Biotech** (Health Score: **96/100**):

* **Active Budget**: $45,000 PPC Media Budget.
* **Vulnerability Node**: CTR has dipped by **0.4%** of target because of ad creative fatigue on YouTube placements.
* **Optimization Sequence**:
  1. Replace static thumbnail slides with interactive product demonstration footage.
  2. Implement local geolocation exclusion parameters around low-yield server clusters.
  3. Set automated rule parameters to notify Emma Stone if daily metrics fall underneath 4.0x.`
};
