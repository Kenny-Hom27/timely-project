import { useEffect, useMemo, useState } from "react";
import {
  getPercentLabel,
  getStatusLabel,
  summarizeUnderRequested,
} from "../../utils/utils";
import styles from "./Students.module.css";
import Dropdown from "../Dropdown/Dropdown";
import type {
  ComputedStudent,
  CourseData,
  RequestLevel,
} from "../../types/types";
import {
  EMPTY_SUMMARY,
  NO_STUDENTS,
  TABLE_HEADERS,
} from "../../constants/constants";
import { getSchoolData } from "../../api/getSchoolData";

export function Students() {
  const [students, setStudents] = useState<CourseData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");
  const [requestLevel, setRequestLevel] = useState<RequestLevel>("");

  useEffect(() => {
    setLoading(true);
    getSchoolData()
      .then((d) => setStudents(d))
      .catch((e) => setError(e))
      .finally(() => setLoading(false));
  }, []);

  const {
    computed,
    underRequested,
    overRequested,
    correctlyRequested,
    percentUnder,
    percentOver,
    totalPeriods,
  } = useMemo(() => {
    if (!students) {
      return EMPTY_SUMMARY;
    }

    return summarizeUnderRequested(students);
  }, [students]);

  const rows = useMemo(() => {
    switch (requestLevel) {
      case "underRequested":
        return underRequested;
      case "overRequested":
        return overRequested;
      case "correctlyRequested":
        return correctlyRequested;
      default:
        return computed;
    }
  }, [
    requestLevel,
    computed,
    underRequested,
    overRequested,
    correctlyRequested,
  ]);

  const percentLabel = getPercentLabel({
    requestLevel,
    percentOver,
    percentUnder,
  });

  const getStatusClass = (s: ComputedStudent) => {
    if (s.isOverRequested) return styles.statusOver;
    if (s.isUnderRequested) return styles.statusUnder;
    return styles.statusFilled;
  };

  if (loading) {
    return <p className={styles.noRows}>Loading...</p>;
  }

  if (error) {
    return <p className={styles.noRows}>{error}</p>;
  }

  return (
    <>
      <header className={styles.header}>
        <Dropdown handleChange={setRequestLevel} label="Show request level:" />
        <div>
          <p>Total periods for this semester: {totalPeriods}</p>
          <p className={styles.percent}>{percentLabel}</p>
        </div>
      </header>

      <table className={styles.table}>
        <thead>
          <tr className={styles.theadRow}>
            {TABLE_HEADERS.map((th) => (
              <th key={th} className={styles.th}>
                {th}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr>
              <td colSpan={TABLE_HEADERS.length} className={styles.noRows}>
                {NO_STUDENTS}
              </td>
            </tr>
          ) : (
            rows.map((s) => (
              <tr key={s.student_id} className={styles.tr}>
                <td className={styles.td}>
                  {s.first_name} {s.last_name}
                </td>
                <td className={styles.td}>{s.requestedPeriods}</td>
                <td className={styles.td}>{s.courses.join(", ")}</td>
                <td className={`${styles.td} ${getStatusClass(s)}`}>
                  {getStatusLabel(s)}
                </td>
                <td className={`${styles.td} ${styles.flags}`}>
                  {s.iep_status ? <span>IEP</span> : ""}
                  {s.ell_status ? <span>ELL</span> : ""}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </>
  );
}
