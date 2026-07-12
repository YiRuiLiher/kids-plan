export type DayKey = 'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat' | 'sun';

export interface ScheduleRow {
  id: string;
  time: string;
  timeRange: string;
  mon: string;
  tue: string;
  wed: string;
  thu: string;
  fri: string;
  sat: string;
  sun: string;
}

export interface ThemeConfig {
  id: string;
  name: string;
  icon: string;
  pageBg: string;
  containerBorder: string;
  titleColor: string;
  decors: string[];
  timeColBg: string;
  timeColBorder: string;
  timeText: string;
  timeRangeText: string;
  avatarBorder: string;
  avatarBg: string;
  avatarText: string;
  dayColors: { key: DayKey; label: string; bg: string; border: string; text: string }[];
}

export const themes: ThemeConfig[] = [
  {
    id: 'pink',
    name: '粉色魔法',
    icon: '🌸',
    pageBg: 'bg-pink-50',
    containerBorder: 'border-pink-200',
    titleColor: 'text-rose-900',
    decors: ['bg-rose-200', 'bg-pink-300', 'bg-fuchsia-200', 'bg-pink-200'],
    timeColBg: 'bg-rose-50',
    timeColBorder: 'border-rose-200',
    timeText: 'text-stone-600',
    timeRangeText: 'text-rose-500',
    avatarBorder: 'border-rose-200',
    avatarBg: 'bg-rose-50 hover:bg-rose-100',
    avatarText: 'text-rose-400',
    dayColors: [
      { key: 'mon', label: '周一 Mon', bg: 'bg-rose-100', border: 'border-rose-300', text: 'text-rose-800' },
      { key: 'tue', label: '周二 Tue', bg: 'bg-orange-100', border: 'border-orange-300', text: 'text-orange-800' },
      { key: 'wed', label: '周三 Wed', bg: 'bg-amber-100', border: 'border-amber-300', text: 'text-amber-800' },
      { key: 'thu', label: '周四 Thu', bg: 'bg-green-100', border: 'border-green-300', text: 'text-green-800' },
      { key: 'fri', label: '周五 Fri', bg: 'bg-cyan-100', border: 'border-cyan-300', text: 'text-cyan-800' },
      { key: 'sat', label: '周六 Sat', bg: 'bg-indigo-100', border: 'border-indigo-300', text: 'text-indigo-800' },
      { key: 'sun', label: '周日 Sun', bg: 'bg-fuchsia-100', border: 'border-fuchsia-300', text: 'text-fuchsia-800' },
    ]
  },
  {
    id: 'space',
    name: '星空探索',
    icon: '🚀',
    pageBg: 'bg-slate-100',
    containerBorder: 'border-indigo-300',
    titleColor: 'text-indigo-900',
    decors: ['bg-blue-200', 'bg-indigo-300', 'bg-purple-200', 'bg-cyan-200'],
    timeColBg: 'bg-indigo-50',
    timeColBorder: 'border-indigo-200',
    timeText: 'text-slate-700',
    timeRangeText: 'text-indigo-600',
    avatarBorder: 'border-indigo-300',
    avatarBg: 'bg-indigo-50 hover:bg-indigo-100',
    avatarText: 'text-indigo-400',
    dayColors: [
      { key: 'mon', label: '周一 Mon', bg: 'bg-sky-100', border: 'border-sky-300', text: 'text-sky-800' },
      { key: 'tue', label: '周二 Tue', bg: 'bg-blue-100', border: 'border-blue-300', text: 'text-blue-800' },
      { key: 'wed', label: '周三 Wed', bg: 'bg-indigo-100', border: 'border-indigo-300', text: 'text-indigo-800' },
      { key: 'thu', label: '周四 Thu', bg: 'bg-violet-100', border: 'border-violet-300', text: 'text-violet-800' },
      { key: 'fri', label: '周五 Fri', bg: 'bg-purple-100', border: 'border-purple-300', text: 'text-purple-800' },
      { key: 'sat', label: '周六 Sat', bg: 'bg-fuchsia-100', border: 'border-fuchsia-300', text: 'text-fuchsia-800' },
      { key: 'sun', label: '周日 Sun', bg: 'bg-cyan-100', border: 'border-cyan-300', text: 'text-cyan-800' },
    ]
  },
  {
    id: 'forest',
    name: '森林探险',
    icon: '🌲',
    pageBg: 'bg-green-50',
    containerBorder: 'border-emerald-300',
    titleColor: 'text-emerald-900',
    decors: ['bg-emerald-200', 'bg-green-300', 'bg-teal-200', 'bg-lime-200'],
    timeColBg: 'bg-emerald-50',
    timeColBorder: 'border-emerald-200',
    timeText: 'text-stone-700',
    timeRangeText: 'text-emerald-600',
    avatarBorder: 'border-emerald-300',
    avatarBg: 'bg-emerald-50 hover:bg-emerald-100',
    avatarText: 'text-emerald-500',
    dayColors: [
      { key: 'mon', label: '周一 Mon', bg: 'bg-lime-100', border: 'border-lime-300', text: 'text-lime-800' },
      { key: 'tue', label: '周二 Tue', bg: 'bg-green-100', border: 'border-green-300', text: 'text-green-800' },
      { key: 'wed', label: '周三 Wed', bg: 'bg-emerald-100', border: 'border-emerald-300', text: 'text-emerald-800' },
      { key: 'thu', label: '周四 Thu', bg: 'bg-teal-100', border: 'border-teal-300', text: 'text-teal-800' },
      { key: 'fri', label: '周五 Fri', bg: 'bg-cyan-100', border: 'border-cyan-300', text: 'text-cyan-800' },
      { key: 'sat', label: '周六 Sat', bg: 'bg-yellow-100', border: 'border-yellow-300', text: 'text-yellow-800' },
      { key: 'sun', label: '周日 Sun', bg: 'bg-amber-100', border: 'border-amber-300', text: 'text-amber-800' },
    ]
  }
];

export const initialRows: ScheduleRow[] = [
  { id: '1', time: '☀️ 早晨\nMorning', timeRange: '07:30\n08:30', mon: '起床 刷牙\n吃早餐', tue: '起床 刷牙\n吃早餐', wed: '起床 刷牙\n吃早餐', thu: '起床 刷牙\n吃早餐', fri: '起床 刷牙\n吃早餐', sat: '懒觉\n美味早餐', sun: '懒觉\n美味早餐' },
  { id: '2', time: '📚 上午\nMid-day', timeRange: '09:00\n11:30', mon: '上学 / 学习', tue: '上学 / 学习', wed: '上学 / 学习', thu: '上学 / 学习', fri: '上学 / 学习', sat: '画画 / 乐高', sun: '公园玩耍' },
  { id: '3', time: '🍱 中午\nNoon', timeRange: '12:00\n14:00', mon: '午餐\n午睡', tue: '午餐\n午睡', wed: '午餐\n午睡', thu: '午餐\n午睡', fri: '午餐\n午睡', sat: '午餐\n午睡', sun: '午餐\n午睡' },
  { id: '4', time: '⚽️ 下午\nAfternoon', timeRange: '14:30\n17:30', mon: '户外活动', tue: '兴趣班', wed: '户外活动', thu: '阅读时间', fri: '自由玩耍', sat: '游乐场', sun: '家庭活动' },
  { id: '5', time: '🌙 晚上\nEvening', timeRange: '18:00\n20:30', mon: '晚餐\n洗澡\n睡前故事', tue: '晚餐\n洗澡\n睡前故事', wed: '晚餐\n洗澡\n睡前故事', thu: '晚餐\n洗澡\n睡前故事', fri: '晚餐\n洗澡\n动画片', sat: '晚餐\n电影之夜', sun: '晚餐\n准备明天' },
];
