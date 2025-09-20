import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMoreMenuOpen, setIsMoreMenuOpen] = useState(false);
  const location = useLocation();

  const navigationItems = [
    {
      label: 'Dashboard',
      path: '/dashboard',
      icon: 'Home',
      tooltip: 'View all courses and urgent assignments'
    },
    {
      label: 'Courses',
      path: '/course-assignments',
      icon: 'BookOpen',
      tooltip: 'Manage course assignments'
    }
  ];

  const moreItems = [
    {
      label: 'Settings',
      path: '/settings',
      icon: 'Settings',
      tooltip: 'System configuration and preferences'
    }
  ];

  const isActivePath = (path) => {
    return location?.pathname === path || 
           (path === '/course-assignments' && location?.pathname === '/assignment-details');
  };

  const handleNavigation = (path) => {
    window.location.href = path;
    setIsMobileMenuOpen(false);
    setIsMoreMenuOpen(false);
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
    setIsMoreMenuOpen(false);
  };

  const toggleMoreMenu = () => {
    setIsMoreMenuOpen(!isMoreMenuOpen);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-card border-b border-border shadow-subtle">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between h-16 px-4 lg:px-6">
          {/* Logo */}
          <div className="flex items-center">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Icon name="GraduationCap" size={20} color="white" />
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-semibold text-foreground">EduAssist Pro</span>
                <span className="text-xs text-muted-foreground hidden sm:block">Bahria University</span>
              </div>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1">
            {navigationItems?.map((item) => (
              <div key={item?.path} className="relative group">
                <Button
                  variant={isActivePath(item?.path) ? "default" : "ghost"}
                  size="sm"
                  onClick={() => handleNavigation(item?.path)}
                  className="flex items-center space-x-2 px-3 py-2 transition-smooth"
                >
                  <Icon name={item?.icon} size={16} />
                  <span>{item?.label}</span>
                </Button>
                
                {/* Tooltip */}
                <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 bg-popover text-popover-foreground text-xs rounded-md shadow-medium opacity-0 group-hover:opacity-100 transition-smooth pointer-events-none whitespace-nowrap z-10">
                  {item?.tooltip}
                  <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-popover"></div>
                </div>
              </div>
            ))}

            {/* More Menu */}
            <div className="relative">
              <Button
                variant="ghost"
                size="sm"
                onClick={toggleMoreMenu}
                className="flex items-center space-x-2 px-3 py-2 transition-smooth"
              >
                <Icon name="MoreHorizontal" size={16} />
                <span>More</span>
              </Button>

              {/* More Dropdown */}
              {isMoreMenuOpen && (
                <div className="absolute top-full right-0 mt-2 w-48 bg-popover border border-border rounded-lg shadow-elevated z-20 animate-fade-in">
                  <div className="py-1">
                    {moreItems?.map((item) => (
                      <button
                        key={item?.path}
                        onClick={() => handleNavigation(item?.path)}
                        className={`w-full flex items-center space-x-3 px-4 py-2 text-sm transition-smooth hover:bg-muted ${
                          isActivePath(item?.path) ? 'bg-muted text-primary' : 'text-popover-foreground'
                        }`}
                      >
                        <Icon name={item?.icon} size={16} />
                        <span>{item?.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </nav>

          {/* Session Status & Mobile Menu Button */}
          <div className="flex items-center space-x-4">
            {/* Session Status Indicator */}
            <div className="hidden lg:flex items-center space-x-2 text-sm text-muted-foreground">
              <div className="flex items-center space-x-1">
                <div className="w-2 h-2 bg-success rounded-full animate-pulse-soft"></div>
                <span>Portal Connected</span>
              </div>
              <span className="text-xs">Last sync: 2 min ago</span>
            </div>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleMobileMenu}
              className="md:hidden p-2"
            >
              <Icon name={isMobileMenuOpen ? "X" : "Menu"} size={20} />
            </Button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-card border-t border-border animate-slide-in">
            <div className="px-4 py-2 space-y-1">
              {navigationItems?.map((item) => (
                <button
                  key={item?.path}
                  onClick={() => handleNavigation(item?.path)}
                  className={`w-full flex items-center space-x-3 px-3 py-3 rounded-md text-sm transition-smooth ${
                    isActivePath(item?.path) 
                      ? 'bg-primary text-primary-foreground' 
                      : 'text-foreground hover:bg-muted'
                  }`}
                >
                  <Icon name={item?.icon} size={18} />
                  <span>{item?.label}</span>
                </button>
              ))}
              
              {moreItems?.map((item) => (
                <button
                  key={item?.path}
                  onClick={() => handleNavigation(item?.path)}
                  className={`w-full flex items-center space-x-3 px-3 py-3 rounded-md text-sm transition-smooth ${
                    isActivePath(item?.path) 
                      ? 'bg-primary text-primary-foreground' 
                      : 'text-foreground hover:bg-muted'
                  }`}
                >
                  <Icon name={item?.icon} size={18} />
                  <span>{item?.label}</span>
                </button>
              ))}

              {/* Mobile Session Status */}
              <div className="flex items-center justify-between px-3 py-3 text-sm text-muted-foreground border-t border-border mt-2 pt-3">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-success rounded-full animate-pulse-soft"></div>
                  <span>Portal Connected</span>
                </div>
                <span className="text-xs">2 min ago</span>
              </div>
            </div>
          </div>
        )}
      </div>
      {/* Overlay for mobile menu */}
      {(isMobileMenuOpen || isMoreMenuOpen) && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-25 z-10"
          onClick={() => {
            setIsMobileMenuOpen(false);
            setIsMoreMenuOpen(false);
          }}
        />
      )}
    </header>
  );
};

export default Header;