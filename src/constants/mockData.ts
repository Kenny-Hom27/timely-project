import type { ComputedStudent, CourseData } from "../types/types";

export const mockData: CourseData = {
  periods: [
    { period_identifier: "P1", period_title: "Period 1" },
    { period_identifier: "P2", period_title: "Period 2" },
    { period_identifier: "P3", period_title: "Period 3" },
  ],
  courses: [
    {
      course_id: "C1",
      course_name: "Course 1",
      course_code: "C-1",
      period_length: 1,
    },
  ],
  students: [
    { student_id: "1", first_name: "FirstName1", last_name: "LastName1" },
    { student_id: "2", first_name: "FirstName2", last_name: "LastName2" },
    { student_id: "3", first_name: "FirstName3", last_name: "LastName3" },
  ],
  courseRequests: [],
};

export const sUnder: ComputedStudent = {
  student_id: "1",
  first_name: "FirstName1",
  last_name: "LastName1",
  requestedPeriods: 2,
  isUnderRequested: true,
  isOverRequested: false,
  courses: ["Course 1", "Course 2"],
};

export const sOver: ComputedStudent = {
  student_id: "2",
  first_name: "FirstName2",
  last_name: "LastName2",
  requestedPeriods: 5,
  isUnderRequested: false,
  isOverRequested: true,
  courses: ["Course 3"],
};

export const sFilled: ComputedStudent = {
  student_id: "3",
  first_name: "FirstName3",
  last_name: "LastName3",
  requestedPeriods: 3,
  isUnderRequested: false,
  isOverRequested: false,
  courses: ["Course 4"],
};

export const mockSummary = {
  computed: [sUnder, sOver, sFilled],
  underRequested: [sUnder],
  overRequested: [sOver],
  correctlyRequested: [sFilled],
  percentUnder: 33,
  percentOver: 33,
  totalPeriods: 3,
};
