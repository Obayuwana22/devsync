import React from 'react';
import { QrCode, Calendar, MapPin, Clock, Share2, Download, MoreHorizontal } from 'lucide-react';
import { HangoutEvent } from '../types';

interface TicketWalletProps {
  tickets: HangoutEvent[];
}

export const TicketWallet: React.FC<TicketWalletProps> = ({ tickets }) => {
  return (
    <div className="h-full overflow-y-auto bg-background p-6">
      <div className="max-w-4xl mx-auto">
        <div className="mb-10">
          <h1 className="text-2xl font-semibold text-white mb-1">My Tickets</h1>
          <p className="text-zinc-400 text-sm">Upcoming events you are registered for.</p>
        </div>

        {tickets.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 bg-surface rounded-xl border border-border border-dashed">
             <div className="w-12 h-12 bg-surface-highlight rounded-full flex items-center justify-center mb-4">
                <Ticket className="w-6 h-6 text-zinc-500" />
             </div>
             <h3 className="text-base font-medium text-white mb-1">No tickets yet</h3>
             <p className="text-zinc-500 text-sm max-w-xs text-center">
                Events you register for will appear here.
             </p>
          </div>
        ) : (
          <div className="space-y-6">
            {tickets.map((ticket) => (
              <div 
                key={ticket.id}
                className="flex flex-col md:flex-row bg-surface border border-border rounded-2xl overflow-hidden hover:border-zinc-700 transition-colors"
              >
                {/* Event Details */}
                <div className="flex-1 p-6 md:p-8">
                    <div className="flex justify-between items-start mb-6">
                        <div>
                             <span className="inline-block px-2 py-0.5 bg-zinc-800 text-zinc-400 text-[10px] font-semibold uppercase tracking-wider rounded mb-3">
                                {ticket.type}
                             </span>
                             <h2 className="text-xl md:text-2xl font-bold text-white mb-1">{ticket.title}</h2>
                             <div className="flex items-center gap-2 text-emerald-500 text-xs font-medium mt-2">
                                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                                Confirmed Registration
                             </div>
                        </div>
                        <button className="text-zinc-500 hover:text-white">
                            <MoreHorizontal className="w-5 h-5" />
                        </button>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-3 gap-6 pt-6 border-t border-border">
                        <div>
                            <p className="text-xs text-zinc-500 mb-1">Date</p>
                            <div className="flex items-center gap-2 text-zinc-200 text-sm font-medium">
                                <Calendar className="w-4 h-4 text-zinc-500" />
                                {ticket.date}
                            </div>
                        </div>
                        <div>
                            <p className="text-xs text-zinc-500 mb-1">Time</p>
                            <div className="flex items-center gap-2 text-zinc-200 text-sm font-medium">
                                <Clock className="w-4 h-4 text-zinc-500" />
                                {ticket.time}
                            </div>
                        </div>
                        <div>
                            <p className="text-xs text-zinc-500 mb-1">Location</p>
                            <div className="flex items-center gap-2 text-zinc-200 text-sm font-medium">
                                <MapPin className="w-4 h-4 text-zinc-500" />
                                {ticket.location}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Ticket Stub / Actions */}
                <div className="bg-zinc-950 p-6 md:w-72 border-t md:border-t-0 md:border-l border-border flex flex-col justify-between items-center text-center">
                    <div className="bg-white p-3 rounded-lg">
                        <QrCode className="w-24 h-24 text-black" />
                    </div>
                    <div className="mt-4">
                        <p className="text-zinc-500 text-[10px] uppercase tracking-wider mb-1">Ticket ID</p>
                        <p className="font-mono text-white text-sm">#{ticket.id.padStart(8, '0')}</p>
                    </div>
                    
                    <div className="flex gap-2 w-full mt-6">
                         <button className="flex-1 flex items-center justify-center gap-2 py-2 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 rounded-lg text-zinc-300 text-xs font-medium transition-colors">
                            <Share2 className="w-3 h-3" /> Share
                         </button>
                         <button className="flex-1 flex items-center justify-center gap-2 py-2 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 rounded-lg text-zinc-300 text-xs font-medium transition-colors">
                            <Download className="w-3 h-3" /> Save
                         </button>
                    </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

// Helper icon
function Ticket({ className }: { className?: string }) {
    return (
        <svg 
            xmlns="http://www.w3.org/2000/svg" 
            width="24" height="24" viewBox="0 0 24 24" 
            fill="none" stroke="currentColor" strokeWidth="2" 
            strokeLinecap="round" strokeLinejoin="round" 
            className={className}
        >
            <path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/>
            <path d="M13 5v2"/>
            <path d="M13 17v2"/>
            <path d="M13 11v2"/>
        </svg>
    )
}