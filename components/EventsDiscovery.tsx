import React, { useState } from 'react';
import { Calendar, MapPin, Users, Ticket, RefreshCw, ChevronRight, Filter } from 'lucide-react';
import { HangoutEvent } from '../types';
import { EventModal } from './EventModal';

interface EventsDiscoveryProps {
  events: HangoutEvent[];
  loading: boolean;
  onRefresh: () => void;
  registeredEventIds: string[];
  onRegister: (event: HangoutEvent) => void;
}

export const EventsDiscovery: React.FC<EventsDiscoveryProps> = ({ 
  events, 
  loading, 
  onRefresh,
  registeredEventIds, 
  onRegister 
}) => {
  const [filter, setFilter] = useState<'all' | 'social' | 'workshop'>('all');
  const [selectedEvent, setSelectedEvent] = useState<HangoutEvent | null>(null);

  const filteredEvents = filter === 'all' ? events : events.filter(e => e.type === filter);

  return (
    <>
      <div className="h-full overflow-y-auto bg-background">
        <div className="max-w-7xl mx-auto px-6 py-10">
          {/* Header */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
            <div>
              <h1 className="text-2xl font-semibold text-white mb-1 tracking-tight">Discover</h1>
              <p className="text-zinc-400 text-sm">Curated developer events for you.</p>
            </div>
            
            <div className="flex items-center gap-3">
              <div className="flex items-center bg-surface border border-border rounded-lg p-1">
                  {['all', 'social', 'workshop'].map((f) => (
                      <button
                          key={f}
                          onClick={() => setFilter(f as any)}
                          className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all capitalize ${
                              filter === f 
                              ? 'bg-zinc-700 text-white shadow-sm' 
                              : 'text-zinc-400 hover:text-zinc-200'
                          }`}
                      >
                          {f}
                      </button>
                  ))}
              </div>
              <button 
                  onClick={onRefresh}
                  disabled={loading}
                  className="p-2 bg-surface hover:bg-surface-highlight border border-border rounded-lg text-zinc-400 hover:text-white transition-colors"
              >
                  <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
              </button>
            </div>
          </div>

          {/* Grid */}
          {loading && events.length === 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="h-64 bg-surface rounded-xl animate-pulse border border-border" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredEvents.map((event) => {
                const isRegistered = registeredEventIds.includes(event.id);
                // We don't use the gradient for the whole card anymore, maybe just a subtle accent
                
                return (
                  <div 
                      key={event.id}
                      onClick={() => setSelectedEvent(event)}
                      className="group relative bg-surface hover:bg-surface-highlight border border-border hover:border-zinc-700 rounded-xl p-5 transition-all duration-200 cursor-pointer flex flex-col h-full"
                  >
                    
                    <div className="flex justify-between items-start mb-4">
                      <span className={`px-2.5 py-1 rounded-md text-[10px] font-semibold uppercase tracking-wider border ${
                          event.type === 'workshop' ? 'bg-blue-500/10 text-blue-400 border-blue-500/10' : 
                          event.type === 'social' ? 'bg-pink-500/10 text-pink-400 border-pink-500/10' : 
                          'bg-purple-500/10 text-purple-400 border-purple-500/10'
                      }`}>
                          {event.type}
                      </span>
                      {isRegistered && (
                          <span className="flex items-center gap-1 text-emerald-400 text-[10px] font-bold bg-emerald-500/10 px-2 py-1 rounded-full border border-emerald-500/10">
                              <Ticket className="w-3 h-3" /> Going
                          </span>
                      )}
                    </div>

                    <h3 className="text-lg font-semibold text-white mb-2 leading-snug group-hover:text-white transition-colors">
                      {event.title}
                    </h3>
                    
                    <div className="flex flex-col gap-2 text-sm text-zinc-400 mb-6">
                      <div className="flex items-center gap-2">
                          <Calendar className="w-3.5 h-3.5" />
                          <span>{event.date} • {event.time}</span>
                      </div>
                      <div className="flex items-center gap-2">
                          <MapPin className="w-3.5 h-3.5" />
                          <span className="truncate max-w-[200px]">{event.location}</span>
                      </div>
                    </div>

                    <div className="mt-auto pt-4 border-t border-border flex items-center justify-between">
                       <div className="flex items-center -space-x-2">
                          {[1,2,3].map(i => (
                            <div key={i} className="w-6 h-6 rounded-full bg-zinc-800 border-2 border-surface flex items-center justify-center text-[8px] text-zinc-500">
                                <Users className="w-3 h-3" />
                            </div>
                          ))}
                          <span className="ml-3 text-xs text-zinc-500 font-medium">+{event.registeredCount} going</span>
                       </div>

                      <div className="text-white opacity-0 group-hover:opacity-100 transition-opacity transform translate-x-[-10px] group-hover:translate-x-0 duration-200">
                           <ChevronRight className="w-5 h-5" />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      <EventModal 
        event={selectedEvent} 
        isOpen={!!selectedEvent} 
        onClose={() => setSelectedEvent(null)}
        onRegister={onRegister}
        isRegistered={selectedEvent ? registeredEventIds.includes(selectedEvent.id) : false}
      />
    </>
  );
};