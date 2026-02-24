import { Link, useLocation } from '@tanstack/react-router';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useGetCallerUserProfile, useIsCallerAdmin } from '../hooks/useQueries';
import { Button } from '@/components/ui/button';
import { Menu, X, User, Car, Shield } from 'lucide-react';
import { useState } from 'react';
import LoginButton from './LoginButton';

export default function Navigation() {
  const { identity } = useInternetIdentity();
  const { data: userProfile } = useGetCallerUserProfile();
  const { data: isAdmin } = useIsCallerAdmin();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isAuthenticated = !!identity;

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <nav className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <img src="/assets/generated/logo.dim_200x200.png" alt="SafeRide Women" className="h-10 w-10" />
          <span className="font-bold text-xl text-primary">SafeRide Women</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-6">
          {isAuthenticated && userProfile && (
            <>
              {userProfile.roleType === 'passenger' && (
                <Link to="/passenger">
                  <Button variant={location.pathname === '/passenger' ? 'default' : 'ghost'} size="sm">
                    <User className="h-4 w-4 mr-2" />
                    My Rides
                  </Button>
                </Link>
              )}
              {userProfile.roleType === 'driver' && (
                <Link to="/driver">
                  <Button variant={location.pathname === '/driver' ? 'default' : 'ghost'} size="sm">
                    <Car className="h-4 w-4 mr-2" />
                    Driver Dashboard
                  </Button>
                </Link>
              )}
              {isAdmin && (
                <Link to="/admin">
                  <Button variant={location.pathname === '/admin' ? 'default' : 'ghost'} size="sm">
                    <Shield className="h-4 w-4 mr-2" />
                    Admin
                  </Button>
                </Link>
              )}
              <span className="text-sm text-muted-foreground">Welcome, {userProfile.name}</span>
            </>
          )}
          <LoginButton />
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-border bg-background">
          <div className="container mx-auto px-4 py-4 flex flex-col gap-3">
            {isAuthenticated && userProfile && (
              <>
                <span className="text-sm text-muted-foreground mb-2">Welcome, {userProfile.name}</span>
                {userProfile.roleType === 'passenger' && (
                  <Link to="/passenger" onClick={() => setMobileMenuOpen(false)}>
                    <Button variant={location.pathname === '/passenger' ? 'default' : 'ghost'} className="w-full justify-start">
                      <User className="h-4 w-4 mr-2" />
                      My Rides
                    </Button>
                  </Link>
                )}
                {userProfile.roleType === 'driver' && (
                  <Link to="/driver" onClick={() => setMobileMenuOpen(false)}>
                    <Button variant={location.pathname === '/driver' ? 'default' : 'ghost'} className="w-full justify-start">
                      <Car className="h-4 w-4 mr-2" />
                      Driver Dashboard
                    </Button>
                  </Link>
                )}
                {isAdmin && (
                  <Link to="/admin" onClick={() => setMobileMenuOpen(false)}>
                    <Button variant={location.pathname === '/admin' ? 'default' : 'ghost'} className="w-full justify-start">
                      <Shield className="h-4 w-4 mr-2" />
                      Admin
                    </Button>
                  </Link>
                )}
              </>
            )}
            <LoginButton />
          </div>
        </div>
      )}
    </header>
  );
}
