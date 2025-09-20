-- EduAssist Pro Academic Management System Migration
-- Schema Analysis: Fresh project, no existing schema
-- Integration Type: Complete new schema with authentication
-- Dependencies: None (fresh start)

-- 1. Types and Enums
CREATE TYPE public.user_role AS ENUM ('student', 'instructor', 'admin');
CREATE TYPE public.assignment_status AS ENUM ('not_started', 'in_progress', 'submitted', 'graded', 'overdue');
CREATE TYPE public.course_status AS ENUM ('active', 'completed', 'overdue', 'due_soon');
CREATE TYPE public.assignment_type AS ENUM ('quiz', 'assignment', 'project', 'exam', 'lab_report', 'essay');
CREATE TYPE public.priority_level AS ENUM ('low', 'medium', 'high', 'urgent');

-- 2. Core Tables
-- User profiles table (intermediary for auth.users)
CREATE TABLE public.user_profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    email TEXT NOT NULL UNIQUE,
    full_name TEXT NOT NULL,
    student_id TEXT UNIQUE,
    program TEXT,
    semester TEXT,
    role public.user_role DEFAULT 'student'::public.user_role,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- Courses table
CREATE TABLE public.courses (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    course_code TEXT NOT NULL UNIQUE,
    instructor_name TEXT NOT NULL,
    credits INTEGER DEFAULT 3,
    description TEXT,
    status public.course_status DEFAULT 'active'::public.course_status,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- Course enrollments (many-to-many)
CREATE TABLE public.course_enrollments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES public.user_profiles(id) ON DELETE CASCADE,
    course_id UUID REFERENCES public.courses(id) ON DELETE CASCADE,
    enrolled_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(user_id, course_id)
);

-- Assignments table
CREATE TABLE public.assignments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    course_id UUID REFERENCES public.courses(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    description TEXT,
    assignment_type public.assignment_type DEFAULT 'assignment'::public.assignment_type,
    max_points INTEGER DEFAULT 100,
    due_date TIMESTAMPTZ,
    priority public.priority_level DEFAULT 'medium'::public.priority_level,
    instructions TEXT,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- Student assignment submissions
CREATE TABLE public.assignment_submissions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    assignment_id UUID REFERENCES public.assignments(id) ON DELETE CASCADE,
    user_id UUID REFERENCES public.user_profiles(id) ON DELETE CASCADE,
    status public.assignment_status DEFAULT 'not_started'::public.assignment_status,
    submitted_at TIMESTAMPTZ,
    grade DECIMAL(5,2),
    feedback TEXT,
    completion_percentage INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(assignment_id, user_id)
);

-- 3. Indexes for Performance
CREATE INDEX idx_user_profiles_email ON public.user_profiles(email);
CREATE INDEX idx_user_profiles_student_id ON public.user_profiles(student_id);
CREATE INDEX idx_course_enrollments_user_id ON public.course_enrollments(user_id);
CREATE INDEX idx_course_enrollments_course_id ON public.course_enrollments(course_id);
CREATE INDEX idx_assignments_course_id ON public.assignments(course_id);
CREATE INDEX idx_assignments_due_date ON public.assignments(due_date);
CREATE INDEX idx_assignment_submissions_user_id ON public.assignment_submissions(user_id);
CREATE INDEX idx_assignment_submissions_assignment_id ON public.assignment_submissions(assignment_id);
CREATE INDEX idx_assignment_submissions_status ON public.assignment_submissions(status);

-- 4. Functions (MUST BE BEFORE RLS POLICIES)
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
SECURITY DEFINER
LANGUAGE plpgsql
AS $$
BEGIN
  INSERT INTO public.user_profiles (id, email, full_name, student_id, program, semester, role)
  VALUES (
    NEW.id, 
    NEW.email, 
    COALESCE(NEW.raw_user_meta_data->>'full_name', split_part(NEW.email, '@', 1)),
    NEW.raw_user_meta_data->>'student_id',
    COALESCE(NEW.raw_user_meta_data->>'program', 'Computer Science'),
    COALESCE(NEW.raw_user_meta_data->>'semester', '7th Semester'),
    COALESCE((NEW.raw_user_meta_data->>'role')::public.user_role, 'student'::public.user_role)
  );
  RETURN NEW;
END;
$$;

-- Function to get user stats
CREATE OR REPLACE FUNCTION public.get_user_assignment_stats(p_user_id UUID)
RETURNS TABLE(
    total_assignments BIGINT,
    pending_assignments BIGINT,
    completed_assignments BIGINT,
    overdue_assignments BIGINT,
    completion_rate NUMERIC
)
LANGUAGE sql
SECURITY DEFINER
AS $$
SELECT 
    COUNT(*)::BIGINT as total_assignments,
    COUNT(CASE WHEN asu.status IN ('not_started', 'in_progress') THEN 1 END)::BIGINT as pending_assignments,
    COUNT(CASE WHEN asu.status IN ('submitted', 'graded') THEN 1 END)::BIGINT as completed_assignments,
    COUNT(CASE WHEN asu.status = 'overdue' THEN 1 END)::BIGINT as overdue_assignments,
    CASE 
        WHEN COUNT(*) > 0 THEN 
            ROUND((COUNT(CASE WHEN asu.status IN ('submitted', 'graded') THEN 1 END) * 100.0) / COUNT(*), 2)
        ELSE 0 
    END as completion_rate
FROM public.assignment_submissions asu
WHERE asu.user_id = p_user_id;
$$;

-- 5. Enable RLS
ALTER TABLE public.user_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.courses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.course_enrollments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.assignments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.assignment_submissions ENABLE ROW LEVEL SECURITY;

-- 6. RLS Policies (Using Correct Patterns)
-- Pattern 1: Core user table (user_profiles) - Simple only, no functions
CREATE POLICY "users_manage_own_user_profiles"
ON public.user_profiles
FOR ALL
TO authenticated
USING (id = auth.uid())
WITH CHECK (id = auth.uid());

-- Pattern 4: Public read for courses (all students can view courses)
CREATE POLICY "public_can_read_courses"
ON public.courses
FOR SELECT
TO public
USING (true);

CREATE POLICY "admins_manage_courses"
ON public.courses
FOR ALL
TO authenticated
USING (EXISTS (
    SELECT 1 FROM public.user_profiles up
    WHERE up.id = auth.uid() AND up.role = 'admin'
))
WITH CHECK (EXISTS (
    SELECT 1 FROM public.user_profiles up
    WHERE up.id = auth.uid() AND up.role = 'admin'
));

-- Pattern 2: Simple user ownership for enrollments
CREATE POLICY "users_manage_own_course_enrollments"
ON public.course_enrollments
FOR ALL
TO authenticated
USING (user_id = auth.uid())
WITH CHECK (user_id = auth.uid());

-- Pattern 4: Public read for assignments (enrolled students can view)
CREATE POLICY "enrolled_students_can_read_assignments"
ON public.assignments
FOR SELECT
TO authenticated
USING (EXISTS (
    SELECT 1 FROM public.course_enrollments ce
    WHERE ce.course_id = assignments.course_id AND ce.user_id = auth.uid()
));

CREATE POLICY "admins_manage_assignments"
ON public.assignments
FOR ALL
TO authenticated
USING (EXISTS (
    SELECT 1 FROM public.user_profiles up
    WHERE up.id = auth.uid() AND up.role = 'admin'
))
WITH CHECK (EXISTS (
    SELECT 1 FROM public.user_profiles up
    WHERE up.id = auth.uid() AND up.role = 'admin'
));

-- Pattern 2: Simple user ownership for submissions
CREATE POLICY "users_manage_own_assignment_submissions"
ON public.assignment_submissions
FOR ALL
TO authenticated
USING (user_id = auth.uid())
WITH CHECK (user_id = auth.uid());

-- 7. Triggers
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- 8. Mock Data
DO $$
DECLARE
    student_uuid UUID := gen_random_uuid();
    instructor_uuid UUID := gen_random_uuid();
    cs101_id UUID := gen_random_uuid();
    math201_id UUID := gen_random_uuid();
    eng102_id UUID := gen_random_uuid();
    assignment1_id UUID := gen_random_uuid();
    assignment2_id UUID := gen_random_uuid();
    assignment3_id UUID := gen_random_uuid();
BEGIN
    -- Create auth users with required fields
    INSERT INTO auth.users (
        id, instance_id, aud, role, email, encrypted_password, email_confirmed_at,
        created_at, updated_at, raw_user_meta_data, raw_app_meta_data,
        is_sso_user, is_anonymous, confirmation_token, confirmation_sent_at,
        recovery_token, recovery_sent_at, email_change_token_new, email_change,
        email_change_sent_at, email_change_token_current, email_change_confirm_status,
        reauthentication_token, reauthentication_sent_at, phone, phone_change,
        phone_change_token, phone_change_sent_at
    ) VALUES
        (student_uuid, '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated',
         'student@bahria.edu.pk', crypt('BahriaEdu2024', gen_salt('bf', 10)), now(), now(), now(),
         '{"full_name": "Ahmed Hassan", "student_id": "BU-2021-CS-001", "program": "Computer Science", "semester": "7th Semester", "role": "student"}'::jsonb, 
         '{"provider": "email", "providers": ["email"]}'::jsonb,
         false, false, '', null, '', null, '', '', null, '', 0, '', null, null, '', '', null),
        (instructor_uuid, '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated',
         'instructor@bahria.edu.pk', crypt('BahriaEdu2024', gen_salt('bf', 10)), now(), now(), now(),
         '{"full_name": "Dr. Sarah Ahmed", "role": "instructor"}'::jsonb, 
         '{"provider": "email", "providers": ["email"]}'::jsonb,
         false, false, '', null, '', null, '', '', null, '', 0, '', null, null, '', '', null);

    -- Create courses
    INSERT INTO public.courses (id, name, course_code, instructor_name, credits, description, status) VALUES
        (cs101_id, 'Introduction to Computer Science', 'CS-101', 'Dr. Sarah Ahmed', 3, 'Fundamental concepts of computer science and programming', 'active'),
        (math201_id, 'Calculus II', 'MATH-201', 'Prof. Muhammad Hassan', 4, 'Advanced calculus concepts and applications', 'active'),
        (eng102_id, 'Technical Writing', 'ENG-102', 'Ms. Fatima Khan', 2, 'Professional and technical communication skills', 'active');

    -- Create course enrollments
    INSERT INTO public.course_enrollments (user_id, course_id) VALUES
        (student_uuid, cs101_id),
        (student_uuid, math201_id),
        (student_uuid, eng102_id);

    -- Create assignments
    INSERT INTO public.assignments (id, course_id, title, description, assignment_type, max_points, due_date, priority) VALUES
        (assignment1_id, cs101_id, 'Data Structures Quiz', 'Quiz on arrays, linked lists, and stacks', 'quiz', 50, now() + interval '2 days', 'high'),
        (assignment2_id, math201_id, 'Integration Problems', 'Solve complex integration problems', 'assignment', 100, now() + interval '1 week', 'medium'),
        (assignment3_id, eng102_id, 'Research Paper on AI Ethics', 'Write a comprehensive paper on AI ethics', 'essay', 100, now() + interval '1 day', 'urgent');

    -- Create assignment submissions
    INSERT INTO public.assignment_submissions (assignment_id, user_id, status, completion_percentage) VALUES
        (assignment1_id, student_uuid, 'in_progress', 75),
        (assignment2_id, student_uuid, 'submitted', 100),
        (assignment3_id, student_uuid, 'not_started', 0);

EXCEPTION
    WHEN foreign_key_violation THEN
        RAISE NOTICE 'Foreign key error: %', SQLERRM;
    WHEN unique_violation THEN
        RAISE NOTICE 'Unique constraint error: %', SQLERRM;
    WHEN OTHERS THEN
        RAISE NOTICE 'Unexpected error: %', SQLERRM;
END $$;

-- Comments
COMMENT ON TABLE public.user_profiles IS 'User profiles for EduAssist students and instructors';
COMMENT ON TABLE public.courses IS 'Academic courses offered by the university';
COMMENT ON TABLE public.course_enrollments IS 'Student enrollments in courses';
COMMENT ON TABLE public.assignments IS 'Course assignments and tasks';
COMMENT ON TABLE public.assignment_submissions IS 'Student submissions and grades';