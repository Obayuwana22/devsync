import React, { useState } from 'react';
import { Calendar, MapPin, Type, AlignLeft, Users, Tag, X } from 'lucide-react';
import { HangoutEvent } from '../types';

interface CreateEventFormProps {
  onSubmit: (event: HangoutEvent) => void;
  onCancel: () => void;
}

const GRADIENTS = [
  'from-indigo-500 to-purple-600',
  'from-blue-500 to-cyan-400',
  'from-pink-500 to-rose-500',
  'from-emerald-500 to-teal-500'
];

export const CreateEventForm: React.FC<CreateEventFormProps> = ({ onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    title: '',
    date: '',
    time: '',
    location: '',
    description: '',
    type: 'social' as 'social' | 'workshop' | 'talk',
    tags: '',
    capacity: 50,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title || !formData.date || !formData.location) return;

    const newEvent: HangoutEvent = {
      id: Date.now().toString(),
      ...formData,
      tags: formData.tags.split(',').map(t => t.trim()).filter(Boolean),
      registeredCount: 1,
      imageGradient: GRADIENTS[Math.floor(Math.random() * GRADIENTS.length)]
    };

    onSubmit(newEvent);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="h-full overflow-y-auto bg-background p-6">
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center justify-between mb-8">
            <div>
                <h1 className="text-2xl font-semibold text-white">Create Event</h1>
                <p className="text-zinc-400 text-sm mt-1">Schedule a new hangout for the community.</p>
            </div>
            <button onClick={onCancel} className="p-2 hover:bg-surface rounded-lg text-zinc-400 hover:text-white transition-colors">
                <X className="w-5 h-5" />
            </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          
          <div className="bg-surface border border-border rounded-xl p-6 space-y-6">
              <h2 className="text-sm font-medium text-zinc-400 uppercase tracking-wider mb-4 border-b border-border pb-2">Basic Info</h2>
              
              <div className="space-y-2">
                <label className="text-sm font-medium text-white">Event Title</label>
                <div className="relative">
                    <Type className="absolute left-3 top-3 w-4 h-4 text-zinc-500" />
                    <input 
                        type="text" 
                        name="title"
                        value={formData.title}
                        onChange={handleChange}
                        placeholder="e.g. Midnight Rust Hacking"
                        className="w-full bg-background border border-border rounded-lg pl-10 pr-4 py-2.5 text-white focus:outline-none focus:border-zinc-500 transition-colors placeholder:text-zinc-600 text-sm"
                        required
                    />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <label className="text-sm font-medium text-white">Date</label>
                    <div className="relative">
                        <Calendar className="absolute left-3 top-3 w-4 h-4 text-zinc-500" />
                        <input 
                            type="text" 
                            name="date"
                            value={formData.date}
                            onChange={handleChange}
                            placeholder="e.g. Fri, Oct 24"
                            className="w-full bg-background border border-border rounded-lg pl-10 pr-4 py-2.5 text-white focus:outline-none focus:border-zinc-500 transition-colors placeholder:text-zinc-600 text-sm"
                            required
                        />
                    </div>
                </div>
                <div className="space-y-2">
                    <label className="text-sm font-medium text-white">Time</label>
                    <div className="relative">
                        <Calendar className="absolute left-3 top-3 w-4 h-4 text-zinc-500" />
                        <input 
                            type="text" 
                            name="time"
                            value={formData.time}
                            onChange={handleChange}
                            placeholder="e.g. 8:00 PM EST"
                            className="w-full bg-background border border-border rounded-lg pl-10 pr-4 py-2.5 text-white focus:outline-none focus:border-zinc-500 transition-colors placeholder:text-zinc-600 text-sm"
                            required
                        />
                    </div>
                </div>
              </div>

               <div className="space-y-2">
                <label className="text-sm font-medium text-white">Location</label>
                <div className="relative">
                    <MapPin className="absolute left-3 top-3 w-4 h-4 text-zinc-500" />
                    <input 
                        type="text" 
                        name="location"
                        value={formData.location}
                        onChange={handleChange}
                        placeholder="e.g. Discord Stage"
                        className="w-full bg-background border border-border rounded-lg pl-10 pr-4 py-2.5 text-white focus:outline-none focus:border-zinc-500 transition-colors placeholder:text-zinc-600 text-sm"
                        required
                    />
                </div>
              </div>
          </div>

          <div className="bg-surface border border-border rounded-xl p-6 space-y-6">
              <h2 className="text-sm font-medium text-zinc-400 uppercase tracking-wider mb-4 border-b border-border pb-2">Details</h2>
              
              <div className="space-y-2">
                <label className="text-sm font-medium text-white">Description</label>
                <div className="relative">
                    <AlignLeft className="absolute left-3 top-3 w-4 h-4 text-zinc-500" />
                    <textarea 
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        placeholder="What's the agenda?"
                        rows={4}
                        className="w-full bg-background border border-border rounded-lg pl-10 pr-4 py-2.5 text-white focus:outline-none focus:border-zinc-500 transition-colors placeholder:text-zinc-600 text-sm resize-none"
                        required
                    />
                </div>
              </div>

               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <label className="text-sm font-medium text-white">Type</label>
                    <select 
                        name="type"
                        value={formData.type}
                        onChange={handleChange}
                        className="w-full bg-background border border-border rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-zinc-500 transition-colors text-sm appearance-none cursor-pointer"
                    >
                        <option value="social">Social</option>
                        <option value="workshop">Workshop</option>
                        <option value="talk">Talk</option>
                    </select>
                </div>

                 <div className="space-y-2">
                    <label className="text-sm font-medium text-white">Capacity</label>
                    <div className="relative">
                        <Users className="absolute left-3 top-3 w-4 h-4 text-zinc-500" />
                        <input 
                            type="number" 
                            name="capacity"
                            value={formData.capacity}
                            onChange={handleChange}
                            className="w-full bg-background border border-border rounded-lg pl-10 pr-4 py-2.5 text-white focus:outline-none focus:border-zinc-500 transition-colors text-sm"
                        />
                    </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-white">Tags</label>
                <div className="relative">
                    <Tag className="absolute left-3 top-3 w-4 h-4 text-zinc-500" />
                    <input 
                        type="text" 
                        name="tags"
                        value={formData.tags}
                        onChange={handleChange}
                        placeholder="e.g. React, Backend (comma separated)"
                        className="w-full bg-background border border-border rounded-lg pl-10 pr-4 py-2.5 text-white focus:outline-none focus:border-zinc-500 transition-colors placeholder:text-zinc-600 text-sm"
                    />
                </div>
              </div>
          </div>

          <div className="flex gap-4 pt-4">
            <button 
                type="button" 
                onClick={onCancel}
                className="px-6 py-2.5 bg-transparent hover:bg-surface text-zinc-300 rounded-lg text-sm font-medium transition-colors"
            >
                Cancel
            </button>
            <button 
                type="submit" 
                className="px-6 py-2.5 bg-white text-black hover:bg-zinc-200 rounded-lg text-sm font-medium shadow-sm transition-colors"
            >
                Create Event
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};