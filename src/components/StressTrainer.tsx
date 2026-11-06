import { useState } from 'react';
import type { StressWord } from '../data/stress-words';
import styles from './StressTrainer.module.css';

interface Props {
  words: StressWord[];
}

type OptionState = 'neutral' | 'right' | 'wrong' | 'muted';

export default function StressTrainer({ words }: Props) {
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);

  const word = words[index % words.length];
  const answered = picked !== null;
  const isCorrect = answered && picked === word.correct;

  const pick = (k: number) => {
    if (answered) return;
    setPicked(k);
    if (k === word.correct) setScore((s) => s + 1);
  };

  const next = () => {
    setIndex((i) => i + 1);
    setPicked(null);
  };

  const stateOf = (k: number): OptionState => {
    if (!answered) return 'neutral';
    if (k === word.correct) return 'right';
    if (k === picked) return 'wrong';
    return 'muted';
  };

  return (
    <div className={styles.card}>
      <div className={styles.meta}>
        <span>
          Слово {(index % words.length) + 1} из {words.length}
        </span>
        <span>Верно: {score}</span>
      </div>

      <div className={styles.options}>
        {word.options.map((label, k) => (
          <button
            key={label}
            type="button"
            className={`${styles.option} ${styles[stateOf(k)]}`}
            onClick={() => pick(k)}
            aria-disabled={answered}
          >
            {label}
          </button>
        ))}
      </div>

      <div className={styles.feedback} aria-live="polite">
        {answered && (
          <>
            <p className={styles.verdict}>
              <strong>{isCorrect ? 'Верно!' : 'Не совсем.'}</strong> {word.hint}
            </p>
            <button type="button" className={styles.next} onClick={next}>
              Следующее слово
            </button>
          </>
        )}
      </div>
    </div>
  );
}
