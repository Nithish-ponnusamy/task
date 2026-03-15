import { Link, useLocation } from 'react-router';
import { 
  LayoutDashboard, 
  Plus, 
  UserPlus, 
  Package, 
  History,
  ChevronRight
} from 'lucide-react';

const navItems = [
  { path: '/', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/add-asset', label: 'Add Asset', icon: Plus },
  { path: '/assign-asset', label: 'Assign Asset', icon: UserPlus },
  { path: '/asset-list', label: 'Asset List', icon: Package },
  { path: '/asset-history', label: 'Asset History', icon: History },
];

export function Sidebar() {
  const location = useLocation();

  return (
    <aside className="w-64 bg-white border-r border-gray-200 min-h-screen">
      <div className="p-6">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
            <Package className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-semibold text-gray-900">AssetTrack</h1>
            <p className="text-xs text-gray-500">Asset Management</p>
          </div>
        </div>
      </div>

      <nav className="px-3 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
                isActive
                  ? 'bg-blue-50 text-blue-700'
                  : 'text-gray-700 hover:bg-gray-50'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="flex-1 font-medium text-sm">{item.label}</span>
              {isActive && <ChevronRight className="w-4 h-4" />}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
