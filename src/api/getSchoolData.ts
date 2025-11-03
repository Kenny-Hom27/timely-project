import data from "../data/studentData.json";
import type { CourseData } from "../types/types";

export async function getSchoolData(): Promise<CourseData> {
  return new Promise((resolve) =>
    setTimeout(() => resolve(data as CourseData), 100)
  );
}
