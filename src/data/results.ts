import type { Level } from './awards';

// Результаты ГВЭ. Источник — наградная таблица (данные до 2022–2023 уч. года).
export interface ExamYear {
  year: string;
  /** Качество сдачи, % */
  quality: number;
  /** Успеваемость, % */
  success: number;
}

export const gveSubject = 'русский язык';

export const gveResults: ExamYear[] = [
  { year: '2019–2020', quality: 18.18, success: 100 },
  { year: '2020–2021', quality: 60, success: 100 },
  { year: '2021–2022', quality: 61.53, success: 100 },
  { year: '2022–2023', quality: 63.63, success: 100 },
  // [уточнить] результаты 2023–2024, 2024–2025, 2025–2026
];

export interface StudentAchievement {
  contest: string;
  year: string;
  level: Level;
  student: string;
  grade: string;
  result: 'победитель' | 'призёр';
}

// Ученики — имя и первая буква фамилии (персональные данные несовершеннолетних).
export const studentAchievements: StudentAchievement[] = [
  {
    contest: 'Международный конкурс «Я — юный гений»',
    year: '2023',
    level: 'federal',
    student: 'Алиса М.',
    grade: '5 класс',
    result: 'призёр',
  },
  {
    contest: 'Муниципальный конкурс выразительного чтения наизусть «О доблести, о славе», номинация «Патриотика»',
    year: '2023',
    level: 'municipal',
    student: 'Иван Я.',
    grade: '8 класс',
    result: 'победитель',
  },
];

export interface Project {
  title: string;
  years: string;
  level: Level;
  role: string;
  result: string;
}

export const projects: Project[] = [
  {
    title: 'Всероссийский проект «Полка истории»',
    years: '2022',
    level: 'federal',
    role: 'Участник, разработчик квиз-викторины',
    result: 'Квиз-викторина «Полка историй» на знание художественных произведений — команда 6 «А» класса победила.',
  },
  {
    title: '«Личностно-развивающая образовательная среда как вектор развития компетенций XXI века»',
    years: '2022',
    level: 'federal',
    role: 'Разработчик, в составе управленческой команды',
    result:
      'Совместно с фондом Сбербанка «Вклад в будущее». Разработаны интегрированные уроки на развитие 4К и план воспитательной работы для 7 класса (12 учеников и их родители).',
  },
  {
    title: 'Профессиональные обучающиеся сообщества учителей',
    years: '2018–2019',
    level: 'regional',
    role: 'Участник',
    result: 'Совместное проектирование, наблюдение и анализ уроков для роста профессиональной компетентности педагогов.',
  },
  {
    title: '«Великие Романовские военачальники»',
    years: '2019',
    level: 'municipal',
    role: 'Работа в группе по реализации проекта',
    result:
      'Детско-взрослый проект фестиваля «Летопись добрых дел»: открытие Аллеи Героев в школе, материалы о земляках-полководцах используются на уроках мужества.',
  },
  {
    title: '«Сказка в подарок»',
    years: '2023',
    level: 'school',
    role: 'Участник',
    result: 'Социально значимый проект, отмечен грамотой школы.',
  },
];
