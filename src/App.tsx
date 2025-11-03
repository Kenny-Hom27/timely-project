import styles from "./App.module.css";

import { Students } from "./components/Students/Students";
import { TABLE_TITLE } from "./constants/constants";

function App() {
  return (
    <div className={styles.app}>
      <h1>{TABLE_TITLE}</h1>
      <Students />
    </div>
  );
}

export default App;
