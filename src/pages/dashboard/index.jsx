import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import academicService from '../../services/academicService';
import Header from '../../components/ui/Header';
import Breadcrumb from '../../components/ui/Breadcrumb';
import QuickActions from '../../components/ui/QuickActions';
import CourseCard from './components/CourseCard';
import UrgentAssignments from './components/UrgentAssignments';
import StatsSummary from './components/StatsSummary';
import SyncStatus from './components/SyncStatus';
import FilterControls from './components/FilterControls';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const Dashboard = () => {
  const navigate = useNavigate();
  const { user, userProfile } = useAuth();
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [lastSync, setLastSync] = useState(new Date());
  const [isAutoSyncEnabled, setIsAutoSyncEnabled] = useState(true);
  const [filters, setFilters] = useState({
    courseStatus: 'all',
    assignmentType: 'all',
    sortBy: 'recent'
  });

  // Real data state
  const [courses, setCourses] = useState([]);
  const [urgentAssignments, setUrgentAssignments] = useState([]);
  const [stats, setStats] = useState({
    totalAssignments: 0,
    pendingAssignments: 0,
    completedAssignments: 0,
    overdueAssignments: 0,
    completionRate: 0,
    totalChange: 0,
    pendingChange: 0,
    completedChange: 0,
    overdueChange: 0,
    upcomingDeadlines: []
  });

  useEffect(() => {
    if (user) {
      loadDashboardData();
    }
  }, [user]);

  const loadDashboardData = async () => {
    if (!user?.id) return;
    
    setIsLoading(true);
    setError('');
    
    try {
      // Load courses
      const { data: coursesData, error: coursesError } = await academicService?.getUserCourses(user?.id);
      if (coursesError) {
        setError(coursesError);
        return;
      }

      // Load urgent assignments
      const { data: urgentData, error: urgentError } = await academicService?.getUrgentAssignments(user?.id);
      if (urgentError) {
        console.log('Urgent assignments error:', urgentError);
        setUrgentAssignments([]);
      } else {
        setUrgentAssignments(urgentData || []);
      }

      // Load user statistics
      const { data: statsData, error: statsError } = await academicService?.getUserStats(user?.id);
      if (statsError) {
        console.log('Stats error:', statsError);
      } else {
        setStats({
          totalAssignments: statsData?.totalAssignments || 0,
          pendingAssignments: statsData?.pendingAssignments || 0,
          completedAssignments: statsData?.completedAssignments || 0,
          overdueAssignments: statsData?.overdueAssignments || 0,
          completionRate: statsData?.completionRate || 0,
          totalChange: 0, // TODO: Implement change tracking
          pendingChange: 0,
          completedChange: 0,
          overdueChange: 0,
          upcomingDeadlines: []
        });
      }

      // Transform courses to expected format
      const transformedCourses = coursesData?.map(course => ({
        id: course?.id,
        name: course?.name,
        code: course?.code,
        instructor: course?.instructor,
        credits: course?.credits,
        totalAssignments: 0, // TODO: Calculate from assignments
        pendingAssignments: 0,
        completedAssignments: 0,
        completionPercentage: 0,
        status: course?.status || 'active',
        hasNewAssignments: false,
        lastSync: new Date(),
        recentActivity: `Enrolled in ${course?.name}`
      })) || [];

      setCourses(transformedCourses);
      setLastSync(new Date());
    } catch (error) {
      console.log('Dashboard load error:', error);
      setError('Failed to load dashboard data. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSync = async () => {
    if (!user?.id) return;
    
    await loadDashboardData();
    return new Promise(resolve => setTimeout(resolve, 1000));
  };

  const handleToggleAutoSync = () => {
    setIsAutoSyncEnabled(!isAutoSyncEnabled);
  };

  const handleViewAssignments = (courseId) => {
    navigate('/course-assignments', { state: { selectedCourse: courseId } });
  };

  const handleViewAssignmentDetails = (assignmentId) => {
    if (assignmentId === 'all') {
      navigate('/course-assignments', { state: { filter: 'urgent' } });
    } else {
      navigate('/assignment-details', { state: { assignmentId } });
    }
  };

  const handleFilterChange = (filterType, value) => {
    setFilters(prev => ({
      ...prev,
      [filterType]: value
    }));
  };

  const handleClearFilters = () => {
    setFilters({
      courseStatus: 'all',
      assignmentType: 'all',
      sortBy: 'recent'
    });
  };

  const handleQuickAction = async (actionId) => {
    switch (actionId) {
      case 'sync-all':
        await handleSync();
        break;
      case 'scan-urgent':
        // Reload urgent assignments
        if (user?.id) {
          const { data } = await academicService?.getUrgentAssignments(user?.id);
          setUrgentAssignments(data || []);
        }
        break;
      case 'generate-report':
        // TODO: Implement report generation
        break;
      default:
        break;
    }
  };

  const filterCourses = (courses) => {
    let filtered = [...courses];

    // Filter by course status
    if (filters?.courseStatus !== 'all') {
      filtered = filtered?.filter(course => course?.status === filters?.courseStatus);
    }

    // Sort courses
    switch (filters?.sortBy) {
      case 'alphabetical':
        filtered?.sort((a, b) => a?.name?.localeCompare(b?.name));
        break;
      case 'progress':
        filtered?.sort((a, b) => b?.completionPercentage - a?.completionPercentage);
        break;
      case 'urgent':
        filtered?.sort((a, b) => {
          const urgencyOrder = { 'overdue': 0, 'due_soon': 1, 'active': 2, 'completed': 3 };
          return urgencyOrder?.[a?.status] - urgencyOrder?.[b?.status];
        });
        break;
      default: // recent
        filtered?.sort((a, b) => new Date(b?.lastSync) - new Date(a?.lastSync));
        break;
    }

    return filtered;
  };

  const filteredCourses = filterCourses(courses);

  if (isLoading && courses?.length === 0) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="pt-16">
          <div className="max-w-7xl mx-auto px-4 lg:px-6 py-8">
            <div className="flex items-center justify-center h-64">
              <div className="flex items-center space-x-3">
                <Icon name="RefreshCw" size={24} className="text-primary animate-spin" />
                <span className="text-lg text-muted-foreground">Loading dashboard...</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="pt-16">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 py-8">
          <Breadcrumb />
          
          {error && (
            <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-4 mb-6">
              <div className="flex items-start space-x-2">
                <Icon name="AlertCircle" size={16} className="text-destructive mt-0.5 flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-destructive">{error}</p>
                  <button
                    onClick={() => navigator.clipboard?.writeText(error)}
                    className="text-xs text-destructive/70 hover:text-destructive mt-1 underline"
                  >
                    Copy error message
                  </button>
                </div>
              </div>
            </div>
          )}
          
          {/* Page Header */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">Dashboard</h1>
              <p className="text-muted-foreground">
                Welcome back{userProfile?.full_name ? `, ${userProfile?.full_name}` : ''}! Here's an overview of your academic progress.
              </p>
            </div>
            
            <div className="flex items-center space-x-4 mt-4 lg:mt-0">
              <QuickActions context="dashboard" onAction={handleQuickAction} />
              <Button
                variant="default"
                onClick={() => navigate('/settings')}
                className="flex items-center space-x-2"
              >
                <Icon name="Settings" size={16} />
                <span className="hidden sm:inline">Settings</span>
              </Button>
            </div>
          </div>

          {/* Filter Controls */}
          <FilterControls
            filters={filters}
            onFilterChange={handleFilterChange}
            onClearFilters={handleClearFilters}
          />

          <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
            {/* Main Content */}
            <div className="xl:col-span-3 space-y-8">
              {/* Urgent Assignments */}
              <UrgentAssignments
                assignments={urgentAssignments}
                onViewDetails={handleViewAssignmentDetails}
              />

              {/* Courses Grid */}
              <div>
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-semibold text-foreground">Your Courses</h2>
                  <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                    <Icon name="BookOpen" size={16} />
                    <span>{filteredCourses?.length} of {courses?.length} courses</span>
                  </div>
                </div>

                {filteredCourses?.length === 0 ? (
                  <div className="bg-card border border-border rounded-lg p-8 text-center">
                    <Icon name="BookOpen" size={48} className="text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-foreground mb-2">
                      {courses?.length === 0 ? 'No courses enrolled' : 'No courses match your filters'}
                    </h3>
                    <p className="text-muted-foreground mb-4">
                      {courses?.length === 0 
                        ? 'Start by enrolling in courses to see your academic progress.' :'Try adjusting your filters to see more courses.'
                      }
                    </p>
                    <Button 
                      variant="outline" 
                      onClick={courses?.length === 0 ? () => navigate('/courses') : handleClearFilters}
                    >
                      {courses?.length === 0 ? 'Browse Courses' : 'Clear Filters'}
                    </Button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {filteredCourses?.map((course) => (
                      <CourseCard
                        key={course?.id}
                        course={course}
                        onViewAssignments={handleViewAssignments}
                      />
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Statistics Summary */}
              <StatsSummary stats={stats} />

              {/* Sync Status */}
              <SyncStatus
                lastSync={lastSync}
                onSync={handleSync}
                isAutoSyncEnabled={isAutoSyncEnabled}
                onToggleAutoSync={handleToggleAutoSync}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;