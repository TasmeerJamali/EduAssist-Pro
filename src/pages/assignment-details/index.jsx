import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Header from '../../components/ui/Header';
import Breadcrumb from '../../components/ui/Breadcrumb';
import QuickActions from '../../components/ui/QuickActions';
import AssignmentHeader from './components/AssignmentHeader';
import AssignmentRequirements from './components/AssignmentRequirements';
import FileManager from './components/FileManager';
import AISolutionPanel from './components/AISolutionPanel';
import SubmissionStatus from './components/SubmissionStatus';

const AssignmentDetails = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isLoading, setIsLoading] = useState(true);
  const [isCompleting, setIsCompleting] = useState(false);

  // Mock assignment data
  const [assignment] = useState({
    id: 'CS501-A3',
    title: 'Advanced Database Management System Design and Implementation',
    course: 'Database Systems',
    courseCode: 'CS501',
    instructor: 'Dr. Sarah Ahmed',
    dueDate: '2025-01-25T23:59:00',
    dueTime: '11:59 PM',
    status: 'in-progress',
    difficulty: 'Hard',
    progress: 85,
    maxMarks: 100,
    submissionFormat: 'PDF + SQL Files',
    maxFileSize: '10 MB',
    pageLimit: '15-20 pages',
    submissionType: 'Individual',
    submissionStatus: 'pending',
    lastSaved: '2 hours ago',
    solutionFileSize: '2.4 MB',
    description: `Design and implement a comprehensive database management system for a university library. The system should handle book inventory, student records, borrowing transactions, and generate analytical reports.\n\nYour solution must demonstrate advanced SQL concepts including stored procedures, triggers, views, and complex queries. Additionally, provide a detailed ER diagram and normalization analysis up to 3NF.`,
    requirements: [
      'Create a complete ER diagram with at least 8 entities and their relationships',
      'Implement database schema with proper normalization (up to 3NF)',
      'Write stored procedures for common operations (borrow, return, search)',
      'Create triggers for automatic fine calculation and inventory updates',
      'Design complex queries for analytical reporting',
      'Provide sample data insertion scripts with at least 100 records per major entity',
      'Include database security measures and user role management',
      'Document all design decisions and assumptions made'
    ],
    additionalNotes: 'Late submissions will incur a 10% penalty per day. Ensure all SQL scripts are tested and executable. Include screenshots of query results in your report.',
    gradingCriteria: [
      { criterion: 'ER Diagram Design', weight: 20 },
      { criterion: 'Database Implementation', weight: 25 },
      { criterion: 'Stored Procedures & Triggers', weight: 20 },
      { criterion: 'Complex Queries', weight: 15 },
      { criterion: 'Documentation & Report', weight: 15 },
      { criterion: 'Code Quality & Testing', weight: 5 }
    ],
    timeline: [
      { title: 'Assignment Downloaded', completed: true, completedAt: '2025-01-15T10:30:00' },
      { title: 'Requirements Analyzed', completed: true, completedAt: '2025-01-15T10:35:00' },
      { title: 'AI Solution Generated', completed: true, completedAt: '2025-01-15T11:15:00' },
      { title: 'Quality Validation', completed: true, completedAt: '2025-01-15T11:20:00' },
      { title: 'Ready for Submission', completed: false, completedAt: null }
    ],
    submissionHistory: [
      {
        fileName: 'CS501_Assignment3_Draft_v1.pdf',
        submittedAt: '2025-01-18T14:30:00',
        status: 'draft'
      }
    ]
  });

  // Mock files data
  const [files] = useState([
    {
      id: 'f1',
      name: 'Assignment_3_Requirements.pdf',
      type: 'pdf',
      size: 1024000,
      downloadedAt: '2 hours ago',
      lastModified: '2025-01-15',
      description: 'Original assignment requirements and guidelines'
    },
    {
      id: 'f2',
      name: 'Database_Schema_Template.sql',
      type: 'sql',
      size: 512000,
      downloadedAt: '2 hours ago',
      lastModified: '2025-01-15',
      description: 'Template SQL file for database schema'
    },
    {
      id: 'f3',
      name: 'Sample_Data_Library.xlsx',
      type: 'xlsx',
      size: 2048000,
      downloadedAt: '2 hours ago',
      lastModified: '2025-01-15',
      description: 'Sample data for library management system'
    },
    {
      id: 'f4',
      name: 'ER_Diagram_Guidelines.docx',
      type: 'docx',
      size: 768000,
      downloadedAt: '2 hours ago',
      lastModified: '2025-01-15',
      description: 'Guidelines for creating ER diagrams'
    }
  ]);

  // Mock AI solution data
  const [solution] = useState({
    type: 'Database Design Report',
    generatedAt: '15/01/2025, 11:15 AM',
    lastUpdated: '18/01/2025, 2:30 PM',
    qualityScore: 92,
    wordCount: 4250,
    content: `# University Library Database Management System

## Executive Summary

This report presents a comprehensive database management system design for a university library, incorporating advanced SQL concepts, normalization principles, and modern database security practices.

## 1. Entity-Relationship Design

### 1.1 Core Entities Identified
- **Students**: Student records with personal and academic information
- **Books**: Complete book inventory with bibliographic details
- **Authors**: Author information with biographical data
- **Categories**: Book classification system
- **Borrowing_Transactions**: Complete borrowing history and status
- **Staff**: Library staff and administrative personnel
- **Fines**: Fine calculation and payment tracking
- **Reservations**: Book reservation system

### 1.2 Relationship Analysis
The system implements the following key relationships:
- Students to Borrowing_Transactions (1:M)
- Books to Borrowing_Transactions (1:M)
- Books to Authors (M:N through Book_Authors junction table)
- Books to Categories (M:1)
- Students to Fines (1:M)

## 2. Database Schema Implementation

### 2.1 Normalization Process
The database has been normalized to Third Normal Form (3NF):

**First Normal Form (1NF)**: All attributes contain atomic values
**Second Normal Form (2NF)**: Eliminated partial dependencies
**Third Normal Form (3NF)**: Removed transitive dependencies

### 2.2 Table Structures
Each table includes appropriate primary keys, foreign keys, and constraints to maintain data integrity.

## 3. Advanced SQL Implementation

### 3.1 Stored Procedures
- sp_BorrowBook: Handles book borrowing with availability checks
- sp_ReturnBook: Processes book returns and fine calculations
- sp_SearchBooks: Advanced book search with multiple criteria
- sp_GenerateReports: Automated report generation

### 3.2 Triggers
- trg_UpdateInventory: Automatically updates book availability
- trg_CalculateFines: Computes overdue fines
- trg_AuditLog: Maintains transaction audit trail

## 4. Security and Performance

### 4.1 User Role Management
- Student Role: Limited read access to catalog
- Librarian Role: Full CRUD operations
- Admin Role: System administration privileges

### 4.2 Performance Optimization
- Indexed frequently queried columns
- Optimized query execution plans
- Implemented connection pooling

## 5. Testing and Validation

All stored procedures and triggers have been thoroughly tested with sample data. Query performance has been optimized for typical library operations.

## Conclusion

This database system provides a robust, scalable solution for university library management with comprehensive features for inventory control, user management, and analytical reporting.`,
    codeBlocks: [
      {
        language: 'SQL',
        code: `-- Create Students Table
CREATE TABLE Students (
    student_id INT PRIMARY KEY AUTO_INCREMENT,
    student_number VARCHAR(20) UNIQUE NOT NULL,
    first_name VARCHAR(50) NOT NULL,
    last_name VARCHAR(50) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    phone VARCHAR(15),
    address TEXT,
    enrollment_date DATE NOT NULL,
    status ENUM('active', 'inactive', 'graduated') DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create Books Table
CREATE TABLE Books (
    book_id INT PRIMARY KEY AUTO_INCREMENT,
    isbn VARCHAR(13) UNIQUE NOT NULL,
    title VARCHAR(255) NOT NULL,
    publication_year YEAR,
    publisher VARCHAR(100),
    edition VARCHAR(50),
    pages INT,
    category_id INT,
    total_copies INT DEFAULT 1,
    available_copies INT DEFAULT 1,
    location VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (category_id) REFERENCES Categories(category_id)
);

-- Stored Procedure for Book Borrowing
DELIMITER //
CREATE PROCEDURE sp_BorrowBook(
    IN p_student_id INT,
    IN p_book_id INT,
    IN p_due_date DATE
)
BEGIN
    DECLARE v_available_copies INT;
    DECLARE v_student_status VARCHAR(20);
    
    -- Check student status
    SELECT status INTO v_student_status 
    FROM Students 
    WHERE student_id = p_student_id;
    
    IF v_student_status != 'active' THEN SIGNAL SQLSTATE'45000' SET MESSAGE_TEXT = 'Student account is not active';
    END IF;
    
    -- Check book availability
    SELECT available_copies INTO v_available_copies 
    FROM Books 
    WHERE book_id = p_book_id;
    
    IF v_available_copies <= 0 THEN
        SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'Book is not available';
    END IF;
    
    -- Create borrowing transaction
    INSERT INTO Borrowing_Transactions (student_id, book_id, borrow_date, due_date, status)
    VALUES (p_student_id, p_book_id, CURDATE(), p_due_date, 'borrowed');
    
    -- Update available copies
    UPDATE Books 
    SET available_copies = available_copies - 1 
    WHERE book_id = p_book_id;
    
END //
DELIMITER ;`
      }
    ],
    references: [
      'Elmasri, R., & Navathe, S. B. (2015). Fundamentals of Database Systems (7th ed.). Pearson.',
      'Date, C. J. (2019). Database Design and Relational Theory: Normal Forms and All That Jazz (2nd ed.). Apress.',
      'Garcia-Molina, H., Ullman, J. D., & Widom, J. (2013). Database Systems: The Complete Book (2nd ed.). Pearson.'
    ],
    analysis: {
      requirementsCoverage: 95,
      academicQuality: 92,
      processingTime: 45,
      confidence: 94,
      insights: [
        'All 8 required entities have been properly identified and implemented',
        'Database normalization follows 3NF principles with proper dependency analysis',
        'Stored procedures include comprehensive error handling and validation',
        'Security implementation covers role-based access control',
        'Performance optimization through strategic indexing has been applied'
      ]
    },
    validation: {
      checks: [
        { name: 'ER Diagram Completeness', passed: true },
        { name: 'Normalization Compliance', passed: true },
        { name: 'SQL Syntax Validation', passed: true },
        { name: 'Security Implementation', passed: true },
        { name: 'Documentation Quality', passed: true },
        { name: 'Code Comments', passed: false }
      ],
      suggestions: [
        'Add more detailed comments to complex SQL queries',
        'Include performance benchmarking results',
        'Consider adding data backup and recovery procedures'
      ]
    }
  });

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const handleBack = () => {
    navigate('/course-assignments');
  };

  const handleMarkComplete = async () => {
    setIsCompleting(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      // Update assignment status
      assignment.status = 'completed';
      assignment.progress = 100;
    } catch (error) {
      console.error('Failed to mark complete:', error);
    } finally {
      setIsCompleting(false);
    }
  };

  const handleQuickAction = async (actionId) => {
    console.log('Quick action:', actionId);
    // Simulate action
    await new Promise(resolve => setTimeout(resolve, 1500));
  };

  const handleFileDownload = async (files) => {
    console.log('Downloading files:', files);
    // Simulate download
    await new Promise(resolve => setTimeout(resolve, 1000));
  };

  const handleFilePreview = (file) => {
    console.log('Previewing file:', file);
    // Implement file preview logic
  };

  const handleSolutionRegenerate = async () => {
    console.log('Regenerating solution...');
    // Simulate regeneration
    await new Promise(resolve => setTimeout(resolve, 3000));
  };

  const handleSolutionDownload = () => {
    console.log('Downloading solution...');
    // Implement solution download
  };

  const handleSolutionExport = async (format) => {
    console.log('Exporting solution as:', format);
    // Simulate export
    await new Promise(resolve => setTimeout(resolve, 2000));
  };

  const handleSubmit = async () => {
    console.log('Submitting assignment...');
    // Simulate submission
    await new Promise(resolve => setTimeout(resolve, 2000));
    assignment.submissionStatus = 'submitted';
    assignment.submittedAt = new Date()?.toISOString();
  };

  const handleViewPortal = () => {
    console.log('Opening portal...');
    // Open portal in new tab
    window.open('https://cms.bahria.edu.pk', '_blank');
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="pt-16">
          <div className="max-w-7xl mx-auto px-4 lg:px-6 py-8">
            <div className="flex items-center justify-center h-64">
              <div className="text-center">
                <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                <p className="text-muted-foreground">Loading assignment details...</p>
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
          {/* Breadcrumb & Actions */}
          <div className="flex items-center justify-between mb-6">
            <Breadcrumb />
            <QuickActions context="assignment" onAction={handleQuickAction} />
          </div>

          {/* Assignment Header */}
          <AssignmentHeader
            assignment={assignment}
            onBack={handleBack}
            onMarkComplete={handleMarkComplete}
            isCompleting={isCompleting}
          />

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            {/* Left Column - Assignment Info */}
            <div className="xl:col-span-2 space-y-6">
              {/* Requirements */}
              <AssignmentRequirements assignment={assignment} />
              
              {/* File Manager */}
              <FileManager
                files={files}
                onDownload={handleFileDownload}
                onPreview={handleFilePreview}
              />
            </div>

            {/* Right Column - Solution & Status */}
            <div className="space-y-6">
              {/* AI Solution Panel */}
              <AISolutionPanel
                solution={solution}
                onRegenerate={handleSolutionRegenerate}
                onDownload={handleSolutionDownload}
                onExport={handleSolutionExport}
              />
              
              {/* Submission Status */}
              <SubmissionStatus
                assignment={assignment}
                onSubmit={handleSubmit}
                onViewPortal={handleViewPortal}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AssignmentDetails;