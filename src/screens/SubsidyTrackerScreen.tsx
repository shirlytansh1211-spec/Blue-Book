import { useState } from 'react';
import { AppShell, ContextualHeader, SharedAppHeader } from '../components/SharedChrome';
import { useApp } from '../context/AppContext';
import { REGIONAL_SUBSIDIES, SOLO_OVERVIEW_SUBSIDIES } from '../data/mockData';
import { TrackerStatus } from '../types';

const REGION_OPTIONS = [
  { key: 'all', label: '全台灣' },
  { key: 'keelung', label: '基隆市' },
  { key: 'taipei', label: '台北市' },
  { key: 'newtaipei', label: '新北市' },
  { key: 'taoyuan', label: '桃園市' },
  { key: 'hsinchu', label: '新竹市' },
  { key: 'taichung', label: '台中市' },
  { key: 'tainan', label: '台南市' },
  { key: 'kaohsiung', label: '高雄市' },
  { key: 'hualien', label: '花蓮縣' },
];

const CONDITION_OPTIONS = [
  { key: 'all', label: '不限條件' },
  { key: 'no-wealth-cap', label: '不排富' },
  { key: 'residency-6m', label: '設籍滿 6 個月' },
  { key: 'residency-10m', label: '設籍滿 10 個月' },
  { key: 'newlywed-rent', label: '伴侶 / 租屋' },
];

export function SubsidyTrackerScreen({ initialMode = 'my' }: { initialMode?: 'my' | 'overview' }) {
  const {
    profile,
    trackedSubsidies,
    soloTrackedSubsidies,
    toggleChecklistDoc,
    addTrackedFromOverview,
    navigate,
  } = useApp();
  const [mode, setMode] = useState<'my' | 'overview'>(initialMode);
  const [statusTab, setStatusTab] = useState<TrackerStatus>('todo');
  const [soloStatusFilter, setSoloStatusFilter] = useState<'all' | TrackerStatus>('all');
  const [soloOvCat, setSoloOvCat] = useState<'all' | 'rent' | 'career' | 'buy'>('all');
  const [filterOpen, setFilterOpen] = useState(false);
  const [regionKey, setRegionKey] = useState('all');
  const [conditionKey, setConditionKey] = useState('all');

  const allChecklistDocs = trackedSubsidies.flatMap((s) => s.checklist ?? []);
  const checkedDocsCount = allChecklistDocs.filter((d) => d.checked).length;
  const totalDocsCount = allChecklistDocs.length || 1;
  const progressPct = Math.round((checkedDocsCount / totalDocsCount) * 100);
  const totalTrackedAmount = 146000;

  const todoList = trackedSubsidies.filter((s) => s.status === 'todo');
  const reviewList = trackedSubsidies.filter((s) => s.status === 'review');
  const doneList = trackedSubsidies.filter((s) => s.status === 'done');

  const visibleTracked = trackedSubsidies.filter((s) => s.status === statusTab);

  const filteredOverview = REGIONAL_SUBSIDIES.filter((card) => {
    const regMatch = regionKey === 'all' || card.regionKey === regionKey || card.regionKey === 'all';
    const condMatch = conditionKey === 'all' || card.conditionKey === conditionKey;
    return regMatch && condMatch;
  });

  const activeRegionLabel = REGION_OPTIONS.find((r) => r.key === regionKey)?.label ?? '全台灣';
  const activeCondLabel = CONDITION_OPTIONS.find((c) => c.key === conditionKey)?.label ?? '不限條件';

  const cardBadgeStyle = (tone: 'red' | 'yellow' | 'blue' | 'success') => {
    if (tone === 'red') return 'bg-mondrian-red text-on-mondrian-red';
    if (tone === 'yellow') return 'bg-mondrian-yellow text-on-mondrian-yellow border border-ink-border';
    if (tone === 'success') return 'bg-success text-on-success';
    return 'bg-mondrian-blue-tint text-on-mondrian-blue-tint';
  };

  if (!profile.partnerBound) {
    const soloTodoCount = soloTrackedSubsidies.filter((s) => s.status === 'todo').length;
    const soloReviewCount = soloTrackedSubsidies.filter((s) => s.status === 'review').length;
    const soloDoneCount = soloTrackedSubsidies.filter((s) => s.status === 'done').length;
    const visibleSoloTracked = soloTrackedSubsidies.filter(
      (s) => soloStatusFilter === 'all' || s.status === soloStatusFilter
    );
    const visibleSoloOverview = SOLO_OVERVIEW_SUBSIDIES.filter(
      (s) => soloOvCat === 'all' || s.category === soloOvCat
    );

    const soloOvBadgeTone = (tone: 'blue' | 'yellow' | 'success', badgeText: string) => {
      if (badgeText.includes('勞動部')) {
        return 'bg-mondrian-yellow text-on-mondrian-yellow border border-ink-border';
      }
      if (tone === 'yellow') {
        return 'bg-mondrian-yellow-tint text-on-mondrian-yellow-tint border border-ink-border';
      }
      if (tone === 'success') {
        return 'bg-success-tint text-on-success-tint';
      }
      return 'bg-mondrian-blue-tint text-on-mondrian-blue-tint';
    };

    return (
      <AppShell
        activeTab="subsidies"
        header={
          mode === 'overview' ? (
            <ContextualHeader
              title="個人補助全臺總覽"
              subtitle="單身租屋 · 職訓進修 · 首購優惠"
              backAriaLabel="返回個人補助清單"
              onBack={() => setMode('my')}
              rightSlot={
                <button
                  type="button"
                  onClick={() => navigate('region-compare')}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-sm bg-mondrian-blue-tint text-on-mondrian-blue-tint border border-ink-border shrink-0 cursor-pointer whitespace-nowrap"
                >
                  <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                    map
                  </span>
                  <span className="font-label text-label-sm">縣市地圖</span>
                </button>
              }
            />
          ) : (
            <SharedAppHeader />
          )
        }
      >
        {/* Mode Switcher */}
        <div className="grid grid-cols-2 border-2 border-ink-border rounded-sm overflow-hidden">
          <button
            type="button"
            onClick={() => setMode('my')}
            aria-current={mode === 'my' ? 'page' : undefined}
            className={`py-2 px-3 border-r-2 border-ink-border text-center cursor-pointer transition-colors duration-100 ${
              mode === 'my'
                ? 'bg-mondrian-blue text-on-mondrian-blue'
                : 'bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low'
            }`}
          >
            <span className="font-label text-label-md">個人追蹤中</span>
          </button>
          <button
            type="button"
            onClick={() => setMode('overview')}
            aria-current={mode === 'overview' ? 'page' : undefined}
            className={`py-2 px-3 text-center cursor-pointer transition-colors duration-100 ${
              mode === 'overview'
                ? 'bg-mondrian-blue text-on-mondrian-blue'
                : 'bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low'
            }`}
          >
            <span className="font-label text-label-md">全臺個人總覽</span>
          </button>
        </div>

        {mode === 'my' ? (
          <>
            {/* Solo Progress Banner */}
            <article className="bg-mondrian-blue text-on-mondrian-blue rounded-md border-2 border-ink-border mondrian-shadow p-4 flex flex-col gap-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="font-label text-label-md opacity-90">個人補助申辦進度</span>
                <span className="font-label text-label-sm bg-mondrian-yellow text-on-mondrian-yellow px-2 py-0.5 rounded-sm border border-ink-border shrink-0">
                  {soloTrackedSubsidies.length} 項進行中
                </span>
              </div>
              <p className="font-headline text-headline-md tabular-nums">首年預估可領 NT$ 53,200</p>
              <p className="font-body text-body-md opacity-90">已自動排除需婚育或配偶設籍之補助項目</p>
            </article>

            {/* Filter Chips */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1">
              {(
                [
                  { key: 'all', label: `全部 (${soloTrackedSubsidies.length})` },
                  { key: 'todo', label: `待申請 (${soloTodoCount})` },
                  { key: 'review', label: `審核中 (${soloReviewCount})` },
                  { key: 'done', label: `已核定 (${soloDoneCount})` },
                ] as const
              ).map((chip) => {
                const active = soloStatusFilter === chip.key;
                return (
                  <button
                    key={chip.key}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSoloStatusFilter(chip.key)}
                    className={`shrink-0 px-3 py-1.5 rounded-sm transition-colors duration-100 cursor-pointer ${
                      active
                        ? 'bg-mondrian-blue text-on-mondrian-blue border-2 border-ink-border'
                        : 'bg-light-surface-container-lowest text-light-on-surface border border-ink-border hover:bg-light-surface-container-low'
                    }`}
                  >
                    <span className="font-label text-label-md">{chip.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Solo Subsidy List */}
            <section aria-label="個人補助項目" className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-md">
              {visibleSoloTracked.map((card) => (
                <article
                  key={card.id}
                  className={`rounded-md border-2 border-ink-border p-4 flex flex-col justify-between gap-2.5 ${
                    card.status === 'done'
                      ? 'bg-success-tint text-on-success-tint'
                      : 'bg-light-surface-container-lowest text-light-on-surface'
                  }`}
                >
                  <div className="flex flex-col gap-2">
                    <header className="flex items-start justify-between gap-2">
                      <div>
                        <span
                          className={`font-label text-label-sm inline-block px-2 py-0.5 rounded-sm mb-1 ${cardBadgeStyle(
                            card.badgeTone
                          )}`}
                        >
                          {card.badgeText}
                        </span>
                        <h2 className="font-title text-title-md">{card.title}</h2>
                      </div>
                      <span
                        className={`font-mono text-mono-md tabular-nums shrink-0 ${
                          card.status === 'done' ? '' : 'text-mondrian-blue'
                        }`}
                      >
                        {card.amountLabel}
                      </span>
                    </header>
                    {card.description && (
                      <p
                        className={`font-body text-body-md ${
                          card.status === 'done' ? '' : 'text-light-on-surface-variant'
                        }`}
                      >
                        {card.description}
                      </p>
                    )}
                  </div>

                  {card.actionLabel && card.actionRoute && (
                    <footer className="pt-2 border-t border-light-outline-variant flex items-center justify-between gap-2">
                      <span className="font-label text-label-sm text-light-on-surface-variant">
                        {card.footerNote}
                      </span>
                      <button
                        type="button"
                        onClick={() => navigate(card.actionRoute!)}
                        className="px-3.5 py-1.5 rounded bg-mondrian-blue text-on-mondrian-blue border border-ink-border hover:bg-light-primary cursor-pointer"
                      >
                        <span className="font-label text-label-md">{card.actionLabel}</span>
                      </button>
                    </footer>
                  )}
                </article>
              ))}
            </section>
          </>
        ) : (
          <>
            {/* Category Chips */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1">
              {(
                [
                  { key: 'all', label: `全部 (${SOLO_OVERVIEW_SUBSIDIES.length})` },
                  { key: 'rent', label: '租屋補貼' },
                  { key: 'career', label: '職訓就業' },
                  { key: 'buy', label: '首購貸款' },
                ] as const
              ).map((chip) => {
                const active = soloOvCat === chip.key;
                return (
                  <button
                    key={chip.key}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSoloOvCat(chip.key)}
                    className={`shrink-0 px-3 py-1.5 rounded-sm transition-colors duration-100 cursor-pointer ${
                      active
                        ? 'bg-mondrian-blue text-on-mondrian-blue border-2 border-ink-border'
                        : 'bg-light-surface-container-lowest text-light-on-surface border border-ink-border hover:bg-light-surface-container-low'
                    }`}
                  >
                    <span className="font-label text-label-md">{chip.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Solo Overview Subsidy Cards */}
            <section aria-label="個人全臺補助目錄" className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-md">
              {visibleSoloOverview.map((card) => (
                <article
                  key={card.id}
                  className="bg-light-surface-container-lowest rounded-md border-2 border-ink-border p-4 flex flex-col justify-between gap-2.5"
                >
                  <div className="flex flex-col gap-2.5">
                    <header className="flex items-start justify-between gap-2">
                      <div>
                        <span
                          className={`font-label text-label-sm inline-block px-2 py-0.5 rounded-sm mb-1 ${soloOvBadgeTone(
                            card.badgeTone,
                            card.badgeText
                          )}`}
                        >
                          {card.badgeText}
                        </span>
                        <h2 className="font-title text-title-md">{card.title}</h2>
                      </div>
                      <span className="font-mono text-mono-md text-mondrian-blue tabular-nums shrink-0">
                        {card.amountLabel}
                      </span>
                    </header>
                    <ul className="list-disc pl-5 flex flex-col gap-1 font-body text-body-md text-light-on-surface-variant">
                      {card.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  </div>

                  {card.actionLabel && card.actionRoute && (
                    <footer className="pt-2 border-t border-light-outline-variant flex items-center justify-between gap-2">
                      <span className="font-label text-label-sm text-light-on-surface-variant">
                        {card.footerNote}
                      </span>
                      <button
                        type="button"
                        onClick={() => navigate(card.actionRoute!)}
                        className="px-3 py-1.5 rounded bg-mondrian-blue text-on-mondrian-blue border border-ink-border hover:bg-light-primary cursor-pointer"
                      >
                        <span className="font-label text-label-sm">{card.actionLabel}</span>
                      </button>
                    </footer>
                  )}
                </article>
              ))}
            </section>
          </>
        )}
      </AppShell>
    );
  }

  return (
    <AppShell
      activeTab="subsidies"
      header={
        <SharedAppHeader
          showFilterBtn={mode === 'overview'}
          filterExpanded={filterOpen}
          onToggleFilter={() => setFilterOpen((prev) => !prev)}
        />
      }
    >
      {/* Collapsible Filter Panel (for 全台總覽 mode) */}
      {mode === 'overview' && filterOpen && (
        <section
          aria-label="地區與申請條件篩選面板"
          className="bg-light-surface-container-lowest rounded-md border-2 border-ink-border mondrian-shadow p-4 flex flex-col gap-4"
        >
          <div className="flex flex-col gap-2">
            <span className="font-label text-label-md text-light-on-surface">選擇地區</span>
            <div className="flex flex-wrap gap-2">
              {REGION_OPTIONS.map((opt) => {
                const active = regionKey === opt.key;
                return (
                  <button
                    key={opt.key}
                    type="button"
                    onClick={() => setRegionKey(opt.key)}
                    className={`px-3 py-1.5 rounded-sm transition-colors duration-100 cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-mondrian-blue text-on-mondrian-blue border-2 border-ink-border'
                        : 'bg-light-surface-container-lowest text-light-on-surface border border-ink-border hover:bg-light-surface-container-low'
                    }`}
                  >
                    <span className="font-label text-label-sm">{opt.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <span className="font-label text-label-md text-light-on-surface">選擇申請條件</span>
            <div className="flex flex-wrap gap-2">
              {CONDITION_OPTIONS.map((opt) => {
                const active = conditionKey === opt.key;
                return (
                  <button
                    key={opt.key}
                    type="button"
                    onClick={() => setConditionKey(opt.key)}
                    className={`px-3 py-1.5 rounded-sm transition-colors duration-100 cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-mondrian-yellow text-on-mondrian-yellow border-2 border-ink-border'
                        : 'bg-light-surface-container-lowest text-light-on-surface border border-ink-border hover:bg-light-surface-container-low'
                    }`}
                  >
                    <span className="font-label text-label-sm">{opt.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex items-center justify-end gap-2 pt-1">
            <button
              type="button"
              onClick={() => setFilterOpen(false)}
              className="px-4 py-2 rounded bg-mondrian-blue text-on-mondrian-blue border-2 border-ink-border cursor-pointer"
            >
              <span className="font-label text-label-md">套用並收合</span>
            </button>
          </div>
        </section>
      )}

      {/* Top 2-Mode Switch: 我的申請 vs 全台總覽 */}
      <div
        role="tablist"
        aria-label="補助檢視模式"
        className="grid grid-cols-2 border-2 border-ink-border rounded bg-light-surface-container-lowest overflow-hidden"
      >
        <button
          type="button"
          role="tab"
          aria-selected={mode === 'my'}
          onClick={() => {
            setMode('my');
            setFilterOpen(false);
          }}
          className={`py-2.5 px-3 border-r-2 border-ink-border inline-flex items-center justify-center gap-1.5 transition-colors duration-100 cursor-pointer whitespace-nowrap ${
            mode === 'my'
              ? 'bg-mondrian-blue text-on-mondrian-blue'
              : 'bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low'
          }`}
        >
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
            fact_check
          </span>
          <span className="font-label text-label-lg">我的申請</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={mode === 'overview'}
          onClick={() => setMode('overview')}
          className={`py-2.5 px-3 inline-flex items-center justify-center gap-1.5 transition-colors duration-100 cursor-pointer whitespace-nowrap ${
            mode === 'overview'
              ? 'bg-mondrian-blue text-on-mondrian-blue'
              : 'bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low'
          }`}
        >
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
            public
          </span>
          <span className="font-label text-label-lg">全台總覽</span>
        </button>
      </div>

      {/* MODE 1: 我的申請 */}
      {mode === 'my' ? (
        <section role="tabpanel" className="flex flex-col gap-gutter-lg">
          {/* Progress Summary Banner */}
          <article className="bg-mondrian-blue text-on-mondrian-blue rounded-md border-2 border-ink-border mondrian-shadow p-4 flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2">
              <h1 className="font-title text-title-lg">我的申請進度</h1>
              <span className="font-mono text-mono-md bg-mondrian-yellow text-on-mondrian-yellow px-2.5 py-0.5 rounded-sm border border-ink-border tabular-nums">
                {progressPct}% 完成
              </span>
            </div>

            <div className="w-full h-3 bg-light-surface-container-lowest border border-ink-border rounded-sm overflow-hidden">
              <div
                className="h-full bg-mondrian-yellow border-r border-ink-border transition-all duration-200"
                style={{ width: `${progressPct}%` }}
              />
            </div>

            <div className="flex items-center justify-between">
              <span className="font-body text-body-md opacity-90">
                已備齊 {checkedDocsCount} / {totalDocsCount} 項必備文件
              </span>
              <span className="font-mono text-mono-md tabular-nums">
                NT$ {totalTrackedAmount.toLocaleString()}
              </span>
            </div>
          </article>

          {/* Status Tabs */}
          <div
            role="tablist"
            aria-label="申請狀態"
            className="grid grid-cols-3 border-2 border-ink-border rounded bg-light-surface-container-lowest overflow-hidden"
          >
            {(
              [
                { key: 'todo', label: `待申請 (${todoList.length})` },
                { key: 'review', label: `審核中 (${reviewList.length})` },
                { key: 'done', label: `已領取 (${doneList.length})` },
              ] as const
            ).map((tab, idx) => {
              const active = statusTab === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setStatusTab(tab.key)}
                  className={`py-2.5 px-2 text-center transition-colors duration-100 cursor-pointer whitespace-nowrap ${
                    idx < 2 ? 'border-r-2 border-ink-border' : ''
                  } ${
                    active
                      ? 'bg-mondrian-blue text-on-mondrian-blue'
                      : 'bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low'
                  }`}
                >
                  <span className="font-label text-label-md">{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Checklist Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-md">
            {visibleTracked.map((card) => (
              <article
                key={card.id}
                className={`rounded-md border-2 border-ink-border p-4 flex flex-col justify-between gap-3 ${
                  card.status === 'done'
                    ? 'bg-success-tint text-on-success-tint'
                    : 'bg-light-surface-container-lowest text-light-on-surface'
                }`}
              >
                <div className="flex flex-col gap-3">
                  <header className="flex items-start justify-between gap-2">
                    <div>
                      <span
                        className={`font-label text-label-sm inline-flex items-center gap-1 px-2 py-0.5 rounded-sm mb-1 ${cardBadgeStyle(
                          card.badgeTone
                        )}`}
                      >
                        {card.badgeTone === 'red' && (
                          <span className="material-symbols-outlined text-[13px]" aria-hidden="true">
                            schedule
                          </span>
                        )}
                        {card.badgeText}
                      </span>
                      <h2 className="font-title text-title-md">{card.title}</h2>
                    </div>
                    <span className="font-mono text-mono-md text-mondrian-blue tabular-nums whitespace-nowrap">
                      {card.amountLabel}
                    </span>
                  </header>

                  {card.checklist && card.checklist.length > 0 && (
                    <div className="flex flex-col gap-2 bg-light-surface-container-low p-3 rounded-sm border border-light-outline-variant">
                      {card.checklist.map((doc) => (
                        <label key={doc.id} className="flex items-center gap-2.5 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={doc.checked}
                            onChange={() => toggleChecklistDoc(card.id, doc.id)}
                            className="w-4 h-4 rounded-sm border-2 border-ink-border text-mondrian-blue focus:ring-mondrian-blue"
                          />
                          <span
                            className={`font-body text-body-md ${
                              doc.checked ? 'line-through text-light-on-surface-variant' : ''
                            }`}
                          >
                            {doc.label}
                          </span>
                        </label>
                      ))}
                    </div>
                  )}

                  {card.description && (
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      {card.description}
                    </p>
                  )}
                </div>

                {card.actionLabel && card.actionRoute && (
                  <footer className="flex items-center justify-between gap-2 pt-2 border-t border-light-outline-variant">
                    <span className="font-label text-label-sm text-light-on-surface-variant">
                      {card.footerNote}
                    </span>
                    <button
                      type="button"
                      onClick={() => navigate(card.actionRoute!)}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded cursor-pointer whitespace-nowrap shrink-0 transition-colors duration-100 ${
                        card.actionRoute === 'subsidy-apply'
                          ? 'bg-mondrian-blue text-on-mondrian-blue border-2 border-ink-border hover:bg-light-primary'
                          : 'bg-light-surface-container-lowest text-light-on-surface border border-ink-border hover:bg-light-surface-container-low'
                      }`}
                    >
                      <span className="font-label text-label-md">{card.actionLabel}</span>
                    </button>
                  </footer>
                )}
              </article>
            ))}
          </div>
        </section>
      ) : (
        /* MODE 2: 全台總覽 */
        <section role="tabpanel" className="flex flex-col gap-gutter-md">
          {/* Active Filter Status Bar */}
          <div className="flex items-center justify-between gap-2 bg-light-surface-container-low px-3 py-2 rounded-sm border border-ink-border">
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="font-label text-label-sm bg-mondrian-blue text-on-mondrian-blue px-2 py-0.5 rounded-sm">
                地區：{activeRegionLabel}
              </span>
              <span className="font-label text-label-sm bg-mondrian-yellow text-on-mondrian-yellow px-2 py-0.5 rounded-sm border border-ink-border">
                條件：{activeCondLabel}
              </span>
            </div>
            <span className="font-mono text-mono-md text-light-on-surface tabular-nums">
              {filteredOverview.length} 筆
            </span>
          </div>

          {filteredOverview.length === 0 ? (
            <div className="bg-light-surface-container-lowest rounded-md border-2 border-ink-border p-6 text-center flex flex-col items-center gap-2">
              <span className="material-symbols-outlined text-[32px] text-light-on-surface-variant">
                filter_alt_off
              </span>
              <p className="font-title text-title-md">沒有符合目前條件的補助項目</p>
              <button
                type="button"
                onClick={() => {
                  setRegionKey('all');
                  setConditionKey('all');
                }}
                className="mt-1 px-4 py-1.5 rounded bg-mondrian-blue text-on-mondrian-blue border border-ink-border cursor-pointer"
              >
                <span className="font-label text-label-md">重設篩選條件</span>
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-md">
              {filteredOverview.map((card) => {
                const alreadyAdded = trackedSubsidies.some((t) => t.overviewId === card.id);
                return (
                  <article
                    key={card.id}
                    className="bg-light-surface-container-lowest rounded-md border-2 border-ink-border p-4 flex flex-col justify-between gap-2"
                  >
                    <div className="flex flex-col gap-2">
                      <header className="flex flex-col gap-1.5">
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-1.5">
                            <span
                              className={`font-label text-label-sm px-2 py-0.5 rounded-sm whitespace-nowrap ${
                                card.regionKey === 'all'
                                  ? 'bg-mondrian-blue text-on-mondrian-blue'
                                  : 'bg-mondrian-yellow text-on-mondrian-yellow border border-ink-border'
                              }`}
                            >
                              {card.regionLabel}
                            </span>
                            <span
                              className={`font-label text-label-sm px-2 py-0.5 rounded-sm whitespace-nowrap ${
                                card.conditionTone === 'red'
                                  ? 'bg-mondrian-red-tint text-on-mondrian-red-tint border border-mondrian-red'
                                  : card.conditionTone === 'success'
                                  ? 'bg-success-tint text-on-success-tint'
                                  : 'bg-light-surface-container-low text-light-on-surface'
                              }`}
                            >
                              {card.conditionLabel}
                            </span>
                          </div>
                          <span className="font-mono text-mono-md text-mondrian-blue tabular-nums whitespace-nowrap">
                            {card.amountLabel}
                          </span>
                        </div>
                        <h2 className="font-title text-title-md">{card.title}</h2>
                      </header>
                      <ul className="font-body text-body-md text-light-on-surface-variant list-disc pl-5 space-y-1">
                        {card.bullets.map((b) => (
                          <li key={b}>{b}</li>
                        ))}
                      </ul>
                    </div>

                    <footer className="pt-2 border-t border-light-outline-variant flex items-center justify-end">
                      <button
                        type="button"
                        onClick={() => {
                          if (alreadyAdded) {
                            setMode('my');
                          } else {
                            addTrackedFromOverview(card.id);
                          }
                        }}
                        className={`inline-flex items-center gap-1 px-3 py-1.5 rounded border border-ink-border transition-colors duration-100 cursor-pointer whitespace-nowrap ${
                          alreadyAdded
                            ? 'bg-mondrian-blue text-on-mondrian-blue'
                            : 'bg-light-surface-container-lowest text-light-on-surface hover:bg-mondrian-yellow-tint'
                        }`}
                      >
                        <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                          {alreadyAdded ? 'check' : 'add'}
                        </span>
                        <span className="font-label text-label-sm">
                          {alreadyAdded ? '已在我的申請' : '加入我的申請'}
                        </span>
                      </button>
                    </footer>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      )}
    </AppShell>
  );
}
