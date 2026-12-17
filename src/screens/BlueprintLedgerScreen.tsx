import { useState } from 'react';
import { AppShell, SharedAppHeader } from '../components/SharedChrome';
import { useApp } from '../context/AppContext';

export function BlueprintLedgerScreen() {
  const { ledgerEntries, soloLedgerEntries, profile, navigate } = useApp();
  const [filterKind, setFilterKind] = useState<'all' | 'income' | 'expense'>('all');

  if (!profile.partnerBound) {
    const soloTotalIncome = soloLedgerEntries
      .filter((e) => e.type === 'income')
      .reduce((sum, e) => sum + e.amount, 0);
    const soloTotalExpense = soloLedgerEntries
      .filter((e) => e.type === 'expense')
      .reduce((sum, e) => sum + e.amount, 0);
    const soloBalance = soloTotalIncome - soloTotalExpense;
    const soloSalaryIncome = soloLedgerEntries
      .filter((e) => e.type === 'income' && !e.isSubsidy)
      .reduce((sum, e) => sum + e.amount, 0);
    const soloSubsidyIncome = soloLedgerEntries
      .filter((e) => e.type === 'income' && e.isSubsidy)
      .reduce((sum, e) => sum + e.amount, 0);

    const soloPreviewEntries = soloLedgerEntries.filter((e) => e.isCoreBlueprint);

    const soloTagStyle = (tag: string) => {
      if (tag === '政府補助入帳' || tag === '薪資收入') {
        return 'bg-success-tint text-on-success-tint';
      }
      if (tag === '居住支出') {
        return 'bg-mondrian-blue-tint text-on-mondrian-blue-tint';
      }
      if (tag === '生活採買') {
        return 'bg-mondrian-red-tint text-on-mondrian-red-tint';
      }
      return 'bg-mondrian-yellow-tint text-on-mondrian-yellow-tint';
    };

    return (
      <AppShell activeTab="ledger" header={<SharedAppHeader />}>
        {/* Solo Cashflow Summary */}
        <article className="bg-mondrian-blue text-on-mondrian-blue rounded-md border-2 border-ink-border mondrian-shadow p-4 flex flex-col gap-3">
          <div className="flex items-center justify-between gap-2">
            <span className="font-label text-label-md opacity-90">2026 年 12 月個人賬本</span>
            <span className="font-label text-label-sm bg-mondrian-yellow text-on-mondrian-yellow px-2 py-0.5 rounded-sm border border-ink-border shrink-0">
              未同步伴侶
            </span>
          </div>
          <div>
            <span className="font-label text-label-sm opacity-80">本月個人結餘</span>
            <p className="font-display text-display-lg-mobile tabular-nums">
              NT$ {soloBalance.toLocaleString()}
            </p>
          </div>
          <div className="grid grid-cols-3 gap-2 pt-2 border-t border-light-outline-variant/40">
            <div className="flex flex-col">
              <span className="font-label text-label-sm opacity-80">個人收入</span>
              <span className="font-mono text-mono-md tabular-nums">
                ${soloSalaryIncome.toLocaleString()}
              </span>
            </div>
            <div className="flex flex-col">
              <span className="font-label text-label-sm opacity-80">個人支出</span>
              <span className="font-mono text-mono-md tabular-nums">
                ${soloTotalExpense.toLocaleString()}
              </span>
            </div>
            <div className="flex flex-col">
              <span className="font-label text-label-sm opacity-80">補助入帳</span>
              <span className="font-mono text-mono-md tabular-nums">
                +${soloSubsidyIncome.toLocaleString()}
              </span>
            </div>
          </div>
        </article>

        {/* Transactions Header & Add Entry */}
        <section aria-label="個人近期收支明細" className="flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <h1 className="font-title text-title-md text-light-on-surface">近期個人明細</h1>
              <button
                type="button"
                onClick={() => navigate('ledger-book')}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-sm bg-light-surface-container-low text-mondrian-blue border border-ink-border hover:bg-mondrian-blue-tint transition-colors duration-100 whitespace-nowrap cursor-pointer"
              >
                <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                  receipt_long
                </span>
                <span className="font-label text-label-sm">個人記賬本</span>
              </button>
            </div>
            <button
              type="button"
              onClick={() => navigate('ledger-entry')}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded bg-mondrian-blue text-on-mondrian-blue border-2 border-ink-border cursor-pointer hover:bg-light-primary"
            >
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                add
              </span>
              <span className="font-label text-label-sm">記一筆</span>
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-sm">
            {soloPreviewEntries.map((item) => (
              <article
                key={item.id}
                className="bg-light-surface-container-lowest rounded-md border-2 border-ink-border p-3.5 flex items-center justify-between gap-3"
              >
                <div className="flex flex-col gap-0.5 min-w-0">
                  <span
                    className={`font-label text-label-sm inline-block px-1.5 py-0.5 rounded-sm w-fit ${soloTagStyle(
                      item.categoryTag
                    )}`}
                  >
                    {item.categoryTag}
                  </span>
                  <h2 className="font-title text-title-md truncate">{item.title}</h2>
                  <span className="font-label text-label-sm text-light-on-surface-variant truncate">
                    {item.subtitle}
                  </span>
                </div>
                <span
                  className={`font-mono text-mono-md tabular-nums shrink-0 ${
                    item.type === 'income'
                      ? 'text-success'
                      : item.categoryTag === '居住支出'
                      ? 'text-mondrian-red'
                      : 'text-light-on-surface'
                  }`}
                >
                  {item.type === 'income' ? '+' : '-'}NT$ {item.amount.toLocaleString()}
                </span>
              </article>
            ))}
          </div>
        </section>
      </AppShell>
    );
  }

  const subsidyIncome = ledgerEntries
    .filter((e) => e.type === 'income' && e.isSubsidy)
    .reduce((acc, e) => acc + e.amount, 0);

  const blueprintExpense = ledgerEntries
    .filter((e) => e.type === 'expense' && e.isCoreBlueprint)
    .reduce((acc, e) => acc + e.amount, 0);

  const netBurden = Math.max(0, blueprintExpense - subsidyIncome);
  const offsetPct = blueprintExpense > 0 ? Math.min(100, Math.round((subsidyIncome / blueprintExpense) * 100)) : 0;

  const savingsPct = Math.min(100, Math.round((profile.currentSavings / profile.savingsGoal) * 100));
  const savedWan = (profile.currentSavings / 10000).toFixed(1).replace(/\.0$/, '');
  const goalWan = (profile.savingsGoal / 10000).toFixed(0);

  const blueprintItems = ledgerEntries.filter((e) => e.isCoreBlueprint);
  const visibleItems = blueprintItems.filter((item) => filterKind === 'all' || item.type === filterKind);

  const iconBoxTone = (tone: 'blue' | 'red' | 'yellow' | 'success') => {
    if (tone === 'red') return 'bg-mondrian-red-tint text-on-mondrian-red-tint';
    if (tone === 'yellow') return 'bg-mondrian-yellow-tint text-on-mondrian-yellow-tint';
    if (tone === 'success') return 'bg-success-tint text-on-success-tint';
    return 'bg-mondrian-blue-tint text-on-mondrian-blue-tint';
  };

  return (
    <AppShell activeTab="ledger" header={<SharedAppHeader />}>
      {/* Mondrian Ledger Summary */}
      <section aria-label="本月收支與補助抵銷總覽" className="grid grid-cols-2 lg:grid-cols-4 gap-gutter-md">
        {/* Primary Blue Hero */}
        <article className="col-span-2 bg-mondrian-blue text-on-mondrian-blue rounded-md border-2 border-ink-border mondrian-shadow p-4 flex flex-col gap-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="font-label text-label-md opacity-90">本月實質淨負擔（已扣補助）</span>
            <span className="font-label text-label-sm bg-mondrian-yellow text-on-mondrian-yellow px-2 py-0.5 rounded-sm border border-ink-border whitespace-nowrap">
              2026 年 12 月
            </span>
          </div>
          <p className="font-display text-display-lg-mobile tabular-nums">
            NT$ {netBurden.toLocaleString()}
          </p>
          {/* Stacked Coverage Bar */}
          <div className="w-full h-3 bg-light-surface-container-lowest border border-ink-border rounded-sm overflow-hidden flex">
            <div
              className="h-full bg-mondrian-yellow border-r border-ink-border transition-all duration-200"
              style={{ width: `${offsetPct}%` }}
            />
          </div>
          <p className="font-body text-body-md opacity-90">
            總支出 ${blueprintExpense.toLocaleString()} − 補助抵銷 ${subsidyIncome.toLocaleString()}（減壓 {offsetPct}%）
          </p>
        </article>

        {/* Yellow Block: Subsidy Income */}
        <div className="bg-mondrian-yellow text-on-mondrian-yellow rounded-md border-2 border-ink-border p-3.5 flex flex-col justify-between gap-1.5">
          <div className="flex items-center justify-between">
            <span className="font-label text-label-md">本月補助入帳</span>
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              south_west
            </span>
          </div>
          <div>
            <p className="font-mono text-mono-lg tabular-nums">+${subsidyIncome.toLocaleString()}</p>
            <p className="font-label text-label-sm mt-0.5">租屋補貼 ＋ 育兒津貼</p>
          </div>
        </div>

        {/* Red Block: Savings Goal */}
        <div className="bg-mondrian-red text-on-mondrian-red rounded-md border-2 border-ink-border p-3.5 flex flex-col justify-between gap-1.5">
          <div className="flex items-center justify-between">
            <span className="font-label text-label-md">婚育儲蓄進度</span>
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              savings
            </span>
          </div>
          <div>
            <p className="font-mono text-mono-lg tabular-nums">{savingsPct}%</p>
            <p className="font-label text-label-sm mt-0.5">
              已存 ${savedWan}萬 / {goalWan}萬
            </p>
          </div>
        </div>
      </section>

      {/* Ledger Filter Tabs & Add Button */}
      <section aria-label="賬本明細篩選" className="flex flex-col gap-gutter-md">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <h1 className="font-title text-title-lg text-light-on-surface">伴侶收支明細</h1>
            <button
              type="button"
              onClick={() => navigate('ledger-book')}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-sm bg-light-surface-container-low text-mondrian-blue border border-ink-border hover:bg-mondrian-blue-tint transition-colors duration-100 whitespace-nowrap cursor-pointer"
            >
              <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                receipt_long
              </span>
              <span className="font-label text-label-sm">伴侶記賬本</span>
            </button>
          </div>
          <button
            type="button"
            onClick={() => navigate('ledger-entry')}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded bg-mondrian-blue text-on-mondrian-blue border-2 border-ink-border mondrian-shadow hover:bg-light-primary transition-colors duration-100 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
              add
            </span>
            <span className="font-label text-label-md">記一筆</span>
          </button>
        </div>

        <div
          role="tablist"
          aria-label="收支分類"
          className="grid grid-cols-3 border-2 border-ink-border rounded bg-light-surface-container-lowest overflow-hidden"
        >
          {(
            [
              { key: 'all', label: '全部明細' },
              { key: 'income', label: '補助入帳' },
              { key: 'expense', label: '婚育支出' },
            ] as const
          ).map((tab, idx) => {
            const active = filterKind === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilterKind(tab.key)}
                className={`py-2 px-2 text-center transition-colors duration-100 cursor-pointer whitespace-nowrap ${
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
      </section>

      {/* Ledger Entries */}
      <section aria-label="收支紀錄列表" className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-md">
        {visibleItems.map((item) => (
          <article
            key={item.id}
            className="bg-light-surface-container-lowest rounded-md border-2 border-ink-border p-3.5 flex items-center justify-between gap-3"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div
                className={`w-10 h-10 rounded-sm border border-ink-border flex items-center justify-center shrink-0 ${iconBoxTone(
                  item.tagTone
                )}`}
              >
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  {item.categoryIcon}
                </span>
              </div>
              <div className="min-w-0">
                <span
                  className={`font-label text-label-sm inline-block px-1.5 py-0.5 rounded-sm mb-0.5 ${iconBoxTone(
                    item.tagTone
                  )}`}
                >
                  {item.categoryTag}
                </span>
                <h2 className="font-title text-title-md truncate">{item.title}</h2>
                <p className="font-label text-label-sm text-light-on-surface-variant truncate">
                  {item.subtitle}
                </p>
              </div>
            </div>
            <span
              className={`font-mono text-mono-md tabular-nums whitespace-nowrap shrink-0 ${
                item.type === 'income' ? 'text-success' : 'text-mondrian-red'
              }`}
            >
              {item.type === 'income' ? '+' : '-'}${item.amount.toLocaleString()}
            </span>
          </article>
        ))}
      </section>
    </AppShell>
  );
}
