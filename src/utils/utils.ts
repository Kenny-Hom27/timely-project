import type {
  Course,
  CourseRequest,
  ComputedStudent,
  CourseData,
} from "../types/types";

export function getRequestedPeriodsForStudent(
  studentId: string,
  courseRequests: CourseRequest[],
  courses: Course[]
): { requestedPeriods: number; courses: string[] } {
  const courseMap = new Map();
  courses.forEach((c) => courseMap.set(c.course_id, c));

  const uniqueCourses = courseRequests
    .filter((cr) => cr.student_id === studentId)
    .sort((a, b) => a.priority - b.priority);

  const uniqueCourseIds = uniqueCourses.map((cr) => cr.course_id);
  const uniqueCourseNames = uniqueCourses.map((cr) => {
    const course = courseMap.get(cr.course_id);
    return course?.course_name;
  });

  let requestedPeriods = 0;
  for (const id of uniqueCourseIds) {
    const course = courseMap.get(id);
    if (course) requestedPeriods += course.period_length;
  }

  return { requestedPeriods, courses: uniqueCourseNames };
}

export function computeUnderRequestedStudents(
  data: CourseData
): ComputedStudent[] {
  const totalPeriods = data.periods.length;

  return data.students.map((student) => {
    const { requestedPeriods, courses } = getRequestedPeriodsForStudent(
      student.student_id,
      data.courseRequests,
      data.courses
    );

    return {
      ...student,
      requestedPeriods,
      courses,
      isUnderRequested: requestedPeriods < totalPeriods,
      isOverRequested: requestedPeriods > totalPeriods,
    };
  });
}

export function summarizeUnderRequested(data: CourseData) {
  const totalPeriods = data.periods.length;
  const computed = computeUnderRequestedStudents(data);
  const underRequested = computed.filter((s) => s.isUnderRequested);
  const overRequested = computed.filter((s) => s.isOverRequested);
  const correctlyRequested = computed.filter(
    (s) => s.requestedPeriods === totalPeriods
  );
  const percentUnder = Math.floor(
    (underRequested.length / data.students.length) * 100
  );
  const percentOver = Math.floor(
    (overRequested.length / data.students.length) * 100
  );

  return {
    computed,
    underRequested,
    overRequested,
    correctlyRequested,
    percentUnder,
    percentOver,
    totalPeriods,
  };
}

export function getStatusLabel(s: ComputedStudent) {
  if (s.isOverRequested) return "Over requested";
  if (s.isUnderRequested) return "Under requested";
  return "Filled";
}

export function getPercentLabel({
  requestLevel,
  percentUnder,
  percentOver,
}: {
  requestLevel: string;
  percentUnder: number;
  percentOver: number;
}): string {
  if (requestLevel === "underRequested") {
    return `${percentUnder}% of students are under requested`;
  }
  if (requestLevel === "overRequested") {
    return `${percentOver}% of students are over requested`;
  }
  const percentCorrect = 100 - (percentUnder + percentOver);
  return `${percentCorrect}% of students are correctly requested`;
}
