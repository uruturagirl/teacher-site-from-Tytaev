import { useEffect, useState } from 'react';
import type { TrainerItem, TrainerLayout } from '../data/trainers/types';
import styles from './ChoiceTrainer.module.css';

interface Props {
  items: TrainerItem[];
  layout: TrainerLayout;
  /** Сколько заданий в одном подходе; по умолчанию — все */
  roundSize?: number;
}

type OptionState = 'neutral' | 'right' | 'wrong' | 'muted';

const GAP = '..';

function shuffle<T>(list: T[]): T[] {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Полная форма: пропуск заменён верным вариантом */
function filled(item: TrainerItem) {
  return item.q?.includes(GAP) ? item.q.replace(GAP, item.options[item.answer]) : item.options[item.answer];
}

export default function ChoiceTrainer({ items, layout, roundSize }: Props) {
  const size = Math.min(roundSize ?? items.length, items.length);

  // Первый рендер детерминированный (совпадает с серверным HTML), перемешиваем после монтирования
  const [round, setRound] = useState<TrainerItem[]>(() => items.slice(0, size));
  const [pos, setPos] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [mistakes, setMistakes] = useState<TrainerItem[]>([]);

  const start = (pool: TrainerItem[], n: number) => {
    setRound(shuffle(pool).slice(0, n));
    setPos(0);
    setPicked(null);
    setScore(0);
    setMistakes([]);
  };

  useEffect(() => {
    start(items, size);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const finished = pos >= round.length;
  const item = round[pos];
  const answered = picked !== null;

  const pick = (k: number) => {
    if (answered) return;
    setPicked(k);
    if (k === item.answer) setScore((s) => s + 1);
    else setMistakes((m) => [...m, item]);
  };

  const next = () => {
    setPos((p) => p + 1);
    setPicked(null);
  };

  if (finished) {
    return (
      <div className={styles.card}>
        <p className={styles.result}>
          Результат: <strong>{score}</strong> из {round.length}
        </p>
        {mistakes.length === 0 ? (
          <p className={styles.verdict}>Без ошибок — отлично!</p>
        ) : (
          <div className={styles.review}>
            <p className={styles.reviewTitle}>Запомните правильные ответы:</p>
            <ul className={styles.reviewList}>
              {mistakes.map((m, i) => (
                <li key={i}>
                  <strong>{filled(m)}</strong>
                  {m.hint && <span> — {m.hint}</span>}
                </li>
              ))}
            </ul>
          </div>
        )}
        <div className={styles.actions}>
          <button type="button" className={styles.next} onClick={() => start(items, size)}>
            Новый подход
          </button>
          {mistakes.length > 0 && (
            <button type="button" className={styles.secondary} onClick={() => start(mistakes, mistakes.length)}>
              Повторить ошибки ({mistakes.length})
            </button>
          )}
        </div>
      </div>
    );
  }

  const stateOf = (k: number): OptionState => {
    if (!answered) return 'neutral';
    if (k === item.answer) return 'right';
    if (k === picked) return 'wrong';
    return 'muted';
  };

  const renderPrompt = () => {
    if (!item.q) return null;
    const [before, after] = item.q.includes(GAP) ? item.q.split(GAP, 2) : [item.q, undefined];
    return (
      <p className={`${styles.prompt} ${layout === 'letter' ? styles.promptWord : ''}`}>
        {before}
        {after !== undefined && (
          <>
            <span className={answered ? styles.gapFilled : styles.gap}>
              {answered ? item.options[item.answer] : ' ? '}
            </span>
            {after}
          </>
        )}
      </p>
    );
  };

  return (
    <div className={styles.card}>
      <div className={styles.meta}>
        <span>
          Задание {pos + 1} из {round.length}
        </span>
        <span>Верно: {score}</span>
      </div>

      <div className={styles.progress} aria-hidden="true">
        <div className={styles.progressBar} style={{ width: `${(pos / round.length) * 100}%` }} />
      </div>

      {renderPrompt()}

      <div className={`${styles.options} ${styles[layout]}`}>
        {item.options.map((label, k) => (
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
              <strong>{picked === item.answer ? 'Верно!' : 'Не совсем.'}</strong>{' '}
              {layout !== 'word' && picked !== item.answer && <>Правильно: «{filled(item)}». </>}
              {item.hint}
            </p>
            <button type="button" className={styles.next} onClick={next}>
              {pos + 1 < round.length ? 'Дальше' : 'Результат'}
            </button>
          </>
        )}
      </div>
    </div>
  );
}
