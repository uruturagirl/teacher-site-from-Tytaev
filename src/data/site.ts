// Все тексты сайта в одном месте. Значения в [квадратных скобках] нужно заменить на настоящие.

export const teacher = {
  fullName: '[Фамилия Имя Отчество]',
  shortName: '[Фамилия И. О.]',
  role: 'Учитель русского языка и литературы',
  school: '[название школы]',
  city: '[город]',
  email: '[адрес почты]',
  consultations: '[день и время]',
  credo: '[Педагогическое кредо — одна-две фразы о том, чему и как учит]',
};

export interface NavItem {
  href: string;
  label: string;
}

export const nav: NavItem[] = [
  { href: '/about', label: 'Об учителе' },
  { href: '/method', label: 'Методическая копилка' },
  { href: '/oge', label: 'ОГЭ' },
  { href: '/ege', label: 'ЕГЭ' },
  { href: '/literature', label: 'Литература' },
  { href: '/#contacts', label: 'Контакты' },
];

export interface Stat {
  value: string;
  label: string;
  shortLabel: string;
}

export const stats: Stat[] = [
  { value: '[N] лет', label: 'педагогического стажа', shortLabel: 'стажа' },
  { value: '[N]', label: 'авторских методических разработок', shortLabel: 'методических разработок' },
  { value: '[N]', label: 'призёров олимпиад и конкурсов', shortLabel: 'призёров олимпиад' },
  { value: '[N]', label: 'курсов повышения квалификации', shortLabel: 'курсов повышения квалификации' },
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
    text: 'Образование, стаж, квалификация, повышение квалификации, награды и публикации.',
    shortText: 'Образование, стаж, награды, публикации',
    href: '/about',
  },
  {
    num: '02',
    title: 'Методическая копилка',
    text: 'Рабочие программы, конспекты и презентации уроков, открытые уроки, тема самообразования.',
    shortText: 'Программы, конспекты, презентации',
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
    title: 'Достижения учеников',
    text: 'Олимпиады, конкурсы, исследовательские проекты и внеурочная деятельность.',
    shortText: 'Олимпиады, конкурсы, проекты',
    href: '/achievements',
  },
];

export interface NewsItem {
  date: string;
  tag: string;
  title: string;
  href: string;
}

export const news: NewsItem[] = [
  { date: '[дата]', tag: 'ЕГЭ', title: '[Название материала — например, памятка по сочинению]', href: '/ege' },
  { date: '[дата]', tag: 'Урок', title: '[Название материала — например, конспект урока в 7 классе]', href: '/method' },
  { date: '[дата]', tag: 'ОГЭ', title: '[Название материала — например, разбор сжатого изложения]', href: '/oge' },
];
