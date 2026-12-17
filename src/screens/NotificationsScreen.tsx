import { useState } from 'react';
import { AppShell, ContextualHeader } from '../components/SharedChrome';
import { useApp } from '../context/AppContext';

const NOTICE_FILTERS = [
  { key: 'all', label: '全部 (4)' },
  { key: 'deadline', label: '即將截止' },
  { key: 'residency', label: '設籍倒數' },
  { key: 'policy', label: '政策新制' },
] as const;

export function NotificationsScreen() {
  const { profile, notifications, markAllNotificationsRead, markNotificationRead, navigate } = useApp();
  const [catFilter, setCatFilter] = useState<'all' | 'deadline' | 'residency' | 'policy'>('all');

  const unreadCount = notifications.filter((n) => n.unread).length;
  const visibleNotices = notifications.filter((n) => catFilter === 'all' || n.category === catFilter);

  const badgeTone = (tone: 'red' | 'yellow' | 'blue' | 'success') => {
    if (tone === 'red') return 'bg-mondrian-red-tint text-on-mondrian-red-tint border border-mondrian-red';
    if (tone === 'yellow') return 'bg-mondrian-yellow text-on-mondrian-yellow border border-ink-border';
    if (tone === 'success') return 'bg-success-tint text-on-success-tint';
    return 'bg-mondrian-blue-tint text-on-mondrian-blue-tint border border-ink-border';
  };

  if (!profile.partnerBound) {
    return (
      <AppShell
        activeTab="home"
        header={
          <ContextualHeader
            title="個人補助提醒"
            subtitle="單身租屋 · 職訓 · 首購進度通知"
            backAriaLabel="返回首頁"
            onBack={() => navigate('home')}
            rightSlot={
              <span className="font-label text-label-sm bg-mondrian-red-tint text-on-mondrian-red-tint px-2 py-0.5 rounded-sm border border-mondrian-red shrink-0">
                2 則未讀
              </span>
            }
          />
        }
      >
        <article
          role="button"
          tabIndex={0}
          onClick={() => navigate('subsidy-apply')}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              navigate('subsidy-apply');
            }
          }}
          className="bg-mondrian-red text-on-mondrian-red rounded-md border-2 border-ink-border mondrian-shadow p-4 flex items-center justify-between gap-3 cursor-pointer hover:opacity-95 transition-opacity"
        >
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-label text-label-sm opacity-90">即將截止提醒</span>
              <span className="font-label text-label-sm bg-mondrian-yellow text-on-mondrian-yellow px-2 py-0.5 rounded-sm border border-ink-border">
                剩餘 14 天
              </span>
            </div>
            <p className="font-title text-title-md">300 億元單身租金補貼</p>
            <p className="font-body text-body-md opacity-90 text-balance">
              請於 12/28 前補齊租賃契約影本並送件。
            </p>
          </div>
          <span className="material-symbols-outlined text-[24px] shrink-0" aria-hidden="true">
            arrow_forward
          </span>
        </article>

        <section aria-label="個人通知列表" className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-md">
          <article className="bg-light-surface-container-lowest rounded-md border-2 border-ink-border p-4 flex flex-col gap-2">
            <header className="flex items-center justify-between gap-2">
              <span className="font-label text-label-sm bg-mondrian-blue-tint text-on-mondrian-blue-tint px-2 py-0.5 rounded-sm border border-ink-border">
                首購預審
              </span>
              <span className="font-label text-label-sm text-light-on-surface-variant">今天 09:30</span>
            </header>
            <h2 className="font-title text-title-md text-light-on-surface">新青安個人所得查調進行中</h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              預計 10 個工作天內核發資格證明。
            </p>
          </article>

          <article className="bg-light-surface-container-lowest rounded-md border-2 border-ink-border p-4 flex flex-col gap-2">
            <header className="flex items-center justify-between gap-2">
              <span className="font-label text-label-sm bg-success-tint text-on-success-tint px-2 py-0.5 rounded-sm">
                入帳通知
              </span>
              <span className="font-label text-label-sm text-light-on-surface-variant">12/10</span>
            </header>
            <h2 className="font-title text-title-md text-light-on-surface">青年職訓獎勵金 $10,000 已撥款</h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              已匯入您的國泰世華個人帳戶。
            </p>
          </article>
        </section>
      </AppShell>
    );
  }

  return (
    <AppShell
      activeTab="home"
      header={
        <ContextualHeader
          title="提醒與通知"
          subtitle={`${unreadCount} 則未讀提醒`}
          backAriaLabel="返回首頁"
          onBack={() => navigate('home')}
          rightSlot={
            <button
              type="button"
              onClick={markAllNotificationsRead}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-sm bg-light-surface-container-low text-light-on-surface border border-ink-border hover:bg-mondrian-yellow-tint transition-colors duration-100 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                done_all
              </span>
              <span className="font-label text-label-sm">全部已讀</span>
            </button>
          }
        />
      }
    >
      {/* Urgent Deadline Summary Banner */}
      <article className="bg-mondrian-red text-on-mondrian-red rounded-md border-2 border-ink-border mondrian-shadow p-4 flex items-center justify-between gap-3">
        <div className="flex flex-col gap-1">
          <span className="font-label text-label-sm bg-mondrian-yellow text-on-mondrian-yellow px-2 py-0.5 rounded-sm border border-ink-border self-start">
            近期優先處理
          </span>
          <p className="font-title text-title-md">2 項補助即將在 14 天內截止</p>
          <p className="font-body text-body-md opacity-90 text-balance">
            建議優先補齊租約檔案，避免影響入帳
          </p>
        </div>
        <span className="material-symbols-outlined text-[28px] shrink-0" aria-hidden="true">
          notifications_active
        </span>
      </article>

      {/* Filter Chips */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {NOTICE_FILTERS.map((f) => {
          const active = catFilter === f.key;
          return (
            <button
              key={f.key}
              type="button"
              aria-pressed={active}
              onClick={() => setCatFilter(f.key)}
              className={`shrink-0 px-3 py-1.5 rounded-sm transition-colors duration-100 cursor-pointer whitespace-nowrap ${
                active
                  ? 'bg-mondrian-blue text-on-mondrian-blue border-2 border-ink-border'
                  : 'bg-light-surface-container-lowest text-light-on-surface border border-ink-border hover:bg-light-surface-container-low'
              }`}
            >
              <span className="font-label text-label-md">{f.label}</span>
            </button>
          );
        })}
      </div>

      {/* Notifications Feed */}
      <section aria-label="通知列表" className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-md">
        {visibleNotices.map((notice) => (
          <article
            key={notice.id}
            onClick={() => markNotificationRead(notice.id)}
            className={`rounded-md p-4 flex flex-col justify-between gap-2.5 cursor-pointer transition-colors duration-100 ${
              notice.unread
                ? 'bg-light-surface-container-lowest border-2 border-ink-border'
                : 'bg-light-surface-container-low border border-ink-border'
            }`}
          >
            <div className="flex flex-col gap-2.5">
              <header className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  {notice.unread && (
                    <span
                      className={`w-2.5 h-2.5 rounded-full shrink-0 ${
                        notice.dotTone === 'red' ? 'bg-mondrian-red' : 'bg-mondrian-blue'
                      }`}
                      aria-label="未讀"
                    />
                  )}
                  <span className={`font-label text-label-sm px-2 py-0.5 rounded-sm ${badgeTone(notice.badgeTone)}`}>
                    {notice.badgeText}
                  </span>
                </div>
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  {notice.timeLabel}
                </span>
              </header>

              <h2 className="font-title text-title-md text-light-on-surface">{notice.title}</h2>

              {notice.bullets && (
                <ul className="font-body text-body-md text-light-on-surface-variant list-disc pl-5 space-y-1">
                  {notice.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              )}

              {notice.body && (
                <p className="font-body text-body-md text-light-on-surface-variant">{notice.body}</p>
              )}
            </div>

            {notice.actionLabel && notice.actionRoute && (
              <footer className="pt-2 border-t border-light-outline-variant flex items-center justify-end">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    markNotificationRead(notice.id);
                    navigate(notice.actionRoute!);
                  }}
                  className={`inline-flex items-center gap-1 px-3 py-1.5 rounded border border-ink-border cursor-pointer whitespace-nowrap ${
                    notice.actionRoute === 'subsidies'
                      ? 'bg-mondrian-blue text-on-mondrian-blue'
                      : 'bg-light-surface-container-lowest text-light-on-surface hover:bg-mondrian-yellow-tint'
                  }`}
                >
                  <span className="font-label text-label-sm">{notice.actionLabel}</span>
                  {notice.actionRoute === 'subsidies' && (
                    <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                      arrow_forward
                    </span>
                  )}
                </button>
              </footer>
            )}
          </article>
        ))}
      </section>
    </AppShell>
  );
}
