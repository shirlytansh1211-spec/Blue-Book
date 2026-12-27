export type RouteId =
  | 'home'
  | 'ledger'
  | 'ledger-book'
  | 'ledger-entry'
  | 'subsidies'
  | 'subsidy-overview'
  | 'subsidy-apply'
  | 'partner-hospitals'
  | 'notifications'
  | 'region-compare'
  | 'region-detail'
  | 'city-comparison'
  | 'relocation-calc'
  | 'document-vault'
  | 'document-upload'
  | 'my-profile'
  | 'partner-bind'
  | 'partner-unbind'
  | 'partner-unbind-complete'
  | 'customer-support'
  | 'subsidy-summary'
  | 'settings'
  | 'privacy-policy'
  | 'auth-login'
  | 'auth-signup'
  | 'auth-line-login'
  | 'auth-apple-login'
  | 'auth-forgot-password'
  | 'auth-reset-password'
  | 'auth-privacy-policy';

export type LifeStage = 'newlywed' | 'pregnant' | 'parent';
export type SubsidyCategory = 'all' | 'birth' | 'housing' | 'childcare';
export type TrackerStatus = 'todo' | 'review' | 'done';

export interface HomeSubsidyItem {
  id: string;
  stage: LifeStage;
  category: Exclude<SubsidyCategory, 'all'>;
  badgeText: string;
  badgeTone: 'red' | 'blue' | 'yellow';
  title: string;
  amountLabel: string;
  description: string;
  footerNote: string;
  footerTone?: 'red' | 'success' | 'muted';
  primaryActionLabel: string;
  targetRoute: RouteId;
  overviewId?: string;
}

export interface LedgerEntryItem {
  id: string;
  type: 'income' | 'expense';
  isSubsidy: boolean;
  isCoreBlueprint: boolean;
  categoryIcon: string;
  categoryTag: string;
  tagTone: 'blue' | 'red' | 'yellow' | 'success';
  title: string;
  subtitle: string;
  date: string; // YYYY-MM-DD
  dateGroupLabel: string;
  account: string;
  amount: number;
  autoOffset: boolean;
}

export interface ChecklistDoc {
  id: string;
  label: string;
  checked: boolean;
}

export interface TrackedSubsidy {
  id: string;
  overviewId?: string;
  status: TrackerStatus;
  badgeText: string;
  badgeTone: 'red' | 'yellow' | 'blue' | 'success';
  title: string;
  amountLabel: string;
  amountValue: number;
  description?: string;
  checklist?: ChecklistDoc[];
  footerNote?: string;
  actionLabel?: string;
  actionRoute?: RouteId;
}

export interface RegionalSubsidy {
  id: string;
  regionKey: string;
  regionLabel: string;
  conditionKey: string;
  conditionLabel: string;
  conditionTone: 'red' | 'muted' | 'success';
  amountLabel: string;
  amountValue: number;
  title: string;
  bullets: string[];
}

export interface SoloOverviewSubsidy {
  id: string;
  category: 'rent' | 'career' | 'buy';
  badgeText: string;
  badgeTone: 'blue' | 'yellow' | 'success';
  title: string;
  amountLabel: string;
  bullets: string[];
  footerNote?: string;
  actionLabel?: string;
  actionRoute?: RouteId;
}

export type HospitalZone = 'north' | 'hsinchu-taoyuan' | 'central' | 'south' | 'east-islands';

export interface HospitalItem {
  id: string;
  cityKey: string;
  cityName: string;
  zone: HospitalZone;
  district: string;
  tag: string;
  tagTone: 'yellow' | 'success';
  name: string;
  address: string;
  phone: string;
  note: string;
}

export interface NotificationItem {
  id: string;
  category: 'deadline' | 'residency' | 'policy';
  unread: boolean;
  dotTone: 'red' | 'blue';
  badgeText: string;
  badgeTone: 'red' | 'yellow' | 'blue' | 'success';
  timeLabel: string;
  title: string;
  bullets?: string[];
  body?: string;
  actionLabel?: string;
  actionRoute?: RouteId;
}

export interface VaultDocument {
  id: string;
  title: string;
  category: string;
  applicableText?: string;
  icon?: string;
  iconTone?: 'red' | 'blue' | 'yellow';
  description: string;
  ready: boolean;
  updatedAt: string;
  requiredFor: string[];
}

export interface RegionSubsidyDetailItem {
  id: string;
  title: string;
  authority: string;
  categoryTag: string;
  tone: 'red' | 'blue' | 'yellow' | 'success';
  amountLabel: string;
  amountValue: number;
  conditions: string[];
}

export interface TaiwanRegionProfile {
  key: string;
  name: string;
  shortName: string;
  zone: 'north' | 'central' | 'south' | 'east';
  zoneLabel: '北北基桃竹' | '苗中彰投' | '雲嘉南高屏' | '宜花東離島';
  firstYearTotal: number;
  shortTotal: string;
  soloYearlyTotal: number;
  soloShortTotal: string;
  soloMonthlyRent: string;
  residencyLabel: string;
  highlight: string;
  featuredTag?: string;
  subsidies: RegionSubsidyDetailItem[];
  soloSubsidies: RegionSubsidyDetailItem[];
}

export interface CityCompareData {
  key: string;
  name: string;
  shortName: string;
  regionZone: '北區' | '桃竹' | '中區' | '南區';
  firstBirthBonus: number;
  secondBirthBonus: number;
  thirdBirthBonus: number;
  residencyMonths: number;
  rentSubsidyMonthly: number;
  pregnancyTransitBonus: number;
  childcareExtraMonthly: number;
  freezeEggBonus: number;
  marketRentMonthly: number;
  highlight: string;
  notes: string[];
}

export interface SupportMessage {
  id: string;
  sender: 'agent' | 'user';
  text?: string;
  bullets?: string[];
  actionLabel?: string;
  actionRoute?: RouteId;
}

export interface PreRelocationCheckItem {
  id: string;
  label: string;
  sublabel: string;
  sublabelTone?: 'red' | 'muted';
  checked: boolean;
  actionLabel?: string;
  actionRoute?: RouteId;
}

export interface UserProfile {
  name: string;
  partnerName: string;
  partnerBound: boolean;
  email: string;
  phoneMasked: string;
  cityKey: string;
  cityName: string;
  stage: LifeStage;
  residencyMonths: number;
  inviteCode: string;
  incomeBracket: string;
  soloIncomeBracket: string;
  housingStatus: '租屋中' | '準備首購' | '自有住宅';
  lineNotifyEnabled: boolean;
  applePasskeyLinked: boolean;
  deadlineAlert14d: boolean;
  residencyCountdownAlert: boolean;
  policyNewsPush: boolean;
  coupleEditPermission: boolean;
  biometricUnlock: boolean;
  policySyncFreq: '每日自動' | '每週更新' | '僅 Wi-Fi';
  currencyFormat: '完整新台幣 (NT$)' | '萬元簡稱';
  cacheSizeMb: number;
  savingsGoal: number;
  currentSavings: number;
  loggedIn: boolean;
}
