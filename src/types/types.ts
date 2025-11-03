export interface Student {
  student_id: string;
  first_name: string;
  last_name: string;
  iep_status?: string;
  ell_status?: string;
}

export interface Course {
  course_id: string;
  period_length: number;
  course_name: string;
  course_code: string;
}

export interface Period {
  period_identifier: string;
  period_title: string;
}

export interface CourseRequest {
  student_id: string;
  course_id: string;
  priority: number;
}

export interface CourseData {
  students: Student[];
  courses: Course[];
  periods: Period[];
  courseRequests: CourseRequest[];
}

export interface ComputedStudent extends Student {
  requestedPeriods: number;
  isUnderRequested: boolean;
  isOverRequested: boolean;
  courses: string[];
}

export type RequestLevel =
  | ""
  | "underRequested"
  | "overRequested"
  | "correctlyRequested";
