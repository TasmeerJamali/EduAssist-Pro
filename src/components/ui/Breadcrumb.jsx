import React from 'react';
import { useLocation } from 'react-router-dom';
import Icon from '../AppIcon';

const Breadcrumb = () => {
  const location = useLocation();

  const getBreadcrumbItems = () => {
    const path = location?.pathname;
    
    const breadcrumbMap = {
      '/dashboard': [
        { label: 'Dashboard', path: '/dashboard', isActive: true }
      ],
      '/course-assignments': [
        { label: 'Dashboard', path: '/dashboard', isActive: false },
        { label: 'Courses', path: '/course-assignments', isActive: true }
      ],
      '/assignment-details': [
        { label: 'Dashboard', path: '/dashboard', isActive: false },
        { label: 'Courses', path: '/course-assignments', isActive: false },
        { label: 'Assignment Details', path: '/assignment-details', isActive: true }
      ],
      '/settings': [
        { label: 'Dashboard', path: '/dashboard', isActive: false },
        { label: 'Settings', path: '/settings', isActive: true }
      ]
    };

    return breadcrumbMap?.[path] || [];
  };

  const breadcrumbItems = getBreadcrumbItems();

  if (breadcrumbItems?.length <= 1) {
    return null;
  }

  const handleNavigation = (path) => {
    if (path !== location?.pathname) {
      window.location.href = path;
    }
  };

  return (
    <nav className="flex items-center space-x-2 text-sm text-muted-foreground mb-6" aria-label="Breadcrumb">
      <ol className="flex items-center space-x-2">
        {breadcrumbItems?.map((item, index) => (
          <li key={item?.path} className="flex items-center">
            {index > 0 && (
              <Icon 
                name="ChevronRight" 
                size={14} 
                className="mx-2 text-muted-foreground/60" 
              />
            )}
            
            {item?.isActive ? (
              <span className="text-foreground font-medium">
                {item?.label}
              </span>
            ) : (
              <button
                onClick={() => handleNavigation(item?.path)}
                className="text-muted-foreground hover:text-foreground transition-smooth focus:outline-none focus:text-foreground"
              >
                {item?.label}
              </button>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
};

export default Breadcrumb;