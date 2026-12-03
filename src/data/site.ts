// Все тексты сайта в одном месте. Значения в [квадратных скобках] нужно уточнить и заменить.

export const teacher = {
  fullName: 'Ефимова Надежда Львовна',
  shortName: 'Ефимова Н. Л.',
  role: 'Учитель русского языка и литературы',
  school: 'МОУ «Образовательный комплекс «Олимп»',
  /** Прежнее название — до реорганизации 01.10.2025 */
  formerSchool: 'МОУ СШ №4 «Центр образования»',
  formerSchoolUntil: '01.10.2025',
  city: 'г. Тутаев',
  education: 'В 1999 году окончила Ярославский государственный педагогический университет им. К. Д. Ушинского. Квалификация — учитель русского языка и литературы.',
  category: 'Первая квалификационная категория',
  experienceTotal: 27,
  experienceYear: 2026,
  email: 'sh4efimova@yandex.ru',
  credo: 'Если учитель соединяет в себе любовь к делу и к ученикам, он — совершенный учитель',
  credoAuthor: 'Л. Н. Толстой',
  infourok: 'https://infourok.ru/user/efimova-nadezhda-lvovna',
};

export interface NavItem {
  href: string;
  label: string;
}

export const nav: NavItem[] = [
  { href: '/about', label: 'Об учителе' },
  { href: '/method', label: 'Методическая копилка' },
  { href: '/results', label: 'Результаты' },
  { href: '/oge', label: 'ОГЭ' },
  { href: '/ege', label: 'ЕГЭ' },
  { href: '/literature', label: 'Литература' },
];

export interface Stat {
  value: string;
  label: string;
  shortLabel: string;
}

export const stats: Stat[] = [
  { value: `${teacher.experienceTotal} лет`, label: 'в профессии', shortLabel: 'в профессии' },
  {
    value: '100 %',
    label: 'успеваемость выпускников на ГВЭ четыре года подряд',
    shortLabel: 'успеваемость на ГВЭ',
  },
  { value: '18 → 64 %', label: 'рост качества сдачи ГВЭ за 2020–2023', shortLabel: 'рост качества ГВЭ' },
  { value: '2024', label: 'почётная грамота министерства образования Ярославской области', shortLabel: 'почётная грамота области' },
];

export interface SectionCard {
  num: string;
  title: string;
  text: string;
  shortText: string;
  href: string;
}

export const sections: SectionCard[] = [
  {
    num: '01',
    title: 'Об учителе',
    text: 'Образование, стаж, направления работы, награды и профессиональная активность.',
    shortText: 'Образование, стаж, награды',
    href: '/about',
  },
  {
    num: '02',
    title: 'Методическая копилка',
    text: 'Открытые и интегрированные уроки, внеклассные мероприятия, программы и презентации.',
    shortText: 'Уроки, мероприятия, программы',
    href: '/method',
  },
  {
    num: '03',
    title: 'Подготовка к ОГЭ',
    text: 'Структура экзамена, разбор заданий, изложение и сочинение, демоверсии ФИПИ.',
    shortText: 'Разбор заданий, изложение, сочинение',
    href: '/oge',
  },
  {
    num: '04',
    title: 'Подготовка к ЕГЭ',
    text: 'Теория по номерам заданий, тренажёры, памятки к сочинению, полезные ресурсы.',
    shortText: 'Теория по номерам, тренажёры, памятки',
    href: '/ege',
  },
  {
    num: '05',
    title: 'Литература',
    text: 'Списки произведений по классам, материалы к урокам, рекомендованное чтение.',
    shortText: 'Списки по классам, материалы к урокам',
    href: '/literature',
  },
  {
    num: '06',
    title: 'Результаты и проекты',
    text: 'Результаты экзаменов, достижения учеников в конкурсах, социально значимые проекты.',
    shortText: 'Экзамены, конкурсы, проекты',
    href: '/results',
  },
];
