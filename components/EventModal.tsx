import React from 'react';
import { X, Calendar, MapPin, Users, CheckCircle, Ticket } from 'lucide-react';
import { HangoutEvent } from '../types';

interface EventModalProps {
  event: HangoutEvent | null;
  isOpen: boolean;
  onClose: () => void;
  onRegister: (event: HangoutEvent) => void;
  isRegistered: boolean;
}

export const EventModal: React.FC<EventModalProps> = ({ event, isOpen, onClose, onRegister, isRegistered }) => {
  if (!isOpen || !event) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      
      {/* Modal Content */}
      <div className="w-full max-w-xl bg-surface border border-border rounded-xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="relative h-32 bg-gradient-to-br from-zinc-800 to-zinc-900 border-b border-border">
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 p-2 bg-black/20 hover:bg-black/40 text-white rounded-full transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
          
          <div className="absolute bottom-4 left-6">
            <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-black/40 text-white border border-white/10`}>
                {event.type}
            </span>
          </div>
        </div>

        {/* Body */}
        <div className="p-6 md:p-8 overflow-y-auto">
          <h2 className="text-2xl font-semibold text-white mb-6 leading-tight">{event.title}</h2>

          <div className="flex flex-col gap-3 text-zinc-300 mb-8">
             <div className="flex items-center gap-3">
                <Calendar className="w-4 h-4 text-zinc-500" />
                <span className="text-sm">{event.date} • {event.time}</span>
             </div>
             <div className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-zinc-500" />
                <span className="text-sm">{event.location}</span>
             </div>
             <div className="flex items-center gap-3">
                <Users className="w-4 h-4 text-zinc-500" />
                <span className="text-sm">{event.registeredCount} / {event.capacity} Attending</span>
             </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-sm font-medium text-white uppercase tracking-wide">About</h3>
            <p className="text-zinc-400 text-sm leading-relaxed">{event.description}</p>
            
            <div className="flex flex-wrap gap-2 pt-4">
                {event.tags.map(tag => (
                    <span key={tag} className="text-xs text-zinc-500 bg-zinc-900 px-2.5 py-1 rounded border border-zinc-800">
                        #{tag}
                    </span>
                ))}
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-4 border-t border-border bg-zinc-900/30 flex justify-end gap-3">
            <button 
                onClick={onClose}
                className="px-4 py-2 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors text-sm font-medium"
            >
                Cancel
            </button>
            
            {isRegistered ? (
                 <button 
                    disabled
                    className="flex items-center gap-2 px-6 py-2 bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 rounded-lg text-sm font-medium cursor-default"
                >
                    <CheckCircle className="w-4 h-4" />
                    You're Going
                </button>
            ) : (
                <button 
                    onClick={() => {
                        onRegister(event);
                        onClose();
                    }}
                    className="flex items-center gap-2 px-6 py-2 bg-white text-black hover:bg-zinc-200 rounded-lg text-sm font-medium transition-colors shadow-sm"
                >
                    <Ticket className="w-4 h-4" />
                    Register for Event
                </button>
            )}
        </div>

      </div>
    </div>
  );
};