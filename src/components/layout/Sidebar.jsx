import { NavLink } from 'react-router-dom';
import { CalendarPlus, BarChart3, List, Settings, Ticket, X } from 'lucide-react';

const navItems = [
  { to: '/', label: 'Create Events', icon: CalendarPlus },
  { to: '/dashboard', label: 'Dashboard', icon: BarChart3 },
  { to: '/manage', label: 'Manage Events', icon: List },
  { to: '/settings', label: 'Settings', icon: Settings },
];

export default function Sidebar({ open, onClose }) {
  return (
    <>
      {/* Mobile overlay */}
      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col bg-gray-900 text-white transition-transform duration-200 ease-in-out lg:translate-x-0 ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Brand / title */}
        <div className="flex h-16 items-center justify-between px-6">
          <div className="flex items-center gap-2">
            <Ticket className="h-6 w-6 text-indigo-400" />
            <span className="text-lg font-semibold tracking-tight">
              Ticket Tailor
            </span>
          </div>

          {/* Close button — visible only on mobile */}
          <button
            onClick={onClose}
            className="rounded-md p-1 hover:bg-gray-800 lg:hidden"
            aria-label="Close sidebar"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="mt-4 flex-1 space-y-1 px-3">
          {navItems.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-indigo-600 text-white'
                    : 'text-gray-300 hover:bg-gray-800 hover:text-white'
                }`
              }
            >
              <Icon className="h-5 w-5 shrink-0" />
              {label}
            </NavLink>
          ))}
        </nav>
      </aside>
    </>
  );
}
