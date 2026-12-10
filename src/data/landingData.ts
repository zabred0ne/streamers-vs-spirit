export interface NavItem {
  id: string;
  label: string;
  href: string;
  isLiveBadge?: boolean;
}

export interface LeaderboardPlayer {
  nickname: string;
  avatar: string;
}

export const DEFAULT_DEMO_USER = 'zabredun';
export const DEFAULT_SAVED_PREDICTION_CODE = 'P-80592';

export interface MatchScoreOption {
  id: '2:0' | '2:1' | '1:2' | '0:2';
  score: string;
  odds: string;
  side: 'streamers' | 'spirit';
}

export interface MapEventItem {
  id: string;
  title: string;
  lessLabel: string;
  lessOdds: string;
  moreLabel: string;
  moreOdds: string;
}

export type MapId = 'map-1' | 'map-2' | 'map-3';

export interface LeaderboardEntry {
  place: number;
  tier: 'gold' | 'silver' | 'bronze' | 'default';
  iconType: 'jersey-coins' | 'coins' | 'case-high' | 'case-low';
  prefix?: string;
  highlight: string;
  suffix: string;
  mobilePrefix?: string;
  mobileSuffix: string;
}

export interface PlayerItem {
  id: string;
  name: string;
  photo: string;
  photoWidth: number;
  photoHeight: number;
  team: 'streamers' | 'spirit';
}

export interface MechanicItem {
  id: string;
  image: string;
  tilted?: boolean;
  conditionLine1: string;
  conditionLine2: string;
  effect: string;
}

export interface SkinItem {
  id: string;
  weapon: string;
  name: string;
  float: 'FN' | 'FT' | 'MW';
  rarity: 'gold' | 'red' | 'pink';
  image: string;
}

export interface SocialGroupItem {
  id: string;
  title: string;
  links: {
    name: string;
    icon: string;
    href: string;
  }[];
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'predictions', label: 'Предсказания', href: '#predictions' },
  { id: 'leaderboard', label: 'Таблица лидеров', href: '#leaderboard' },
  { id: 'rosters', label: 'Составы', href: '#rosters' },
  { id: 'mechanics', label: 'Усложнения', href: '#mechanics' },
  { id: 'giveaway', label: 'Розыгрыш', href: '#giveaway' },
  { id: 'stream', label: 'Трансляция', href: '#stream' },
];

export const NAV_ITEMS_LIVE: NavItem[] = [
  { id: 'stream', label: 'Трансляция', href: '#stream', isLiveBadge: true },
  { id: 'predictions', label: 'Предсказания', href: '#predictions' },
  { id: 'leaderboard', label: 'Таблица лидеров', href: '#leaderboard' },
  { id: 'rosters', label: 'Составы', href: '#rosters' },
  { id: 'mechanics', label: 'Усложнения', href: '#mechanics' },
  { id: 'giveaway', label: 'Розыгрыш', href: '#giveaway' },
];

export const MAP_TABS: { id: MapId; label: string }[] = [
  { id: 'map-1', label: 'Карта #1' },
  { id: 'map-2', label: 'Карта #2' },
  { id: 'map-3', label: 'Карта #3' },
];

export const MATCH_SCORE_OPTIONS: MatchScoreOption[] = [
  { id: '2:0', score: '2:0', odds: '×5.0', side: 'streamers' },
  { id: '2:1', score: '2:1', odds: '×4.8', side: 'streamers' },
  { id: '1:2', score: '1:2', odds: '×1.7', side: 'spirit' },
  { id: '0:2', score: '0:2', odds: '×1.3', side: 'spirit' },
];

export const MAP_EVENTS_BY_MAP: Record<MapId, MapEventItem[]> = {
  'map-1': [
    {
      id: 'streamers-frags',
      title: 'Фраги команды стримеров за карту',
      lessLabel: 'МЕНЬШЕ 29.5',
      lessOdds: '×1.0',
      moreLabel: 'БОЛЬШЕ 29.5',
      moreOdds: '×5.0',
    },
    {
      id: 'he-kills',
      title: 'Убийства осколочной гранатой за карту',
      lessLabel: 'МЕНЬШЕ 0.5',
      lessOdds: '×1.0',
      moreLabel: 'БОЛЬШЕ 0.5',
      moreOdds: '×5.0',
    },
    {
      id: 'focus-kd',
      title: 'K/D игрока Focus за карту',
      lessLabel: 'МЕНЬШЕ 1.0',
      lessOdds: '×1.0',
      moreLabel: 'БОЛЬШЕ 1.0',
      moreOdds: '×5.0',
    },
    {
      id: 'spirit-frags',
      title: 'Фраги Team Spirit Academy за карту',
      lessLabel: 'МЕНЬШЕ 80.0',
      lessOdds: '×1.0',
      moreLabel: 'БОЛЬШЕ 80.0',
      moreOdds: '×5.0',
    },
    {
      id: 'total-rounds',
      title: 'Раунды за карту',
      lessLabel: 'МЕНЬШЕ 10.0',
      lessOdds: '×1.0',
      moreLabel: 'БОЛЬШЕ 10.0',
      moreOdds: '×5.0',
    },
  ],
  'map-2': [
    {
      id: 'streamers-frags',
      title: 'Фраги команды стримеров за карту',
      lessLabel: 'МЕНЬШЕ 29.5',
      lessOdds: '×1.2',
      moreLabel: 'БОЛЬШЕ 29.5',
      moreOdds: '×4.6',
    },
    {
      id: 'he-kills',
      title: 'Убийства осколочной гранатой за карту',
      lessLabel: 'МЕНЬШЕ 0.5',
      lessOdds: '×1.1',
      moreLabel: 'БОЛЬШЕ 0.5',
      moreOdds: '×4.8',
    },
    {
      id: 'focus-kd',
      title: 'K/D игрока Focus за карту',
      lessLabel: 'МЕНЬШЕ 1.0',
      lessOdds: '×1.0',
      moreLabel: 'БОЛЬШЕ 1.0',
      moreOdds: '×5.0',
    },
    {
      id: 'spirit-frags',
      title: 'Фраги Team Spirit Academy за карту',
      lessLabel: 'МЕНЬШЕ 80.0',
      lessOdds: '×1.3',
      moreLabel: 'БОЛЬШЕ 80.0',
      moreOdds: '×4.2',
    },
    {
      id: 'total-rounds',
      title: 'Раунды за карту',
      lessLabel: 'МЕНЬШЕ 10.0',
      lessOdds: '×1.1',
      moreLabel: 'БОЛЬШЕ 10.0',
      moreOdds: '×4.9',
    },
  ],
  'map-3': [
    {
      id: 'streamers-frags',
      title: 'Фраги команды стримеров за карту',
      lessLabel: 'МЕНЬШЕ 29.5',
      lessOdds: '×1.0',
      moreLabel: 'БОЛЬШЕ 29.5',
      moreOdds: '×5.0',
    },
    {
      id: 'he-kills',
      title: 'Убийства осколочной гранатой за карту',
      lessLabel: 'МЕНЬШЕ 0.5',
      lessOdds: '×1.0',
      moreLabel: 'БОЛЬШЕ 0.5',
      moreOdds: '×5.0',
    },
    {
      id: 'focus-kd',
      title: 'K/D игрока Focus за карту',
      lessLabel: 'МЕНЬШЕ 1.0',
      lessOdds: '×1.0',
      moreLabel: 'БОЛЬШЕ 1.0',
      moreOdds: '×5.0',
    },
    {
      id: 'spirit-frags',
      title: 'Фраги Team Spirit Academy за карту',
      lessLabel: 'МЕНЬШЕ 80.0',
      lessOdds: '×1.0',
      moreLabel: 'БОЛЬШЕ 80.0',
      moreOdds: '×5.0',
    },
    {
      id: 'total-rounds',
      title: 'Раунды за карту',
      lessLabel: 'МЕНЬШЕ 10.0',
      lessOdds: '×1.0',
      moreLabel: 'БОЛЬШЕ 10.0',
      moreOdds: '×5.0',
    },
  ],
};

export const LEADERBOARD_ENTRIES: LeaderboardEntry[] = [
  {
    place: 1,
    tier: 'gold',
    iconType: 'jersey-coins',
    prefix: 'Джерси Team Spirit и ',
    highlight: '10\u00A0000',
    suffix: '\u00A0₽ на баланс',
    mobilePrefix: 'Джерси и ',
    mobileSuffix: '\u00A0₽ на баланс',
  },
  {
    place: 2,
    tier: 'silver',
    iconType: 'coins',
    highlight: '7\u00A0500',
    suffix: '\u00A0₽ на баланс',
    mobileSuffix: '\u00A0₽ на баланс',
  },
  {
    place: 3,
    tier: 'bronze',
    iconType: 'coins',
    highlight: '5\u00A0500',
    suffix: '\u00A0₽ на баланс',
    mobileSuffix: '\u00A0₽ на баланс',
  },
  {
    place: 4,
    tier: 'default',
    iconType: 'coins',
    highlight: '4\u00A0500',
    suffix: '\u00A0₽ на баланс',
    mobileSuffix: '\u00A0₽ на баланс',
  },
  {
    place: 5,
    tier: 'default',
    iconType: 'coins',
    highlight: '3\u00A0500',
    suffix: '\u00A0₽ на баланс',
    mobileSuffix: '\u00A0₽ на баланс',
  },
  {
    place: 6,
    tier: 'default',
    iconType: 'case-high',
    prefix: 'Бесплатное открытие кейса за ',
    highlight: '2\u00A0500',
    suffix: '\u00A0₽',
    mobilePrefix: 'Бесплатный кейс за ',
    mobileSuffix: '\u00A0₽',
  },
  {
    place: 7,
    tier: 'default',
    iconType: 'case-high',
    prefix: 'Бесплатное открытие кейса за ',
    highlight: '2\u00A0000',
    suffix: '\u00A0₽',
    mobilePrefix: 'Бесплатный кейс за ',
    mobileSuffix: '\u00A0₽',
  },
  {
    place: 8,
    tier: 'default',
    iconType: 'case-high',
    prefix: 'Бесплатное открытие кейса за ',
    highlight: '1\u00A0500',
    suffix: '\u00A0₽',
    mobilePrefix: 'Бесплатный кейс за ',
    mobileSuffix: '\u00A0₽',
  },
  {
    place: 9,
    tier: 'default',
    iconType: 'case-low',
    prefix: 'Бесплатное открытие кейса за ',
    highlight: '1\u00A0000',
    suffix: '\u00A0₽',
    mobilePrefix: 'Бесплатный кейс за ',
    mobileSuffix: '\u00A0₽',
  },
  {
    place: 10,
    tier: 'default',
    iconType: 'case-low',
    prefix: 'Бесплатное открытие кейса за ',
    highlight: '500',
    suffix: '\u00A0₽',
    mobilePrefix: 'Бесплатный кейс за ',
    mobileSuffix: '\u00A0₽',
  },
];

const LEADERBOARD_PLAYERS_BASE: LeaderboardPlayer[] = [
  { nickname: 'EcZo', avatar: './assets/avatar-lb-1.png' },
  { nickname: 'zabredun', avatar: './assets/avatar-lb-2.png' },
  { nickname: 'Archangel', avatar: './assets/avatar-lb-3.png' },
  { nickname: 'reverend', avatar: './assets/avatar-lb-4.png' },
  { nickname: 'xX_No-Life_Xx', avatar: './assets/avatar-lb-5.png' },
  { nickname: '146', avatar: './assets/avatar-lb-6.png' },
  { nickname: 'WhoAmI', avatar: './assets/avatar-lb-7.png' },
  { nickname: 'Johnny Silverhand', avatar: './assets/avatar-lb-8.png' },
  { nickname: 'ASTRA-LOVE', avatar: './assets/avatar-lb-9.png' },
  { nickname: 'n1ce', avatar: './assets/avatar-lb-10.png' },
];

export const LEADERBOARD_PLAYERS_BY_MAP: Record<MapId, LeaderboardPlayer[]> = {
  'map-1': LEADERBOARD_PLAYERS_BASE,
  'map-2': [
    LEADERBOARD_PLAYERS_BASE[1],
    LEADERBOARD_PLAYERS_BASE[2],
    LEADERBOARD_PLAYERS_BASE[0],
    LEADERBOARD_PLAYERS_BASE[4],
    LEADERBOARD_PLAYERS_BASE[3],
    LEADERBOARD_PLAYERS_BASE[7],
    LEADERBOARD_PLAYERS_BASE[5],
    LEADERBOARD_PLAYERS_BASE[8],
    LEADERBOARD_PLAYERS_BASE[6],
    LEADERBOARD_PLAYERS_BASE[9],
  ],
  'map-3': [
    LEADERBOARD_PLAYERS_BASE[2],
    LEADERBOARD_PLAYERS_BASE[0],
    LEADERBOARD_PLAYERS_BASE[3],
    LEADERBOARD_PLAYERS_BASE[1],
    LEADERBOARD_PLAYERS_BASE[7],
    LEADERBOARD_PLAYERS_BASE[6],
    LEADERBOARD_PLAYERS_BASE[4],
    LEADERBOARD_PLAYERS_BASE[9],
    LEADERBOARD_PLAYERS_BASE[5],
    LEADERBOARD_PLAYERS_BASE[8],
  ],
};

export const STREAMERS_ROSTER: PlayerItem[] = [
  {
    id: 'aunkere',
    name: 'aunkere',
    photo: './assets/player-aunkere.png',
    photoWidth: 346,
    photoHeight: 462,
    team: 'streamers',
  },
  {
    id: 'breel',
    name: 'breel',
    photo: './assets/player-breel.png',
    photoWidth: 345,
    photoHeight: 462,
    team: 'streamers',
  },
  {
    id: 'inside1337',
    name: 'inside1337',
    photo: './assets/player-inside1337.png',
    photoWidth: 345,
    photoHeight: 462,
    team: 'streamers',
  },
  {
    id: 't1xerok',
    name: 't1xerok',
    photo: './assets/player-t1xerok.png',
    photoWidth: 345,
    photoHeight: 462,
    team: 'streamers',
  },
  {
    id: 'focus',
    name: 'focus',
    photo: './assets/player-focus.png',
    photoWidth: 345,
    photoHeight: 462,
    team: 'streamers',
  },
];

export const SPIRIT_ROSTER: PlayerItem[] = [
  {
    id: 'vilby',
    name: 'vilby',
    photo: './assets/player-vilby.png',
    photoWidth: 347,
    photoHeight: 465,
    team: 'spirit',
  },
  {
    id: 'netrix',
    name: 'netrix',
    photo: './assets/player-netrix.png',
    photoWidth: 340,
    photoHeight: 455,
    team: 'spirit',
  },
  {
    id: 'sinside',
    name: 'sinside',
    photo: './assets/player-sinside.png',
    photoWidth: 377,
    photoHeight: 505,
    team: 'spirit',
  },
  {
    id: 'kiryasoo',
    name: 'kiryasoo',
    photo: './assets/player-kiryasoo.png',
    photoWidth: 332,
    photoHeight: 445,
    team: 'spirit',
  },
  {
    id: '255',
    name: '255',
    photo: './assets/player-255.png',
    photoWidth: 343,
    photoHeight: 460,
    team: 'spirit',
  },
];

export const MECHANICS_LIST: MechanicItem[] = [
  {
    id: 'deagle-only',
    image: './assets/mechanic-deagle.png',
    tilted: true,
    conditionLine1: 'Академия выиграла',
    conditionLine2: '4 раунда подряд',
    effect: 'Следующие 2 раунда игроки академии играют только с Deagle.',
  },
  {
    id: 'no-rifles',
    image: './assets/mechanic-no-rifles.png',
    conditionLine1: 'Игрок академии набрал',
    conditionLine2: '20 фрагов на карте',
    effect: 'До конца карты этому игроку нельзя покупать винтовки.',
  },
  {
    id: 'no-grenades',
    image: './assets/mechanic-no-grenades.png',
    conditionLine1: 'Академия выиграла',
    conditionLine2: '10 раундов на карте',
    effect: 'До конца карты, игрокам академии нельзя покупать гранаты.',
  },
];

export const GIVEAWAY_SKINS: SkinItem[] = [
  {
    id: 'skeleton-marble',
    weapon: 'Скелетный нож',
    name: 'Мраморный градиент',
    float: 'FN',
    rarity: 'gold',
    image: './assets/skin-skeleton-marble.png',
  },
  {
    id: 'huntsman-gamma',
    weapon: 'Охотничий нож',
    name: 'Гамма-волны',
    float: 'FN',
    rarity: 'gold',
    image: './assets/skin-huntsman-gamma.png',
  },
  {
    id: 'flip-tiger',
    weapon: 'Складной нож',
    name: 'Зуб тигра',
    float: 'FN',
    rarity: 'gold',
    image: './assets/skin-flip-tiger.png',
  },
  {
    id: 'paracord-slaughter',
    weapon: 'Паракорд-нож',
    name: 'Убийство',
    float: 'FT',
    rarity: 'gold',
    image: './assets/skin-paracord-slaughter.png',
  },
  {
    id: 'falchion-autotronic',
    weapon: 'Фальшион',
    name: 'Автотроника',
    float: 'FT',
    rarity: 'gold',
    image: './assets/skin-falchion-autotronic.png',
  },
  {
    id: 'shadow-lore',
    weapon: 'Тычковые ножи',
    name: 'Легенды',
    float: 'MW',
    rarity: 'gold',
    image: './assets/skin-shadow-lore.png',
  },
  {
    id: 'awp-printstream',
    weapon: 'AWP',
    name: 'Поток информации',
    float: 'FT',
    rarity: 'red',
    image: './assets/skin-awp-printstream.png',
  },
  {
    id: 'ak47-neon',
    weapon: 'AK-47',
    name: 'Неоновый гонщик',
    float: 'FT',
    rarity: 'red',
    image: './assets/skin-ak47-neon.png',
  },
  {
    id: 'usps-traitor',
    weapon: 'USP-S',
    name: 'Предатель',
    float: 'FT',
    rarity: 'red',
    image: './assets/skin-usps-traitor.png',
  },
  {
    id: 'm4a1s-atomic',
    weapon: 'M4A1-S',
    name: 'Атомный сплав',
    float: 'FT',
    rarity: 'pink',
    image: './assets/skin-m4a1s-atomic.png',
  },
];

export const SOCIAL_GROUPS: SocialGroupItem[] = [
  {
    id: 'mycsgo',
    title: 'Оставайся на связи с MyCSGO',
    links: [
      { name: 'ВКонтакте MyCSGO', icon: './assets/icon-vk.svg', href: 'https://vk.com' },
      { name: 'Instagram MyCSGO', icon: './assets/icon-instagram.svg', href: 'https://instagram.com' },
      { name: 'Telegram MyCSGO', icon: './assets/icon-telegram.svg', href: 'https://t.me' },
    ],
  },
  {
    id: 'ts-academy',
    title: 'Оставайся на связи с TS Academy',
    links: [
      { name: 'Сайт TS Academy', icon: './assets/icon-web.svg', href: 'https://teamspirit.gg' },
      { name: 'Telegram TS Academy', icon: './assets/icon-telegram.svg', href: 'https://t.me' },
    ],
  },
];
