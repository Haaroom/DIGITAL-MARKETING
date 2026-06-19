/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { create } from 'zustand';
import { Client, Campaign, Lead, TeamMember, CalendarEvent, Invoice, FinancialRecord, AppNotification, MarketingGoal, Note, Document } from './types';
import { clients as initialClients, campaigns as initialCampaigns, leads as initialLeads, teamMembers as initialTeam, calendarEvents as initialEvents, invoices as initialInvoices, notificationsPool as initialNotifications, marketingGoals } from './data';

interface AppState {
  // Navigation & UI Configuration
  darkMode: boolean;
  sidebarCollapsed: boolean;
  activeTab: string;
  globalSearchQuery: string;
  
  // Entity Collections
  clients: Client[];
  campaigns: Campaign[];
  leads: Lead[];
  teamMembers: TeamMember[];
  calendarEvents: CalendarEvent[];
  invoices: Invoice[];
  marketingGoals: MarketingGoal[];
  notifications: AppNotification[];
  
  // Focus Sejections
  selectedClientId: string | null;
  selectedCampaignId: string | null;
  selectedLeadId: string | null;

  // UI Dialog/Modal States
  isCreateClientOpen: boolean;
  isCreateCampaignOpen: boolean;
  isCreateLeadOpen: boolean;
  isCreateEventOpen: boolean;
  isLeadDrawerOpen: boolean;
  
  // Actions - UI Settings
  toggleDarkMode: () => void;
  setSidebarCollapsed: (collapsed: boolean) => void;
  setActiveTab: (tab: string) => void;
  setGlobalSearchQuery: (query: string) => void;
  
  // Actions - Focus & Modal Triggers
  setSelectedClientId: (id: string | null) => void;
  setSelectedCampaignId: (id: string | null) => void;
  setSelectedLeadId: (id: string | null) => void;
  setCreateClientOpen: (open: boolean) => void;
  setCreateCampaignOpen: (open: boolean) => void;
  setCreateLeadOpen: (open: boolean) => void;
  setCreateEventOpen: (open: boolean) => void;
  setLeadDrawerOpen: (open: boolean) => void;

  // Actions - Client operations
  addClient: (client: Omit<Client, 'id' | 'notes' | 'documents' | 'activities'>) => void;
  updateClient: (id: string, updated: Partial<Client>) => void;
  addNoteToClient: (clientId: string, author: string, content: string) => void;
  addDocToClient: (clientId: string, doc: Document) => void;
  
  // Actions - Campaign operations
  addCampaign: (campaign: Omit<Campaign, 'id'>) => void;
  updateCampaign: (id: string, updated: Partial<Campaign>) => void;
  
  // Actions - Lead operations
  addLead: (lead: Omit<Lead, 'id' | 'notes'>) => void;
  updateLead: (id: string, updated: Partial<Lead>) => void;
  moveLeadStage: (id: string, newStatus: Lead['status']) => void;
  
  // Actions - Calendar events
  addCalendarEvent: (event: Omit<CalendarEvent, 'id'>) => void;
  
  // Actions - Invoices
  addInvoice: (invoice: Omit<Invoice, 'id'>) => void;

  // Actions - Notifications
  markNotificationAsRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  addNotification: (notification: Omit<AppNotification, 'id' | 'time' | 'read'>) => void;
}

export const useStore = create<AppState>((set, get) => ({
  // Navigation & UI Configuration
  darkMode: false,
  sidebarCollapsed: false,
  activeTab: 'dashboard',
  globalSearchQuery: '',
  
  // Entity Collections
  clients: initialClients,
  campaigns: initialCampaigns,
  leads: initialLeads,
  teamMembers: initialTeam,
  calendarEvents: initialEvents,
  invoices: initialInvoices,
  marketingGoals: marketingGoals,
  notifications: initialNotifications,
  
  // Focus selections
  selectedClientId: null,
  selectedCampaignId: null,
  selectedLeadId: null,

  // Dialog states
  isCreateClientOpen: false,
  isCreateCampaignOpen: false,
  isCreateLeadOpen: false,
  isCreateEventOpen: false,
  isLeadDrawerOpen: false,

  // Actions - UI Settings
  toggleDarkMode: () => {
    const nextDark = !get().darkMode;
    set({ darkMode: nextDark });
    if (nextDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  },
  setSidebarCollapsed: (collapsed) => set({ sidebarCollapsed: collapsed }),
  setActiveTab: (tab) => {
    // If we're changing tabs, clean active focus items to prevent stale data overlay views
    set({ 
      activeTab: tab,
      selectedClientId: null,
      selectedCampaignId: null,
      selectedLeadId: null
    });
  },
  setGlobalSearchQuery: (query) => set({ globalSearchQuery: query }),

  // Actions - Focus & Modal Triggers
  setSelectedClientId: (id) => set({ selectedClientId: id }),
  setSelectedCampaignId: (id) => set({ selectedCampaignId: id }),
  setSelectedLeadId: (id) => set({ selectedLeadId: id }),
  setCreateClientOpen: (open) => set({ isCreateClientOpen: open }),
  setCreateCampaignOpen: (open) => set({ isCreateCampaignOpen: open }),
  setCreateLeadOpen: (open) => set({ isCreateLeadOpen: open }),
  setCreateEventOpen: (open) => set({ isCreateEventOpen: open }),
  setLeadDrawerOpen: (open) => set({ isLeadDrawerOpen: open }),

  // Actions - Client operations
  addClient: (clientData) => {
    const newClient: Client = {
      ...clientData,
      id: `cli-${Date.now()}`,
      notes: [],
      documents: [],
      activities: [
        {
          id: `act-${Date.now()}`,
          action: 'Client Account Bootstrapped',
          date: new Date().toISOString().split('T')[0],
          user: 'System Operations'
        }
      ]
    };
    
    // Auto trigger notification
    get().addNotification({
      title: 'New Client Onboarding Initialized',
      description: `Client "${newClient.name}" has been mapped with a starting Contract Value of $${newClient.contractValue.toLocaleString()}.`,
      category: 'System'
    });

    set((state) => ({ 
      clients: [newClient, ...state.clients] 
    }));
  },
  
  updateClient: (id, updated) => set((state) => ({
    clients: state.clients.map((c) => c.id === id ? { ...c, ...updated } : c)
  })),

  addNoteToClient: (clientId, author, content) => {
    const newNote: Note = {
      id: `note-${Date.now()}`,
      author,
      content,
      date: new Date().toISOString().split('T')[0]
    };
    
    set((state) => ({
      clients: state.clients.map((c) => {
        if (c.id === clientId) {
          const updatedNotes = [newNote, ...c.notes];
          const updatedActivities = [
            {
              id: `act-${Date.now()}`,
              action: `Added Activity Log note`,
              date: new Date().toISOString().split('T')[0],
              user: author
            },
            ...c.activities
          ];
          return { ...c, notes: updatedNotes, activities: updatedActivities };
        }
        return c;
      })
    }));
  },

  addDocToClient: (clientId, doc) => set((state) => ({
    clients: state.clients.map((c) => {
      if (c.id === clientId) {
        return {
          ...c,
          documents: [doc, ...c.documents],
          activities: [
            {
              id: `act-${Date.now()}`,
              action: `Document Uploaded: ${doc.name}`,
              date: new Date().toISOString().split('T')[0],
              user: 'System Admin'
            },
            ...c.activities
          ]
        };
      }
      return c;
    })
  })),

  // Actions - Campaign operations
  addCampaign: (campaignData) => {
    const newCampaign: Campaign = {
      ...campaignData,
      id: `cam-${Date.now()}`
    };
    
    get().addNotification({
      title: 'Campaign Instantiated',
      description: `Campaign "${newCampaign.name}" created under ${newCampaign.clientName} with an allotted budget of $${newCampaign.budget.toLocaleString()}.`,
      category: 'Campaign'
    });

    set((state) => ({ 
      campaigns: [newCampaign, ...state.campaigns] 
    }));
  },

  updateCampaign: (id, updated) => set((state) => ({
    campaigns: state.campaigns.map((c) => c.id === id ? { ...c, ...updated } : c)
  })),

  // Actions - Lead operations
  addLead: (leadData) => {
    const newLead: Lead = {
      ...leadData,
      id: `lead-${Date.now()}`,
      notes: [`Lead registered in system via ${leadData.source}. Interest stated: ${leadData.interest}.`]
    };

    get().addNotification({
      title: 'High Intent Lead Registered',
      description: `Lead from ${newLead.company} initialized stages of CRM with a pipeline value of $${newLead.value.toLocaleString()}.`,
      category: 'Lead'
    });

    set((state) => ({ 
      leads: [newLead, ...state.leads] 
    }));
  },

  updateLead: (id, updated) => set((state) => ({
    leads: state.leads.map((l) => l.id === id ? { ...l, ...updated } : l)
  })),

  moveLeadStage: (id, newStatus) => {
    set((state) => {
      const targetLead = state.leads.find(l => l.id === id);
      if (!targetLead) return {};
      
      const prevStatus = targetLead.status;
      if (prevStatus === newStatus) return {};

      // Dynamic notifications on extreme stage jumps (e.g. Won / Lost)
      if (newStatus === 'Won') {
        get().addNotification({
          title: '🔥 Deal Closed Won!',
          description: `Outstanding work! Lead "${targetLead.name}" of "${targetLead.company}" is closed WON! Contract value active: $${targetLead.value.toLocaleString()}.`,
          category: 'Lead'
        });
        
        // Auto convert to active Client if not already exists!
        // We can optionally add client listing
        const clientExists = state.clients.some(c => c.name.toLowerCase() === targetLead.company.toLowerCase());
        if (!clientExists) {
          setTimeout(() => {
            get().addClient({
              name: targetLead.company,
              industry: 'Software & SaaS', // Fallback type
              logo: targetLead.logo,
              healthScore: 100,
              status: 'Onboarding',
              mrr: Math.round(targetLead.value / 12),
              contractValue: targetLead.value,
              contactName: targetLead.name,
              contactEmail: targetLead.email,
              contactPhone: targetLead.phone,
              startDate: new Date().toISOString().split('T')[0],
              campaignCount: 0
            });
          }, 400);
        }
      } else if (newStatus === 'Lost') {
        get().addNotification({
          title: 'Deal Closed Lost',
          description: `Contract opportunity at ${targetLead.company} marked Lost for now. Retarget sequence initialized.`,
          category: 'Lead'
        });
      }

      const updatedNotes = [
        ...targetLead.notes,
        `Stage transitioned from "${prevStatus}" to "${newStatus}" on ${new Date().toISOString().split('T')[0]}.`
      ];

      return {
        leads: state.leads.map((l) => l.id === id ? { ...l, status: newStatus, notes: updatedNotes } : l)
      };
    });
  },

  // Actions - Calendar operations
  addCalendarEvent: (eventData) => {
    const newEvent: CalendarEvent = {
      ...eventData,
      id: `ev-${Date.now()}`
    };
    
    set((state) => ({
      calendarEvents: [...state.calendarEvents, newEvent]
    }));
  },

  // Actions - Invoices
  addInvoice: (invoiceData) => {
    const newInvoice: Invoice = {
      ...invoiceData,
      id: `inv-${Date.now()}`
    };
    
    if (newInvoice.status === 'Paid') {
      get().addNotification({
        title: 'Payment Confirmed',
        description: `Invoice ${newInvoice.invoiceNumber} for $${newInvoice.amount.toLocaleString()} was cleared successfully.`,
        category: 'Finance'
      });
    }

    set((state) => ({
      invoices: [newInvoice, ...state.invoices]
    }));
  },

  // Actions - Notifications
  markNotificationAsRead: (id) => set((state) => ({
    notifications: state.notifications.map((n) => n.id === id ? { ...n, read: true } : n)
  })),

  markAllNotificationsRead: () => set((state) => ({
    notifications: state.notifications.map((n) => ({ ...n, read: true }))
  })),

  addNotification: (noti) => {
    const newNoti: AppNotification = {
      ...noti,
      id: `n-${Date.now()}`,
      time: 'Just now',
      read: false
    };
    set((state) => ({
      notifications: [newNoti, ...state.notifications]
    }));
  }
}));
