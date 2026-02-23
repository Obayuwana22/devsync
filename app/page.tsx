"use client"

import React, { useState, useEffect } from 'react';
import { Sidebar } from '@/components/Sidebar';
import { EventsDiscovery } from '@/components/EventsDiscovery';
import { TicketWallet } from '@/components/TicketWallet';
import { CreateEventForm } from '@/components/CreateEventForm';
import { AuthScreen } from '@/components/AuthScreen';
import { LandingPage } from '@/components/LandingPage';
import { AppView, HangoutEvent, User } from '@/types';
import { CheckCircle } from 'lucide-react';
import { fetchHangouts } from '@/services/geminiService';

const App: React.FC = () => {
  const [showLanding, setShowLanding] = useState(true);
  const [user, setUser] = useState<User | null>(null);
  const [currentView, setCurrentView] = useState<AppView>(AppView.DISCOVERY);
  const [events, setEvents] = useState<HangoutEvent[]>([]);
  const [myTickets, setMyTickets] = useState<HangoutEvent[]>([]);
  const [loadingEvents, setLoadingEvents] = useState(false);
  const [showToast, setShowToast] = useState<{show: boolean, message: string}>({ show: false, message: '' });

  const loadEvents = async () => {
    setLoadingEvents(true);
    const data = await fetchHangouts();
    setEvents(data);
    setLoadingEvents(false);
  };

  useEffect(() => {
    if (user) {
        (async () => {
          await loadEvents();
        })();
    }
  }, [user]);

  const showNotification = (message: string) => {
    setShowToast({ show: true, message });
    setTimeout(() => setShowToast({ show: false, message: '' }), 3000);
  };

  const handleRegister = (event: HangoutEvent) => {
    // Prevent duplicates
    if (!myTickets.find(t => t.id === event.id)) {
      setMyTickets(prev => [...prev, event]);
      
      // Update the main event list to reflect registered count increment (optimistic UI)
      setEvents(prev => prev.map(e => 
        e.id === event.id ? { ...e, registeredCount: e.registeredCount + 1 } : e
      ));

      showNotification('Ticket added to your wallet.');
    }
  };

  const handleCreateEvent = (newEvent: HangoutEvent) => {
    setEvents(prev => [newEvent, ...prev]);
    // Auto register the creator
    setMyTickets(prev => [...prev, newEvent]);
    setCurrentView(AppView.DISCOVERY);
    showNotification('Event published successfully!');
  };

  const renderView = () => {
    switch (currentView) {
      case AppView.DISCOVERY:
        return (
          <EventsDiscovery 
            events={events}
            loading={loadingEvents}
            onRefresh={loadEvents}
            registeredEventIds={myTickets.map(t => t.id)}
            onRegister={handleRegister} 
          />
        );
      case AppView.TICKETS:
        return <TicketWallet tickets={myTickets} />;
      case AppView.CREATE:
        return (
          <CreateEventForm 
            onSubmit={handleCreateEvent}
            onCancel={() => setCurrentView(AppView.DISCOVERY)}
          />
        );
      default:
        return (
          <EventsDiscovery 
            events={events}
            loading={loadingEvents}
            onRefresh={loadEvents}
            registeredEventIds={myTickets.map(t => t.id)}
            onRegister={handleRegister} 
          />
        );
    }
  };

  // 1. Show Landing Page
  if (showLanding) {
    return <LandingPage onEnter={() => setShowLanding(false)} />;
  }

  // 2. Show Auth Screen if no user
  if (!user) {
    return <AuthScreen onLogin={setUser} />;
  }

  // 3. Main Dashboard
  return (
    <div className="flex h-screen w-screen bg-background text-slate-200 overflow-hidden font-sans selection:bg-primary/30 selection:text-white relative">
      <Sidebar 
        currentView={currentView} 
        onViewChange={setCurrentView} 
        ticketCount={myTickets.length}
        user={user}
        onLogout={() => {
            setUser(null);
            setShowLanding(true);
        }}
      />
      <main className="flex-1 h-full relative">
        {renderView()}
      </main>

      {/* Success Toast */}
      <div className={`fixed bottom-8 right-8 bg-surface border border-green-500/20 shadow-2xl rounded-2xl p-4 flex items-center gap-3 transform transition-all duration-300 z-[200] ${showToast.show ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0 pointer-events-none'}`}>
        <div className="w-10 h-10 bg-green-500/10 rounded-full flex items-center justify-center">
            <CheckCircle className="w-5 h-5 text-green-500" />
        </div>
        <div>
            <h4 className="font-bold text-white text-sm">Success</h4>
            <p className="text-slate-400 text-xs">{showToast.message}</p>
        </div>
      </div>
    </div>
  );
};

export default App;