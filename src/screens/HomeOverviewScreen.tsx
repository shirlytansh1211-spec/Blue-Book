import { useState } from 'react';
import { AppShell, SharedAppHeader } from '../components/SharedChrome';
import { useApp, useEstimatedStageTotal } from '../context/AppContext';
import { HOME_SUBSIDIES, STAGE_CONFIG } from '../data/mockData';
import { LifeStage, SubsidyCategory } from '../types';

export function HomeOverviewScreen() {
  const { profile, setStage, navigate, trackedSubsidies, addTrackedFromOverview } = useApp();
  const [category, setCategory] = useState<SubsidyCategory>('all');
  const stageTotal = useEstimatedStageTotal();

  const stageInfo = STAGE_CONFIG[profile.stage];
  const todoCount = trackedSubsidies.filter((s) => s.status === 'todo').length;
  const eligibleCount = 5 + todoCount;

  const filteredCards = HOME_SUBSIDIES.filter(
    (item) => item.stage === profile.stage && (category === 'all' || item.category === category)
  );

  const stageTabs: { key: LifeStage; label: string }[] = [
    { key: 'newlywed', label: '伴侶規劃' },
    { key: 'pregnant', label: '懷孕待產' },
    { key: 'parent', label: '已有新生兒' },
  ];

  const categoryChips: { key: SubsidyCategory; label: string }[] = [
    { key: 'all', label: '全部' },
    { key: 'birth', label: '生育獎勵' },
    { key: 'housing', label: '租屋成家' },
    { key: 'childcare', label: '育兒托育' },
  ];

  const badgeToneClass = (tone: 'red' | 'blue' | 'yellow') => {
    if (tone === 'red') return 'bg-mondrian-red-tint text-on-mondrian-red-tint border border-mondrian-red';
    if (tone === 'blue') return 'bg-mondrian-blue-tint text-on-mondrian-blue-tint';
    return 'bg-mondrian-yellow-tint text-on-mondrian-yellow-tint border border-ink-border';
  };

  const [soloGoal, setSoloGoal] = useState<'rent' | 'buy' | 'career'>('rent');

  if (!profile.partnerBound) {
    const soloStageMap = {
      rent: {
        total: 'NT$ 53,200',
        sub: '包含中央租金補貼 $43,200 與青年職訓補助 $10,000',
      },
      buy: {
        total: 'NT$ 118,000',
        sub: '包含新青安首購利息補貼與台北購屋利息優惠',
      },
      career: {
        total: 'NT$ 28,000',
        sub: '包含產業新尖兵職訓獎勵與證照考取補助',
      },
    } as const;

    const currentSoloStage = soloStageMap[soloGoal];

    return (
      <AppShell activeTab="home" header={<SharedAppHeader />}>
        {/* Solo Hero Card */}
        <article className="bg-mondrian-blue text-on-mondrian-blue rounded-md border-2 border-ink-border mondrian-shadow p-4 flex flex-col gap-3">
          <div className="flex items-center justify-between gap-2">
            <span className="font-label text-label-md opacity-90">預估首年可領總額（個人）</span>
            <span className="font-label text-label-sm bg-mondrian-yellow text-on-mondrian-yellow px-2 py-0.5 rounded-sm border border-ink-border shrink-0">
              單身青年
            </span>
          </div>
          <div>
            <p className="font-display text-display-lg-mobile tabular-nums">{currentSoloStage.total}</p>
            <p className="font-body text-body-md opacity-90 mt-1">{currentSoloStage.sub}</p>
          </div>
          <div className="pt-2 border-t border-light-outline-variant/40 flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => navigate('relocation-calc')}
              className="font-label text-label-md text-on-mondrian-blue hover:underline inline-flex items-center gap-1 cursor-pointer"
            >
              <span>調整個人試算條件</span>
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                arrow_forward
              </span>
            </button>
            <button
              type="button"
              onClick={() => navigate('partner-bind')}
              className="font-label text-label-sm bg-light-surface-container-lowest text-light-on-surface px-2.5 py-1 rounded-sm border border-ink-border shrink-0 hover:bg-mondrian-yellow-tint cursor-pointer"
            >
              綁定伴侶
            </button>
          </div>
        </article>

        {/* Solo Stage Quick Filter */}
        <section aria-label="個人階段快篩" className="flex flex-col gap-gutter-sm">
          <div className="flex items-center justify-between">
            <h2 className="font-title text-title-md text-light-on-surface">個人目標快篩</h2>
            <span className="font-label text-label-sm text-light-on-surface-variant">點擊即時切換試算</span>
          </div>
          <div className="grid grid-cols-3 border-2 border-ink-border rounded-sm overflow-hidden">
            {(
              [
                { key: 'rent', label: '租屋補貼' },
                { key: 'buy', label: '首購規劃' },
                { key: 'career', label: '職訓進修' },
              ] as const
            ).map((item, idx) => {
              const active = soloGoal === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSoloGoal(item.key)}
                  className={`py-2 px-2 text-center transition-colors duration-100 cursor-pointer ${
                    idx < 2 ? 'border-r-2 border-ink-border' : ''
                  } ${
                    active
                      ? 'bg-mondrian-blue text-on-mondrian-blue'
                      : 'bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low'
                  }`}
                >
                  <span className="font-label text-label-md">{item.label}</span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Recommended Solo Subsidies */}
        <section aria-label="個人適用補助清單" className="flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between">
            <h2 className="font-title text-title-md text-light-on-surface">個人適用補助</h2>
            <button
              type="button"
              onClick={() => navigate('subsidies')}
              className="font-label text-label-sm text-mondrian-blue hover:underline cursor-pointer"
            >
              查看全部
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-md">
            <article className="bg-light-surface-container-lowest rounded-md border-2 border-ink-border p-4 flex flex-col justify-between gap-2.5">
              <div className="flex flex-col gap-2.5">
                <header className="flex items-start justify-between gap-2">
                  <div>
                    <span className="font-label text-label-sm inline-block bg-mondrian-red text-on-mondrian-red px-2 py-0.5 rounded-sm mb-1">
                      剩餘 14 天截止
                    </span>
                    <h3 className="font-title text-title-md">300 億元單身青年租金補貼</h3>
                  </div>
                  <span className="font-mono text-mono-md text-mondrian-blue tabular-nums shrink-0">
                    $3,600/月
                  </span>
                </header>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  年滿 18 歲單身租屋族，{profile.cityName}月均所得 5.7 萬元以下即可申請。
                </p>
              </div>
              <footer className="pt-2 border-t border-light-outline-variant flex items-center justify-between gap-2">
                <span className="font-label text-label-sm text-light-on-surface-variant">單身青年加碼 1.2 倍</span>
                <button
                  type="button"
                  onClick={() => navigate('subsidy-apply')}
                  className="px-3 py-1.5 rounded bg-mondrian-blue text-on-mondrian-blue border border-ink-border hover:bg-light-primary cursor-pointer"
                >
                  <span className="font-label text-label-sm">前往申請</span>
                </button>
              </footer>
            </article>

            <article className="bg-light-surface-container-lowest rounded-md border-2 border-ink-border p-4 flex flex-col justify-between gap-2.5">
              <div className="flex flex-col gap-2.5">
                <header className="flex items-start justify-between gap-2">
                  <div>
                    <span className="font-label text-label-sm inline-block bg-mondrian-yellow text-on-mondrian-yellow px-2 py-0.5 rounded-sm border border-ink-border mb-1">
                      勞動部青年補助
                    </span>
                    <h3 className="font-title text-title-md">青年職前訓練與證照補助</h3>
                  </div>
                  <span className="font-mono text-mono-md text-mondrian-blue tabular-nums shrink-0">
                    $10,000
                  </span>
                </header>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  15–29 歲青年參加數位與永續課程，結訓可領學習獎勵金。
                </p>
              </div>
              <footer className="pt-2 border-t border-light-outline-variant flex items-center justify-between gap-2">
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  免設籍限制 · 全國適用
                </span>
                <button
                  type="button"
                  onClick={() => navigate('subsidies')}
                  className="px-3 py-1.5 rounded bg-light-surface-container-lowest text-light-on-surface border border-ink-border hover:bg-light-surface-container-low cursor-pointer"
                >
                  <span className="font-label text-label-sm">查看條件</span>
                </button>
              </footer>
            </article>
          </div>
        </section>
      </AppShell>
    );
  }

  return (
    <AppShell activeTab="home" header={<SharedAppHeader />}>
      {/* Mondrian Bento Summary */}
      <section aria-label="補助總覽" className="grid grid-cols-2 lg:grid-cols-4 gap-gutter-md">
        {/* Primary Blue Hero Block */}
        <article className="col-span-2 bg-mondrian-blue text-on-mondrian-blue rounded-md border-2 border-ink-border mondrian-shadow p-4 flex flex-col justify-between gap-2">
          <header className="flex items-center justify-between gap-2">
            <span className="font-label text-label-md opacity-90">預估首年可領總額</span>
            <span className="font-label text-label-sm bg-mondrian-yellow text-on-mondrian-yellow px-2 py-0.5 rounded-sm border border-ink-border whitespace-nowrap">
              {stageInfo.heroBadge}
            </span>
          </header>
          <div className="flex items-center justify-between gap-2">
            <p className="font-display text-display-lg-mobile tabular-nums">
              NT$ {stageTotal.toLocaleString()}
            </p>
            <span className="font-label text-label-sm opacity-90 whitespace-nowrap">
              中央 + {profile.cityName}
            </span>
          </div>
          <p className="font-body text-body-md opacity-90">{stageInfo.subtitle}</p>
        </article>

        {/* Secondary Yellow Block */}
        <button
          type="button"
          onClick={() => navigate('subsidies')}
          className="text-left bg-mondrian-yellow text-on-mondrian-yellow rounded-md border-2 border-ink-border p-3.5 flex flex-col justify-between gap-2 hover:bg-mondrian-yellow-tint transition-colors duration-100 cursor-pointer"
        >
          <div className="flex items-center justify-between w-full">
            <span className="font-label text-label-md">符合資格</span>
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              check_circle
            </span>
          </div>
          <div>
            <p className="font-mono text-mono-lg tabular-nums">{eligibleCount} 項</p>
            <p className="font-label text-label-sm mt-0.5">點擊查看申請清單</p>
          </div>
        </button>

        {/* Secondary Red Block */}
        <button
          type="button"
          onClick={() => navigate('subsidies')}
          className="text-left bg-mondrian-red text-on-mondrian-red rounded-md border-2 border-ink-border p-3.5 flex flex-col justify-between gap-2 hover:bg-light-secondary transition-colors duration-100 cursor-pointer"
        >
          <div className="flex items-center justify-between w-full">
            <span className="font-label text-label-md">即將截止</span>
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              schedule
            </span>
          </div>
          <div>
            <p className="font-mono text-mono-lg tabular-nums">2 項</p>
            <p className="font-label text-label-sm mt-0.5">租屋補貼剩 14 天</p>
          </div>
        </button>
      </section>

      {/* Core Feature Buttons (總覽 / 地圖比較 / 搬遷試算) */}
      <section aria-label="核心功能入口" className="grid grid-cols-3 gap-gutter-sm">
        <button
          type="button"
          onClick={() => navigate('subsidy-overview')}
          className="bg-mondrian-blue text-on-mondrian-blue rounded border-2 border-ink-border mondrian-shadow py-3 px-2 flex flex-col items-center justify-center gap-1 text-center hover:bg-light-primary transition-colors duration-100 cursor-pointer"
        >
          <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
            dashboard
          </span>
          <span className="font-label text-label-md whitespace-nowrap">總覽</span>
        </button>

        <button
          type="button"
          onClick={() => navigate('region-compare')}
          className="bg-mondrian-yellow text-on-mondrian-yellow rounded border-2 border-ink-border mondrian-shadow py-3 px-2 flex flex-col items-center justify-center gap-1 text-center hover:bg-mondrian-yellow-tint transition-colors duration-100 cursor-pointer"
        >
          <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
            map
          </span>
          <span className="font-label text-label-md whitespace-nowrap">地圖比較</span>
        </button>

        <button
          type="button"
          onClick={() => navigate('relocation-calc')}
          className="bg-light-surface-container-lowest text-light-on-surface rounded border-2 border-ink-border mondrian-shadow py-3 px-2 flex flex-col items-center justify-center gap-1 text-center hover:bg-mondrian-blue-tint transition-colors duration-100 cursor-pointer"
        >
          <span className="material-symbols-outlined text-[20px] text-mondrian-red" aria-hidden="true">
            calculate
          </span>
          <span className="font-label text-label-md whitespace-nowrap">搬遷試算</span>
        </button>
      </section>

      {/* Quick Filter (補助快篩) */}
      <section aria-label="補助快篩條件" className="flex flex-col gap-gutter-md">
        <div className="flex items-center justify-between">
          <h2 className="font-title text-title-lg text-light-on-surface">補助快篩</h2>
          <button
            type="button"
            onClick={() => navigate('relocation-calc')}
            className="inline-flex items-center gap-1 text-mondrian-blue hover:underline cursor-pointer"
          >
            <span className="font-label text-label-md whitespace-nowrap">試算搬遷差額</span>
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
              arrow_forward
            </span>
          </button>
        </div>

        {/* Stage Segmented Control */}
        <div
          role="tablist"
          aria-label="人生階段"
          className="grid grid-cols-3 border-2 border-ink-border rounded bg-light-surface-container-lowest overflow-hidden"
        >
          {stageTabs.map((tab, idx) => {
            const active = profile.stage === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setStage(tab.key)}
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

        {/* Category Filter Chips */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {categoryChips.map((chip) => {
            const active = category === chip.key;
            return (
              <button
                key={chip.key}
                type="button"
                aria-pressed={active}
                onClick={() => setCategory(chip.key)}
                className={`shrink-0 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-sm transition-colors duration-100 cursor-pointer whitespace-nowrap ${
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
      </section>

      {/* Subsidy Cards List */}
      <section aria-label="可申請補助項目" className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-md">
        {filteredCards.map((item) => {
          const isTracked = item.overviewId
            ? trackedSubsidies.some((t) => t.overviewId === item.overviewId)
            : false;

          return (
            <article
              key={item.id}
              className="bg-light-surface-container-lowest text-light-on-surface rounded-md border-2 border-ink-border p-4 flex flex-col justify-between gap-3"
            >
              <div className="flex flex-col gap-3">
                <header className="flex items-start justify-between gap-3">
                  <div>
                    <span
                      className={`font-label text-label-sm inline-block px-2 py-0.5 rounded-sm mb-1 ${badgeToneClass(
                        item.badgeTone
                      )}`}
                    >
                      {item.badgeText}
                    </span>
                    <h3 className="font-title text-title-md">{item.title}</h3>
                  </div>
                  <span className="font-mono text-mono-md text-mondrian-blue tabular-nums whitespace-nowrap">
                    {item.amountLabel}
                  </span>
                </header>
                <p className="font-body text-body-md text-light-on-surface-variant">{item.description}</p>
              </div>

              <footer className="pt-2.5 border-t border-light-outline-variant flex items-center justify-between gap-2">
                <span
                  className={`font-label text-label-md ${
                    item.footerTone === 'red'
                      ? 'text-mondrian-red'
                      : item.footerTone === 'success'
                      ? 'text-success'
                      : 'text-light-on-surface-variant'
                  }`}
                >
                  {item.footerNote}
                </span>

                {item.primaryActionLabel === '加入申請清單' ? (
                  <button
                    type="button"
                    onClick={() => {
                      if (item.overviewId && !isTracked) {
                        addTrackedFromOverview(item.overviewId);
                      } else {
                        navigate(item.targetRoute);
                      }
                    }}
                    className={`inline-flex items-center gap-1 px-3.5 py-1.5 rounded border border-ink-border whitespace-nowrap shrink-0 transition-colors duration-100 cursor-pointer ${
                      isTracked
                        ? 'bg-mondrian-blue text-on-mondrian-blue hover:bg-light-primary'
                        : 'bg-mondrian-blue text-on-mondrian-blue hover:bg-light-primary'
                    }`}
                  >
                    <span className="font-label text-label-md">
                      {isTracked ? '查看申請清單' : item.primaryActionLabel}
                    </span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => navigate(item.targetRoute)}
                    className={`inline-flex items-center gap-1 px-3.5 py-1.5 rounded border border-ink-border whitespace-nowrap shrink-0 transition-colors duration-100 cursor-pointer ${
                      item.primaryActionLabel === '前往補件'
                        ? 'bg-mondrian-blue text-on-mondrian-blue hover:bg-light-primary'
                        : 'bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low'
                    }`}
                  >
                    <span className="font-label text-label-md">{item.primaryActionLabel}</span>
                  </button>
                )}
              </footer>
            </article>
          );
        })}
      </section>
    </AppShell>
  );
}
