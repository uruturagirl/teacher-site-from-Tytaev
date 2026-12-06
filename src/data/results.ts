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

interface StudentAchievement {
  year: number;
  contest: string;
  level: string;
  participants?: number;
  prizePlaces?: number;
  individual?: string;
}

const russian = 'Всероссийская олимпиада школьников по русскому языку';
const literature = 'Всероссийская олимпиада школьников по литературе';

export const studentAchievements: StudentAchievement[] = [
  { year: 2026, contest: russian, level: 'Школьный', participants: 29, prizePlaces: 1 },
  { year: 2026, contest: literature, level: 'Школьный', participants: 25, prizePlaces: 1 },
  { year: 2025, contest: russian, level: 'Школьный', participants: 14, prizePlaces: 6 },
  { year: 2025, contest: literature, level: 'Школьный', participants: 16, prizePlaces: 5 },
  { year: 2024, contest: 'Фестиваль выразительного чтения «Голос творчества»', level: 'Районный', participants: 5, prizePlaces: 3 },
  { year: 2024, contest: 'Фестиваль-конкурс «Красная гвоздика»', level: 'Международный', participants: 3, prizePlaces: 1 },
  { year: 2024, contest: 'Конкурс чтецов ко Дню благодарности родителям', level: 'Муниципальный', participants: 6, prizePlaces: 1 },
  { year: 2023, contest: 'Конкурс чтецов ко Дню космонавтики', level: 'Школьный', participants: 8, prizePlaces: 3 },
  { year: 2023, contest: 'Конкурс выразительного чтения наизусть «О доблести, о славе»', level: 'Муниципальный', participants: 3, prizePlaces: 1, individual: 'Иван Я., 8 класс — победитель в номинации «Патриотика».' },
  { year: 2023, contest: russian, level: 'Школьный', participants: 7, prizePlaces: 1 },
  { year: 2022, contest: 'Всероссийский конкурс сочинений', level: 'Муниципальный', participants: 3, prizePlaces: 1 },
  { year: 2022, contest: 'Международный конкурс для дошкольников и школьников «Я — юный гений»', level: 'Международный', participants: 6, prizePlaces: 3 },
  { year: 2022, contest: russian, level: 'Школьный', participants: 10, prizePlaces: 6 },
  { year: 2022, contest: literature, level: 'Школьный', participants: 9, prizePlaces: 3 },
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
