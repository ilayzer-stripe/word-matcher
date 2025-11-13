import type { Match, Person } from '../types';
import styles from './MatchResults.module.css';

interface MatchResultsProps {
  matches: Match[];
  unpaired: Person | null;
  onReset: () => void;
}

export function MatchResults({ matches, unpaired, onReset }: MatchResultsProps) {
  return (
    <div className={styles.results}>
      <h2 className={styles.title}>Matched Pairs</h2>
      <div className={styles.matchList}>
        {matches.map((match, index) => (
          <div key={index} className={styles.matchCard}>
            <div className={styles.matchPair}>
              <div className={styles.person}>
                <span className={styles.personName}>{match.person1.name}</span>
                <span className={styles.personWord}>({match.person1.word})</span>
              </div>
              <span className={styles.connector}>&</span>
              <div className={styles.person}>
                <span className={styles.personName}>{match.person2.name}</span>
                <span className={styles.personWord}>({match.person2.word})</span>
              </div>
            </div>
            <div className={styles.similarity}>
              {Math.round(match.similarity * 100)}% similar
            </div>
          </div>
        ))}
      </div>
      {unpaired && (
        <div className={styles.unpaired}>
          <strong>Unpaired:</strong> {unpaired.name} ({unpaired.word})
        </div>
      )}
      <button onClick={onReset} className={styles.resetBtn}>
        Reset and Create New Matches
      </button>
    </div>
  );
}
