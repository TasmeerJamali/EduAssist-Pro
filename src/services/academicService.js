import { supabase } from '../lib/supabase';

export const academicService = {
  // User Profile Operations
  async getUserProfile(userId) {
    try {
      const { data, error } = await supabase?.from('user_profiles')?.select('*')?.eq('id', userId)?.single();
      
      if (error) {
        return { error: error?.message };
      }
      
      return { data, error: null };
    } catch (error) {
      if (error?.message?.includes('Failed to fetch')) {
        return { 
          error: 'Cannot connect to database. Your Supabase project may be paused or inactive. Please check your Supabase dashboard.' 
        };
      }
      return { error: 'Failed to fetch user profile' };
    }
  },

  async updateUserProfile(userId, updates) {
    try {
      const { data, error } = await supabase?.from('user_profiles')?.update({ ...updates, updated_at: new Date()?.toISOString() })?.eq('id', userId)?.select()?.single();
      
      if (error) {
        return { error: error?.message };
      }
      
      return { data, error: null };
    } catch (error) {
      return { error: 'Failed to update user profile' };
    }
  },

  // Course Operations
  async getUserCourses(userId) {
    try {
      const { data, error } = await supabase?.from('course_enrollments')?.select(`
          id,
          enrolled_at,
          courses (
            id,
            name,
            course_code,
            instructor_name,
            credits,
            description,
            status,
            created_at
          )
        `)?.eq('user_id', userId)?.order('enrolled_at', { ascending: false });
      
      if (error) {
        return { error: error?.message };
      }
      
      // Transform data to match expected format
      const courses = data?.map(enrollment => ({
        id: enrollment?.courses?.id,
        name: enrollment?.courses?.name,
        code: enrollment?.courses?.course_code,
        instructor: enrollment?.courses?.instructor_name,
        credits: enrollment?.courses?.credits,
        description: enrollment?.courses?.description,
        status: enrollment?.courses?.status,
        enrolledAt: enrollment?.enrolled_at,
        ...enrollment?.courses
      })) || [];
      
      return { data: courses, error: null };
    } catch (error) {
      return { error: 'Failed to fetch user courses' };
    }
  },

  async getAllCourses() {
    try {
      const { data, error } = await supabase?.from('courses')?.select('*')?.order('created_at', { ascending: false });
      
      if (error) {
        return { error: error?.message };
      }
      
      return { data: data || [], error: null };
    } catch (error) {
      return { error: 'Failed to fetch courses' };
    }
  },

  async enrollInCourse(userId, courseId) {
    try {
      const { data, error } = await supabase?.from('course_enrollments')?.insert({
          user_id: userId,
          course_id: courseId
        })?.select()?.single();
      
      if (error) {
        if (error?.code === '23505') {
          return { error: 'Already enrolled in this course' };
        }
        return { error: error?.message };
      }
      
      return { data, error: null };
    } catch (error) {
      return { error: 'Failed to enroll in course' };
    }
  },

  // Assignment Operations
  async getUserAssignments(userId, filters = {}) {
    try {
      let query = supabase?.from('assignment_submissions')?.select(`
          id,
          status,
          submitted_at,
          grade,
          feedback,
          completion_percentage,
          created_at,
          updated_at,
          assignments (
            id,
            title,
            description,
            assignment_type,
            max_points,
            due_date,
            priority,
            instructions,
            courses (
              id,
              name,
              course_code,
              instructor_name
            )
          )
        `)?.eq('user_id', userId);

      // Apply filters
      if (filters?.status) {
        query = query?.eq('status', filters?.status);
      }
      
      if (filters?.courseId) {
        query = query?.eq('assignments.course_id', filters?.courseId);
      }

      const { data, error } = await query?.order('created_at', { ascending: false });
      
      if (error) {
        return { error: error?.message };
      }
      
      // Transform data to match expected format
      const assignments = data?.map(submission => ({
        id: submission?.assignments?.id,
        title: submission?.assignments?.title,
        description: submission?.assignments?.description,
        type: submission?.assignments?.assignment_type,
        maxPoints: submission?.assignments?.max_points,
        dueDate: submission?.assignments?.due_date,
        priority: submission?.assignments?.priority,
        instructions: submission?.assignments?.instructions,
        courseName: submission?.assignments?.courses?.name,
        courseCode: submission?.assignments?.courses?.course_code,
        instructor: submission?.assignments?.courses?.instructor_name,
        submissionId: submission?.id,
        status: submission?.status,
        submittedAt: submission?.submitted_at,
        grade: submission?.grade,
        feedback: submission?.feedback,
        completionPercentage: submission?.completion_percentage,
        ...submission?.assignments
      })) || [];
      
      return { data: assignments, error: null };
    } catch (error) {
      return { error: 'Failed to fetch user assignments' };
    }
  },

  async getUrgentAssignments(userId) {
    try {
      const { data, error } = await supabase?.from('assignment_submissions')?.select(`
          id,
          status,
          completion_percentage,
          assignments (
            id,
            title,
            due_date,
            priority,
            assignment_type,
            courses (
              name,
              course_code
            )
          )
        `)?.eq('user_id', userId)?.in('status', ['not_started', 'in_progress', 'overdue'])?.order('assignments.due_date', { ascending: true })?.limit(10);
      
      if (error) {
        return { error: error?.message };
      }
      
      // Transform and filter urgent assignments
      const urgentAssignments = data?.filter(submission => {
        const dueDate = new Date(submission.assignments?.due_date);
        const now = new Date();
        const timeDiff = dueDate?.getTime() - now?.getTime();
        const daysDiff = Math.ceil(timeDiff / (1000 * 3600 * 24));
        
        return daysDiff <= 3 || submission?.assignments?.priority === 'urgent';
      })?.map(submission => ({
        id: submission?.assignments?.id,
        title: submission?.assignments?.title,
        courseName: submission?.assignments?.courses?.name,
        courseCode: submission?.assignments?.courses?.course_code,
        type: submission?.assignments?.assignment_type,
        dueDate: submission?.assignments?.due_date,
        priority: submission?.assignments?.priority,
        status: submission?.status,
        completionPercentage: submission?.completion_percentage
      })) || [];
      
      return { data: urgentAssignments, error: null };
    } catch (error) {
      return { error: 'Failed to fetch urgent assignments' };
    }
  },

  async updateAssignmentSubmission(submissionId, updates) {
    try {
      const { data, error } = await supabase?.from('assignment_submissions')?.update({ ...updates, updated_at: new Date()?.toISOString() })?.eq('id', submissionId)?.select()?.single();
      
      if (error) {
        return { error: error?.message };
      }
      
      return { data, error: null };
    } catch (error) {
      return { error: 'Failed to update assignment submission' };
    }
  },

  // Statistics Operations
  async getUserStats(userId) {
    try {
      const { data, error } = await supabase?.rpc('get_user_assignment_stats', { p_user_id: userId });
      
      if (error) {
        return { error: error?.message };
      }
      
      const stats = data?.[0] || {
        total_assignments: 0,
        pending_assignments: 0,
        completed_assignments: 0,
        overdue_assignments: 0,
        completion_rate: 0
      };
      
      return {
        data: {
          totalAssignments: parseInt(stats?.total_assignments) || 0,
          pendingAssignments: parseInt(stats?.pending_assignments) || 0,
          completedAssignments: parseInt(stats?.completed_assignments) || 0,
          overdueAssignments: parseInt(stats?.overdue_assignments) || 0,
          completionRate: parseFloat(stats?.completion_rate) || 0
        },
        error: null
      };
    } catch (error) {
      return { error: 'Failed to fetch user statistics' };
    }
  },

  // Real-time subscriptions
  subscribeToUserAssignments(userId, callback) {
    const channel = supabase?.channel('user_assignments')?.on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'assignment_submissions',
          filter: `user_id=eq.${userId}`
        },
        callback
      )?.subscribe();
    
    return channel;
  },

  subscribeToUserCourses(userId, callback) {
    const channel = supabase?.channel('user_courses')?.on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'course_enrollments',
          filter: `user_id=eq.${userId}`
        },
        callback
      )?.subscribe();
    
    return channel;
  },

  // Utility methods
  unsubscribe(channel) {
    if (channel) {
      supabase?.removeChannel(channel);
    }
  }
};

export default academicService;