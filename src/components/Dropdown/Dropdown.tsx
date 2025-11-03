import { DROPDOWN_OPTIONS } from "../../constants/constants";
import type { RequestLevel } from "../../types/types";
import styles from "./Dropdown.module.css";

interface DropdownProps {
  label: string;
  handleChange: (value: RequestLevel) => void;
}

export default function Dropdown({ label, handleChange }: DropdownProps) {
  return (
    <div>
      <label className={styles.label} htmlFor={`${label}-dropdown`}>
        {label}
      </label>
      <select
        id={`${label}-dropdown`}
        className={styles.select}
        onChange={(e) => handleChange(e.target.value as RequestLevel)}
      >
        {DROPDOWN_OPTIONS.map((op) => (
          <option key={op.value} value={op.value}>
            {op.label}
          </option>
        ))}
      </select>
    </div>
  );
}
