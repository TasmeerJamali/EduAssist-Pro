import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import Header from '../../components/ui/Header';
import Breadcrumb from '../../components/ui/Breadcrumb';
import QuickActions from '../../components/ui/QuickActions';
import CourseHeader from './components/CourseHeader';
import AssignmentFilters from './components/AssignmentFilters';
import AssignmentTable from './components/AssignmentTable';

const CourseAssignments = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const courseId = searchParams?.get('courseId') || 'CS301';

  // Mock course data
  const courseData = {
    id: 'CS301',
    name: 'Data Structures and Algorithms',
    code: 'CS-301',
    instructor: 'Dr. Sarah Ahmed',
    totalAssignments: 12,
    completed: 8,
    pending: 3,
    overdue: 1,
    progressPercentage: 67,
    lastSync: '2 minutes ago'
  };

  // Mock assignments data
  const mockAssignments = [
    {
      id: 'A001',
      title: 'Binary Search Tree Implementation',
      description: `Implement a complete Binary Search Tree with insertion, deletion, and traversal methods.\nInclude time complexity analysis and test cases for all operations.`,
      type: 'coding',
      dueDate: '2025-01-25T23:59:00',
      status: 'pending',
      difficulty: 'hard',
      priority: 'high',
      files: ['BST_Requirements.pdf', 'test_cases.txt']
    },
    {
      id: 'A002',
      title: 'Algorithm Complexity Analysis Report',
      description: `Write a comprehensive report analyzing the time and space complexity of sorting algorithms.\nCompare bubble sort, merge sort, and quick sort with practical examples.`,
      type: 'report',
      dueDate: '2025-01-28T23:59:00',
      status: 'in-progress',
      difficulty: 'medium',
      priority: 'medium',
      files: ['complexity_template.docx', 'reference_materials.pdf']
    },
    {
      id: 'A003',
      title: 'Graph Traversal Algorithms Essay',
      description: `Discuss the applications and differences between DFS and BFS algorithms.\nProvide real-world examples and implementation considerations.`,
      type: 'essay',
      dueDate: '2025-02-02T23:59:00',
      status: 'downloaded',
      difficulty: 'medium',
      priority: 'low',
      files: ['essay_guidelines.pdf']
    },
    {
      id: 'A004',
      title: 'Hash Table Performance Calculations',
      description: `Calculate load factors, collision rates, and performance metrics for different hash table implementations.\nShow mathematical derivations and provide numerical examples.`,
      type: 'calculation',
      dueDate: '2025-01-22T23:59:00',
      status: 'overdue',
      difficulty: 'hard',
      priority: 'high',
      files: ['calculation_sheet.xlsx', 'formulas.pdf']
    },
    {
      id: 'A005',
      title: 'Dynamic Programming Presentation',
      description: `Create a presentation explaining dynamic programming concepts with examples.\nInclude Fibonacci sequence, knapsack problem, and longest common subsequence.`,
      type: 'presentation',
      dueDate: '2025-02-05T23:59:00',
      status: 'completed',
      difficulty: 'medium',
      priority: 'medium',
      files: ['presentation_template.pptx', 'example_slides.pdf']
    },
    {
      id: 'A006',
      title: 'Linked List Operations Implementation',
      description: `Implement singly and doubly linked lists with all basic operations.\nInclude insertion, deletion, search, and reversal methods with proper error handling.`,
      type: 'coding',
      dueDate: '2025-02-08T23:59:00',
      status: 'submitted',
      difficulty: 'easy',
      priority: 'low',
      files: ['linkedlist_specs.pdf', 'starter_code.cpp']
    }
  ];

  const [assignments, setAssignments] = useState(mockAssignments);
  const [filters, setFilters] = useState({
    search: '',
    status: 'all',
    type: 'all',
    sortBy: 'due-date'
  });
  const [isLoading, setIsLoading] = useState(false);

  // Filter and sort assignments
  const filteredAssignments = assignments?.filter(assignment => {
    const matchesSearch = !filters?.search || 
      assignment?.title?.toLowerCase()?.includes(filters?.search?.toLowerCase()) ||
      assignment?.description?.toLowerCase()?.includes(filters?.search?.toLowerCase());
    
    const matchesStatus = filters?.status === 'all' || assignment?.status === filters?.status;
    const matchesType = filters?.type === 'all' || assignment?.type === filters?.type;
    
    return matchesSearch && matchesStatus && matchesType;
  })?.sort((a, b) => {
    switch (filters?.sortBy) {
      case 'due-date':
        return new Date(a.dueDate) - new Date(b.dueDate);
      case 'priority':
        const priorityOrder = { 'high': 3, 'medium': 2, 'low': 1 };
        return priorityOrder?.[b?.priority] - priorityOrder?.[a?.priority];
      case 'status':
        return a?.status?.localeCompare(b?.status);
      case 'type':
        return a?.type?.localeCompare(b?.type);
      case 'difficulty':
        const difficultyOrder = { 'hard': 3, 'medium': 2, 'easy': 1 };
        return difficultyOrder?.[b?.difficulty] - difficultyOrder?.[a?.difficulty];
      default:
        return 0;
    }
  });

  const handleFiltersChange = (newFilters) => {
    setFilters(newFilters);
  };

  const handleClearFilters = () => {
    setFilters({
      search: '',
      status: 'all',
      type: 'all',
      sortBy: 'due-date'
    });
  };

  const handleSyncCourse = async () => {
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      // Update last sync time
      console.log('Course synced successfully');
    } catch (error) {
      console.error('Sync failed:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDownloadFiles = async (assignmentId) => {
    console.log('Downloading files for assignment:', assignmentId);
    // Simulate file download
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Update assignment status
    setAssignments(prev => prev?.map(assignment => 
      assignment?.id === assignmentId 
        ? { ...assignment, status: assignment?.status === 'pending' ? 'downloaded' : assignment?.status }
        : assignment
    ));
  };

  const handleGenerateSolution = async (assignmentId) => {
    console.log('Generating solution for assignment:', assignmentId);
    // Simulate AI solution generation
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    // Update assignment status
    setAssignments(prev => prev?.map(assignment => 
      assignment?.id === assignmentId 
        ? { ...assignment, status: 'in-progress' }
        : assignment
    ));
  };

  const handleViewDetails = (assignmentId) => {
    navigate(`/assignment-details?assignmentId=${assignmentId}&courseId=${courseId}`);
  };

  const handleQuickAction = async (actionId) => {
    switch (actionId) {
      case 'sync-course':
        await handleSyncCourse();
        break;
      case 'bulk-download':
        console.log('Bulk downloading all assignment files...');
        await new Promise(resolve => setTimeout(resolve, 2000));
        break;
      case 'mark-reviewed': console.log('Marking all assignments as reviewed...');
        setAssignments(prev => prev?.map(assignment => ({
          ...assignment,
          status: assignment?.status === 'downloaded' ? 'in-progress' : assignment?.status
        })));
        break;
      default:
        console.log('Unknown action:', actionId);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 py-6">
          <Breadcrumb />
          
          {/* Page Header */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl font-semibold text-foreground">Course Assignments</h1>
              <p className="text-muted-foreground mt-1">
                Manage and track assignments for {courseData?.name}
              </p>
            </div>
            <QuickActions context="courses" onAction={handleQuickAction} />
          </div>

          {/* Course Header */}
          <CourseHeader 
            courseData={courseData}
            onSyncCourse={handleSyncCourse}
          />

          {/* Assignment Filters */}
          <AssignmentFilters
            filters={filters}
            onFiltersChange={handleFiltersChange}
            onClearFilters={handleClearFilters}
          />

          {/* Results Summary */}
          <div className="flex items-center justify-between mb-4">
            <div className="text-sm text-muted-foreground">
              Showing {filteredAssignments?.length} of {assignments?.length} assignments
            </div>
            <div className="text-sm text-muted-foreground">
              Last updated: {courseData?.lastSync}
            </div>
          </div>

          {/* Assignment Table */}
          <AssignmentTable
            assignments={filteredAssignments}
            onDownloadFiles={handleDownloadFiles}
            onGenerateSolution={handleGenerateSolution}
            onViewDetails={handleViewDetails}
          />
        </div>
      </main>
    </div>
  );
};

export default CourseAssignments;