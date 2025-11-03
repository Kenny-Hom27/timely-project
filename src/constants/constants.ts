export const TABLE_TITLE = "Timely Students";
export const NO_STUDENTS = "No students found.";

export const TABLE_HEADERS = [
  "Student Name",
  "Requested periods",
  "Courses",
  "Status",
  "Flags",
];

export const DROPDOWN_OPTIONS = [
  {
    label: "Default",
    value: "",
  },
  { label: "Under Requested", value: "underRequested" },
  { label: "Over Requested", value: "overRequested" },
  { label: "Correctly Requested", value: "correctlyRequested" },
];

export const EMPTY_SUMMARY = {
  computed: [],
  underRequested: [],
  overRequested: [],
  correctlyRequested: [],
  percentUnder: 0,
  percentOver: 0,
  totalPeriods: 0,
};
