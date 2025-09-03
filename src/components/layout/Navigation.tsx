import { Link, useLocation } from 'react-router-dom';
import { Users, UserPlus, MapPin } from 'lucide-react';
import { cn } from '@/lib/utils';

const Navigation = () => {
  const location = useLocation();

  const navItems = [
    { to: '/', label: 'Dashboard', icon: Users },
    { to: '/customers', label: 'All Customers', icon: Users },
    { to: '/customers/new', label: 'Add Customer', icon: UserPlus },
    { to: '/addresses', label: 'Manage Addresses', icon: MapPin },
  ];

  return (
    <nav className="bg-card border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="text-xl font-bold text-primary">
            Customer Management
          </Link>
          
          <div className="hidden md:flex space-x-1">
            {navItems.map(({ to, label, icon: Icon }) => (
              <Link
                key={to}
                to={to}
                className={cn(
                  "flex items-center px-4 py-2 rounded-md text-sm font-medium transition-colors",
                  location.pathname === to
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                )}
              >
                <Icon className="w-4 h-4 mr-2" />
                {label}
              </Link>
            ))}
          </div>
          
          {/* Mobile menu - simplified for demo */}
          <div className="md:hidden">
            <Link
              to="/customers"
              className="flex items-center px-3 py-2 rounded-md text-sm font-medium bg-primary text-primary-foreground"
            >
              <Users className="w-4 h-4 mr-2" />
              Customers
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;