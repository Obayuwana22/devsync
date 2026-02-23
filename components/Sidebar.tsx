import React from 'react';
import { Compass, Ticket, Code, Settings, PlusCircle, LogOut } from 'lucide-react';
import { AppView, User } from '../types';

interface SidebarProps {
  currentView: AppView;
  onViewChange: (view: AppView) => void;
  ticketCount: number;
  user: User | null;
  onLogout: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ currentView, onViewChange, ticketCount, user, onLogout }) => {
  const navItems = [
    { id: AppView.DISCOVERY, label: 'Explore', icon: Compass },
    { id: AppView.TICKETS, label: 'My Tickets', icon: Ticket, badge: ticketCount > 0 ? ticketCount : undefined },
    { id: AppView.CREATE, label: 'Host Event', icon: PlusCircle },
  ];

  return (
    <div className="w-20 lg:w-64 h-screen bg-background border-r border-border flex flex-col justify-between z-50">
      <div>
        <div className="h-16 flex items-center justify-center lg:justify-start lg:px-6 mb-6">
          <div className="flex items-center gap-3">
             <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
                <Code className="text-black w-5 h-5" />
             </div>
             <span className="hidden lg:block font-semibold text-lg text-white tracking-tight">
                DevSync
             </span>
          </div>
        </div>

        <nav className="flex flex-col gap-1 px-3">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onViewChange(item.id)}
                className={`flex items-center px-3 py-2.5 rounded-lg transition-all duration-200 group relative text-sm
                  ${isActive 
                    ? 'bg-surface-highlight text-white font-medium' 
                    : 'text-zinc-400 hover:bg-surface hover:text-zinc-200'
                  }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-zinc-500 group-hover:text-zinc-300'}`} />
                <span className="hidden lg:block ml-3">
                  {item.label}
                </span>
                
                {item.badge && (
                   <span className="hidden lg:flex ml-auto bg-zinc-800 text-zinc-300 text-[10px] font-medium px-1.5 py-0.5 rounded-full min-w-[18px] items-center justify-center">
                     {item.badge}
                   </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      <div className="p-4 border-t border-border">
        <div className="flex items-center w-full p-2 rounded-lg mb-1 hover:bg-surface transition-colors cursor-pointer group">
          <img 
            src={user?.avatar || "https://picsum.photos/40/40"}
            alt="User" 
            className="w-8 h-8 rounded-full bg-surface-highlight"
          />
          <div className="hidden lg:block ml-3 text-left overflow-hidden">
            <p className="text-sm font-medium text-white truncate group-hover:text-white transition-colors">{user?.name || 'Guest'}</p>
            <p className="text-xs text-zinc-500 truncate">Pro Member</p>
          </div>
        </div>
        
        <button 
            onClick={onLogout}
            className="flex items-center justify-center lg:justify-start w-full p-2 text-zinc-500 hover:text-zinc-300 rounded-lg transition-colors mt-1"
        >
             <LogOut className="w-4 h-4" />
             <span className="hidden lg:block ml-3 text-xs font-medium">Sign Out</span>
        </button>
      </div>
    </div>
  );
};