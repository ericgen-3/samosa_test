import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

interface HeaderProps {
  className?: string;
}

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const navigationItems = [
    { path: '/home-dashboard', label: 'Home', icon: 'Home' },
    { path: '/method-selection', label: 'Order', icon: 'ShoppingCart' },
    { path: '/ingredient-information', label: 'Ingredients', icon: 'Info' },
  ];

  const isActivePath = (path: string) => location.pathname === path;

  return (
    <header className="fixed top-0 left-0 right-0 bg-card border-b border-border z-200 shadow-warm-sm">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link 
            to="/" 
            className="flex items-center gap-3 hover:opacity-80 transition-opacity duration-base"
          >
            <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-lg">JS</span>
            </div>
            <div className="hidden sm:block">
              <h1 className="text-base font-bold text-foreground">Just Samosa</h1>
              <p className="text-xs text-muted-foreground">Zurich • Authentic Kenyan</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            <Link
              to="/"
              className="text-sm font-medium text-foreground hover:text-primary transition-colors duration-base"
            >
              Home
            </Link>
            <Link
              to="/ingredient-information"
              className="text-sm font-medium text-foreground hover:text-primary transition-colors duration-base"
            >
              Our Ingredients
            </Link>
            <Button
              onClick={() => navigate('/method-selection')}
              variant="default"
              size="sm"
              className="h-10 text-sm"
            >
              Order Now
            </Button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-muted transition-colors duration-base"
            aria-label="Toggle mobile menu"
            aria-expanded={isMobileMenuOpen}
          >
            <Icon name={isMobileMenuOpen ? 'X' : 'Menu'} size={24} />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-t border-border bg-card">
          <nav className="px-5 py-4 space-y-3">
            <Link
              to="/"
              className="block text-sm font-medium text-foreground hover:text-primary transition-colors duration-base py-2"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Home
            </Link>
            <Link
              to="/ingredient-information"
              className="block text-sm font-medium text-foreground hover:text-primary transition-colors duration-base py-2"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Our Ingredients
            </Link>
            <Button
              onClick={() => {
                navigate('/method-selection');
                setIsMobileMenuOpen(false);
              }}
              variant="default"
              size="sm"
              fullWidth
              className="h-10 text-sm"
            >
              Order Now
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;