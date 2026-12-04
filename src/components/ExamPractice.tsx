import { useState } from 'react';
import type { Practice } from '../data/examPractice';
import styles from './ChoiceTrainer.module.css';

function normalize(value: string) {
  return value.trim().toLocaleLowerCase('ru').replace(/ё/g, 'е').replace(/[.!?]+$/, '').replace(/\s+/g, ' ');
}

export default function ExamPractice({ set }: { set: Practice }) {
  const [index, setIndex] = useState(0);
  const [draft, setDraft] = useState('');
  const [checked, setChecked] = useState(false);
  const [score, setScore] = useState(0);
  const item = set.exercises[index];
  function go(position: number) {
    setIndex(position);
    setDraft('');
    setChecked(false);
  }
  if (!item) return <div className={styles.card}>
    <p>{set.written ? 'Практика завершена.' : `Верных ответов: ${score} из ${set.exercises.length}.`}</p>
    <button type="button" className={styles.next} onClick={() => { setScore(0); go(0); }}>Пройти ещё раз</button>
  </div>;
  const correct = [item.answer, ...(item.alternatives ?? [])].some((value) => normalize(value) === normalize(draft));
  return <form className={styles.card} onSubmit={(event) => {
    event.preventDefault();
    if (!draft.trim() || checked) return;
    if (correct && !set.written) setScore(score + 1);
    setChecked(true);
  }}>
    <p className={styles.meta}>Задание {index + 1} из {set.exercises.length}</p>
    <label htmlFor="practice-answer" className={styles.prompt}>{item.prompt}</label>
    <textarea id="practice-answer" key={index} rows={set.written ? 7 : 2} value={draft} readOnly={checked} onChange={(event) => setDraft(event.target.value)} />
    {!checked && <button className={styles.next} disabled={!draft.trim()}>{set.written ? 'Сверить с образцом' : 'Проверить'}</button>}
    <div aria-live="polite">{checked && <>
      <p><strong>{set.written ? 'Возможный ответ' : correct ? 'Верно' : 'Правильный ответ'}</strong> — {item.answer}</p>
      <p>{item.explanation}</p>
      <button type="button" className={styles.next} onClick={() => go(index + 1)}>{index + 1 === set.exercises.length ? 'Завершить' : 'Дальше'}</button>
    </>}</div>
  </form>;
}
