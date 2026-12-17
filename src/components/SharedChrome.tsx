import React from 'react';
import { useApp } from '../context/AppContext';
import { STAGE_CONFIG } from '../data/mockData';
import { RouteId } from '../types';
import { BrandMark } from './BrandMark';

type NavTab = 'home' | 'ledger' | 'subsidies' | 'profile';

export function AppShell({
  activeTab,
  header,
  children,
}: {
  activeTab: NavTab;
  header: React.ReactNode;
  children: React.ReactNode;
}) {
  const { navigate, profile, notifications, toastMessage } = useApp();
  const unreadCount = notifications.filter((n) => n.unread).length;

  const navItems: { id: NavTab; route: RouteId; icon: string; label: string }[] = [
    { id: 'home', route: 'home', icon: 'home', label: '首頁' },
    { id: 'ledger', route: 'ledger', icon: 'account_balance_wallet', label: '藍圖賬本' },
    { id: 'subsidies', route: 'subsidies', icon: 'checklist', label: '補助清單' },
    { id: 'profile', route: 'my-profile', icon: 'person', label: '我' },
  ];

  const desktopSubLinks: { route: RouteId; icon: string; label: string }[] = [
    { route: 'region-compare', icon: 'map', label: '全台縣市地圖' },
    { route: 'city-comparison', icon: 'compare_arrows', label: '縣市自由比較' },
    { route: 'relocation-calc', icon: 'calculate', label: '搬遷差額試算' },
    { route: 'subsidy-summary', icon: 'summarize', label: '補助試算摘要' },
    { route: 'document-vault', icon: 'folder_shared', label: '證件文件匣' },
    { route: 'partner-hospitals', icon: 'local_hospital', label: '特約醫療院所' },
    {
      route: 'notifications',
      icon: 'notifications',
      label: `提醒與通知${unreadCount > 0 ? ` (${unreadCount})` : ''}`,
    },
    { route: 'customer-support', icon: 'support_agent', label: '線上客服諮詢' },
    { route: 'settings', icon: 'settings', label: '系統設定' },
  ];

  return (
    <div className="min-h-screen bg-light-background text-light-on-background">
      <div className="min-h-screen max-w-md lg:max-w-5xl mx-auto bg-light-surface border-x border-light-outline-variant lg:border-ink-border lg:grid lg:grid-cols-[248px_1fr]">
        {/* Desktop Sidebar Navigation */}
        <aside className="hidden lg:flex flex-col justify-between border-r-2 border-ink-border bg-light-surface-container-lowest p-5 sticky top-0 h-screen overflow-y-auto">
          <div className="flex flex-col gap-5">
            <button
              type="button"
              onClick={() => navigate('home')}
              className="flex items-center gap-3 text-left cursor-pointer"
            >
              <BrandMark size="sm" />
              <div className="flex flex-col">
                <span className="font-title text-title-md text-light-on-surface leading-none">藍圖賬</span>
                <span className="font-label text-label-sm text-light-on-surface-variant mt-1">
                  {profile.partnerBound ? '青年婚育補助指南' : '個人補助與試算'}
                </span>
              </div>
            </button>

            <nav aria-label="桌面版主導覽" className="flex flex-col gap-1.5">
              {navItems.map((item) => {
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => navigate(item.route)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`w-full px-3 py-2.5 rounded-sm border-2 flex items-center gap-3 transition-colors duration-100 whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-mondrian-blue text-on-mondrian-blue border-ink-border mondrian-shadow'
                        : 'bg-light-surface-container-lowest text-light-on-surface border-transparent hover:border-ink-border hover:bg-light-surface-container-low'
                    }`}
                  >
                    <span
                      className={`material-symbols-outlined text-[20px] ${
                        isActive ? 'material-symbols-filled' : ''
                      }`}
                    >
                      {item.icon}
                    </span>
                    <span className="font-label text-label-lg">{item.label}</span>
                  </button>
                );
              })}
            </nav>

            <div className="pt-3 border-t border-light-outline-variant flex flex-col gap-1">
              <span className="font-label text-label-sm text-light-on-surface-variant px-1 mb-1">
                常用工具與指南
              </span>
              {desktopSubLinks.map((sub) => (
                <button
                  key={sub.route}
                  type="button"
                  onClick={() => navigate(sub.route)}
                  className="w-full px-3 py-1.5 rounded-sm text-left text-light-on-surface-variant hover:text-light-on-surface hover:bg-light-surface-container-low flex items-center gap-2.5 transition-colors duration-100 cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[18px]">{sub.icon}</span>
                  <span className="font-label text-label-md whitespace-nowrap truncate">{sub.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="mt-4 p-3 rounded-sm bg-mondrian-yellow-tint border-2 border-ink-border flex flex-col gap-1">
            <span className="font-label text-label-md text-on-mondrian-yellow-tint">
              {profile.partnerBound ? `${profile.name} ＋ ${profile.partnerName}` : `${profile.name}（個人）`}
            </span>
            <span className="font-label text-label-sm text-light-on-surface-variant">
              {profile.cityName} ·{' '}
              {profile.partnerBound ? STAGE_CONFIG[profile.stage].label : '未綁定伴侶'}
            </span>
          </div>
        </aside>

        {/* Main Column */}
        <div className="flex flex-col min-h-screen relative">
          {header}

          {toastMessage && (
            <div className="sticky top-[62px] z-30 px-page-margin lg:px-6 pt-3">
              <div
                role="status"
                className="bg-success-tint text-on-success-tint rounded-md border-2 border-ink-border mondrian-shadow px-3.5 py-2.5 flex items-center gap-2"
              >
                <span className="material-symbols-outlined text-[18px] shrink-0" aria-hidden="true">
                  check_circle
                </span>
                <span className="font-label text-label-md">{toastMessage}</span>
              </div>
            </div>
          )}

          <main className="flex-1 px-page-margin lg:px-6 pt-gutter-lg pb-24 lg:pb-10 flex flex-col gap-gutter-lg">
            {children}
          </main>

          {/* Mobile Bottom Navigation */}
          <nav
            aria-label="主要導覽"
            className="lg:hidden fixed bottom-0 left-0 right-0 max-w-md mx-auto z-30 bg-light-surface-container-lowest border-t-2 border-ink-border grid grid-cols-4"
          >
            {navItems.map((item, idx) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigate(item.route)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`py-2.5 px-1 flex flex-col items-center justify-center gap-0.5 transition-colors duration-100 cursor-pointer ${
                    idx < 3
                      ? isActive
                        ? 'border-r border-ink-border'
                        : 'border-r border-light-outline-variant'
                      : ''
                  } ${
                    isActive
                      ? 'bg-mondrian-blue text-on-mondrian-blue'
                      : 'text-light-on-surface hover:bg-light-surface-container-low'
                  }`}
                >
                  <span
                    className={`material-symbols-outlined text-[20px] ${
                      isActive ? 'material-symbols-filled' : ''
                    }`}
                  >
                    {item.icon}
                  </span>
                  <span className="font-label text-label-sm whitespace-nowrap">{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </div>
    </div>
  );
}

export function SharedAppHeader({
  showFilterBtn = false,
  showSettingsBtn = false,
  filterExpanded = false,
  onToggleFilter,
}: {
  showFilterBtn?: boolean;
  showSettingsBtn?: boolean;
  filterExpanded?: boolean;
  onToggleFilter?: () => void;
}) {
  const { navigate, profile, notifications } = useApp();
  const unreadCount = notifications.filter((n) => n.unread).length;

  return (
    <header className="sticky top-0 z-30 bg-light-surface-container-lowest border-b-2 border-ink-border px-page-margin lg:px-6 py-3 flex items-center justify-between gap-2">
      <div className="flex items-center gap-2.5">
        <div className="lg:hidden">
          <BrandMark size="sm" />
        </div>
        <div className="flex flex-col">
          <span className="font-title text-title-md text-light-on-surface leading-none">藍圖賬</span>
          <span className="font-label text-label-sm text-light-on-surface-variant mt-0.5">
            {profile.partnerBound ? '青年婚育補助指南' : '個人補助與試算'}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-2">
        {!showFilterBtn ? (
          <>
            <button
              type="button"
              onClick={() => navigate('region-compare')}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-sm bg-mondrian-blue-tint text-on-mondrian-blue-tint border border-ink-border hover:bg-mondrian-yellow-tint transition-colors duration-100 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                location_on
              </span>
              <span className="font-label text-label-sm">
                {profile.cityName} ·{' '}
                {profile.partnerBound ? STAGE_CONFIG[profile.stage].headerTag : '個人'}
              </span>
            </button>
            <button
              type="button"
              onClick={() => navigate('notifications')}
              aria-label="補助到期提醒"
              className="relative inline-flex items-center justify-center w-9 h-9 rounded bg-light-surface-container-lowest text-light-on-surface border-2 border-ink-border hover:bg-mondrian-yellow-tint transition-colors duration-100 shrink-0 cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]">notifications</span>
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[16px] h-4 px-1 rounded-sm bg-mondrian-red text-on-mondrian-red border border-ink-border text-[10px] font-mono font-bold flex items-center justify-center">
                  {unreadCount}
                </span>
              )}
            </button>
            {showSettingsBtn && (
              <button
                type="button"
                onClick={() => navigate('settings')}
                aria-label="系統設定"
                className="inline-flex items-center justify-center w-9 h-9 rounded bg-light-surface-container-lowest text-light-on-surface border-2 border-ink-border hover:bg-mondrian-yellow-tint transition-colors duration-100 shrink-0 cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">settings</span>
              </button>
            )}
          </>
        ) : (
          <button
            type="button"
            aria-expanded={filterExpanded}
            onClick={onToggleFilter}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-mondrian-blue text-on-mondrian-blue border-2 border-ink-border mondrian-shadow hover:bg-light-primary transition-colors duration-100 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              tune
            </span>
            <span className="font-label text-label-md">篩選</span>
          </button>
        )}
      </div>
    </header>
  );
}

export function ContextualHeader({
  title,
  subtitle,
  backAriaLabel,
  onBack,
  rightSlot,
}: {
  title: string;
  subtitle?: string;
  backAriaLabel?: string;
  onBack: () => void;
  rightSlot?: React.ReactNode;
}) {
  return (
    <header className="sticky top-0 z-20 bg-light-surface-container-lowest border-b-2 border-ink-border px-page-margin lg:px-6 py-3 flex items-center justify-between gap-2">
      <div className="flex items-center gap-2.5 min-w-0">
        <button
          type="button"
          onClick={onBack}
          aria-label={backAriaLabel ?? '返回上一頁'}
          className="inline-flex items-center justify-center w-9 h-9 rounded bg-light-surface-container-lowest text-light-on-surface border-2 border-ink-border hover:bg-mondrian-yellow-tint transition-colors duration-100 shrink-0 cursor-pointer"
        >
          <span className="material-symbols-outlined text-[18px]">arrow_back</span>
        </button>
        <div className="flex flex-col min-w-0">
          <h1 className="font-title text-title-md text-light-on-surface leading-none truncate">
            {title}
          </h1>
          {subtitle && (
            <p className="font-label text-label-sm text-light-on-surface-variant mt-0.5 truncate">
              {subtitle}
            </p>
          )}
        </div>
      </div>

      {rightSlot}
    </header>
  );
}

export function AuthShell({
  children,
  footer,
}: {
  children: React.ReactNode;
  footer?: React.ReactNode;
}) {
  const { toastMessage } = useApp();

  return (
    <div className="min-h-screen bg-light-background text-light-on-background">
      <div className="min-h-screen max-w-md mx-auto bg-light-surface flex flex-col justify-between border-x border-light-outline-variant px-page-margin py-gutter-xl">
        {toastMessage && (
          <div
            role="status"
            className="mb-3 bg-success-tint text-on-success-tint rounded-md border-2 border-ink-border px-3.5 py-2.5 flex items-center gap-2"
          >
            <span className="material-symbols-outlined text-[18px] shrink-0" aria-hidden="true">
              check_circle
            </span>
            <span className="font-label text-label-md">{toastMessage}</span>
          </div>
        )}
        {children}
        {footer}
      </div>
    </div>
  );
}
