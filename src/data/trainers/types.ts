export interface TrainerItem {
  /** Задание. «..» — место пропуска (буква в слове или слово в предложении). Может отсутствовать — тогда выбирают из вариантов. */
  q?: string;
  options: string[];
  /** Индекс верного варианта */
  answer: number;
  /** Пояснение после ответа */
  hint?: string;
}

/**
 * Раскладка вариантов:
 * - word — два-три крупных слова (ударения);
 * - letter — ряд кнопок с буквами (орфография);
 * - text — варианты списком во всю ширину (паронимы, термины).
 */
export type TrainerLayout = 'word' | 'letter' | 'text';

export interface TrainerSet {
  id: string;
  exam: 'ЕГЭ · русский язык' | 'ЕГЭ · литература';
  task: string;
  title: string;
  description: string;
  /** Короткая памятка над тренажёром */
  rules: string[];
  layout: TrainerLayout;
  /** Сколько заданий в одном подходе */
  roundSize: number;
  items: TrainerItem[];
}

/** Пары «верно — неверно»: порядок вариантов чередуется, чтобы верный не был всегда первым. */
export function pairs(list: [right: string, wrong: string, hint?: string][]): TrainerItem[] {
  return list.map(([right, wrong, hint], i) => ({
    options: i % 2 === 0 ? [right, wrong] : [wrong, right],
    answer: i % 2 === 0 ? 0 : 1,
    hint,
  }));
}

/** Пропуск в слове: ответ — первый вариант в списке, на экране варианты идут в исходном порядке букв. */
export function gap(q: string, letters: string[], right: string, hint?: string): TrainerItem {
  return { q, options: letters, answer: letters.indexOf(right), hint };
}
