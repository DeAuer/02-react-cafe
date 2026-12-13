import { useState } from "react";
import styles from "./App.module.css";
import { CafeInfo } from "@/components/CafeInfo/CafeInfo";
import type { VoteType } from "@/types/votes";

export function App() {
  const [vote, setVote] = useState<VoteType>({
    good: 0,
    neutral: 0,
    bad: 0,
  });

  return (
    <div className={styles.app}>
      <CafeInfo />
    </div>
  );
}
