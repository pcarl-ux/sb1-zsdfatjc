import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, User, Heart, MapPin, Search, LogOut } from 'lucide-react';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { useAuth } from '../../contexts/AuthContext';

export const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, signOut } = useAuth();

  const isActive = (path: string) => location.pathname === path;
  const isPartnerLoggedIn = location.pathname === '/vendor';

  const handlePartnerLogout = () => {
    // Clear any partner authentication data (localStorage, sessionStorage, etc.)
    // In a real app, you'd also make an API call to invalidate the session
    console.log('Partner logging out...');
    
    // Redirect to home page
    navigate('/');
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <Link to="/">
                <h1 className="text-2xl font-bold text-slate-900">
                  <span className="text-amber-500">trot</span>planet
                </h1>
                <p className="text-xs text-slate-500 -mt-1">Off the beaten path</p>
              </Link>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:block">
            <div className="flex items-center space-x-8">
              <Link 
                to="/destinations" 
                className={`transition-colors ${
                  isActive('/destinations') 
                    ? 'text-amber-500 font-medium' 
                    : 'text-slate-700 hover:text-amber-500'
                }`}
              >
                Destinations
              </Link>
              <Link 
                to="/experience" 
                className={`transition-colors ${
                  isActive('/experience') 
                    ? 'text-amber-500 font-medium' 
                    : 'text-slate-700 hover:text-amber-500'
                }`}
              >
                Experiences
              </Link>
              <Link 
                to="/about" 
                className={`transition-colors ${
                  isActive('/about') 
                    ? 'text-amber-500 font-medium' 
                    : 'text-slate-700 hover:text-amber-500'
                }`}
              >
                About
              </Link>
              <Link 
                to="/help" 
                className={`transition-colors ${
                  isActive('/help') 
                    ? 'text-amber-500 font-medium' 
                    : 'text-slate-700 hover:text-amber-500'
                }`}
              >
                Help & FAQs
              </Link>
            </div>
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center space-x-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className="p-2"
            >
              <Search className="w-5 h-5" />
            </Button>
            <Button variant="ghost" size="sm" className="p-2">
              <Heart className="w-5 h-5" />
            </Button>
            <Button variant="ghost" size="sm" className="p-2">
              <User className="w-5 h-5" />
            </Button>
            
            {/* Customer Authentication */}
            <div className="flex items-center space-x-3 border-l border-slate-200 pl-4">
              {user ? (
                <>
                  <span className="text-sm text-slate-600">
                    {user.email}
                  </span>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={async () => {
                      await signOut();
                      navigate('/');
                    }}
                  >
                    <LogOut className="w-4 h-4 mr-1" />
                    Sign Out
                  </Button>
                </>
              ) : (
                <>
                  <Link to="/signin">
                    <Button variant="outline" size="sm">
                      Sign In
                    </Button>
                  </Link>
                  <Link to="/signup">
                    <Button variant="gold" size="sm">
                      Sign Up
                    </Button>
                  </Link>
                </>
              )}
            </div>
            
            {/* Partner Authentication */}
            <div className="border-l border-slate-200 pl-4">
              {isPartnerLoggedIn ? (
                <button
                  onClick={handlePartnerLogout}
                  className="text-sm text-slate-600 hover:text-red-600 transition-colors"
                >
                  Log Out
                </button>
              ) : (
                <Link 
                  to="/partner-login" 
                  className="text-sm text-slate-600 hover:text-amber-600 transition-colors"
                >
                  Partner Login
                </Link>
              )}
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </Button>
          </div>
        </div>

        {/* Search Bar (when expanded) */}
        {isSearchOpen && (
          <div className="py-4 border-t border-slate-200">
            <div className="relative max-w-md mx-auto">
              <Input
                placeholder="Search destinations or experiences..."
                icon={<Search className="w-5 h-5" />}
                className="w-full"
              />
            </div>
          </div>
        )}
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden border-t border-slate-200">
          <div className="px-2 pt-2 pb-3 space-y-1">
            <Link
              to="/destinations"
              className={`block px-3 py-2 rounded-md transition-colors ${
                isActive('/destinations')
                  ? 'text-amber-500 bg-amber-50 font-medium'
                  : 'text-slate-700 hover:text-amber-500 hover:bg-slate-50'
              }`}
              onClick={() => setIsMenuOpen(false)}
            >
              Destinations
            </Link>
            <Link
              to="/experience"
              className={`block px-3 py-2 rounded-md transition-colors ${
                isActive('/experience')
                  ? 'text-amber-500 bg-amber-50 font-medium'
                  : 'text-slate-700 hover:text-amber-500 hover:bg-slate-50'
              }`}
              onClick={() => setIsMenuOpen(false)}
            >
              Experiences
            </Link>
            <Link
              to="/about"
              className={`block px-3 py-2 rounded-md transition-colors ${
                isActive('/about')
                  ? 'text-amber-500 bg-amber-50 font-medium'
                  : 'text-slate-700 hover:text-amber-500 hover:bg-slate-50'
              }`}
              onClick={() => setIsMenuOpen(false)}
            >
              About
            </Link>
            <Link
              to="/help"
              className={`block px-3 py-2 rounded-md transition-colors ${
                isActive('/help')
                  ? 'text-amber-500 bg-amber-50 font-medium'
                  : 'text-slate-700 hover:text-amber-500 hover:bg-slate-50'
              }`}
              onClick={() => setIsMenuOpen(false)}
            >
              Help & FAQs
            </Link>
            
            {/* Customer Authentication */}
            <div className="pt-4 pb-2 border-t border-slate-200">
              <p className="px-3 text-xs font-medium text-slate-500 uppercase tracking-wider mb-2">
                Customer
              </p>
              <div className="space-y-2">
                {user ? (
                  <>
                    <div className="px-3 py-2 text-sm text-slate-600 bg-slate-50 rounded-md">
                      {user.email}
                    </div>
                    <Button
                      variant="outline"
                      className="w-full"
                      onClick={async () => {
                        await signOut();
                        navigate('/');
                        setIsMenuOpen(false);
                      }}
                    >
                      <LogOut className="w-4 h-4 mr-2" />
                      Sign Out
                    </Button>
                  </>
                ) : (
                  <>
                    <Link to="/signin">
                      <Button variant="outline" className="w-full">
                        Sign In
                      </Button>
                    </Link>
                    <Link to="/signup">
                      <Button variant="gold" className="w-full">
                        Sign Up
                      </Button>
                    </Link>
                  </>
                )}
              </div>
            </div>
            
            {/* Partner Authentication */}
            <div className="pt-2 border-t border-slate-200">
              <p className="px-3 text-xs font-medium text-slate-500 uppercase tracking-wider mb-2">
                Partner
              </p>
              {isPartnerLoggedIn ? (
                <Button 
                  variant="outline" 
                  className="w-full text-red-600 border-red-200 hover:bg-red-50" 
                  onClick={() => {
                    handlePartnerLogout();
                    setIsMenuOpen(false);
                  }}
                >
                  Log Out
                </Button>
              ) : (
                <Link to="/partner-login">
                  <Button variant="outline" className="w-full" onClick={() => setIsMenuOpen(false)}>
                    Partner Login
                  </Button>
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};