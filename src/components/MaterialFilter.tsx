import { useMemo, useState } from 'react';
import styles from './MaterialFilter.module.css';

export interface MaterialItem {
  slug: string;
  title: string;
  type: string;
  grade: number;
  subjects: string[];
  summary: string;
}

interface Props {
  items: MaterialItem[];
}

const ALL = 'all';

export default function MaterialFilter({ items }: Props) {
  const [type, setType] = useState(ALL);
  const [grade, setGrade] = useState(ALL);

  // Показываем только те фильтры, для которых есть материалы
  const types = useMemo(() => [...new Set(items.map((i) => i.type))], [items]);
  const grades = useMemo(() => [...new Set(items.map((i) => i.grade))].sort((a, b) => a - b), [items]);

  const visible = items.filter(
    (i) => (type === ALL || i.type === type) && (grade === ALL || String(i.grade) === grade),
  );

  return (
    <div className={styles.wrap}>
      <div className={styles.filters}>
        <fieldset className={styles.group}>
          <legend className={styles.legend}>Тип</legend>
          <Chip active={type === ALL} onClick={() => setType(ALL)}>
            Все
          </Chip>
          {types.map((t) => (
            <Chip key={t} active={type === t} onClick={() => setType(t)}>
              {t}
            </Chip>
          ))}
        </fieldset>
        <fieldset className={styles.group}>
          <legend className={styles.legend}>Класс</legend>
          <Chip active={grade === ALL} onClick={() => setGrade(ALL)}>
            Все
          </Chip>
          {grades.map((g) => (
            <Chip key={g} active={grade === String(g)} onClick={() => setGrade(String(g))}>
              {g} класс
            </Chip>
          ))}
        </fieldset>
      </div>

      <p className={styles.count} aria-live="polite">
        Найдено материалов: {visible.length}
      </p>

      <div className={styles.grid}>
        {visible.map((m) => (
          <a key={m.slug} href={`/method/${m.slug}`} className={styles.card}>
            <span className={styles.meta}>
              {m.type} · {m.grade} класс
            </span>
            <span className={styles.title}>{m.title}</span>
            <span className={styles.subjects}>{m.subjects.join(' + ')}</span>
            <span className={styles.summary}>{m.summary}</span>
            <span className={styles.more}>Открыть →</span>
          </a>
        ))}
      </div>
    </div>
  );
}

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button type="button" className={`${styles.chip} ${active ? styles.active : ''}`} aria-pressed={active} onClick={onClick}>
      {children}
    </button>
  );
}
