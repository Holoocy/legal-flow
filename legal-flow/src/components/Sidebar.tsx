import { Link, useLocation } from 'react-router-dom';
import { Scale, LayoutDashboard, Gavel, FileText, DollarSign, FolderOpen, Mail, Calendar, AlertTriangle, Settings, LogOut } from 'lucide-react';
import { cn } from '../lib/utils';

const navigation = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Litigation', href: '/litigation', icon: Gavel },
  { name: 'Contracts', href: '/contracts', icon: FileText },
  { name: 'Garnishee Orders', href: '/garnishee', icon: DollarSign },
  { name: 'Documents', href: '/documents', icon: FolderOpen },
  { name: 'Email Intelligence', href: '/emails', icon: Mail },
  { name: 'Calendar', href: '/calendar', icon: Calendar },
  { name: 'Escalations', href: '/escalations', icon: AlertTriangle },
];

export function Sidebar() {
  const location = useLocation();

  return (
    <div className="flex flex-col h-screen w-64 bg-white border-r border-slate-200">
      {/* Logo */}
      <div className="p-6 border-b border-slate-200">
        <Link to="/dashboard" className="flex items-center gap-3">
          <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center">
            <Scale className="w-6 h-6 text-white" />
          </div>
          <div>
            <span className="text-slate-900 text-xl tracking-tight block">LegalFlow</span>
            <span className="text-slate-500 text-xs">Legal Operations</span>
          </div>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {navigation.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.href;
          
          return (
            <Link
              key={item.name}
              to={item.href}
              className={cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all',
                isActive
                  ? 'bg-indigo-50 text-indigo-700'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              )}
            >
              <Icon className="w-5 h-5" />
              <span className="text-sm">{item.name}</span>
            </Link>
          );
        })}
      </nav>

      {/* Bottom Section */}
      <div className="p-4 border-t border-slate-200 space-y-1">
        <button className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-all w-full">
          <Settings className="w-5 h-5" />
          <span className="text-sm">Settings</span>
        </button>
        <Link 
          to="/login"
          className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-all"
        >
          <LogOut className="w-5 h-5" />
          <span className="text-sm">Sign out</span>
        </Link>
      </div>
    </div>
  );
}
