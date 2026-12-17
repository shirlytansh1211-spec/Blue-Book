import { useMemo, useState } from 'react';
import { AppShell, ContextualHeader } from '../components/SharedChrome';
import { useApp } from '../context/AppContext';
import { LedgerEntryItem } from '../types';

export function LedgerBookScreen() {
  const { ledgerEntries, soloLedgerEntries, profile, navigate } = useApp();
  const [filterMode, setFilterMode] = useState<'all' | 'expense' | 'income'>('all');
  const isSolo = !profile.partnerBound;
  const entries = isSolo ? soloLedgerEntries : ledgerEntries;

  const totalIncome = entries
    .filter((e) => e.type === 'income')
    .reduce((sum, e) => sum + e.amount, 0);
  const totalExpense = entries
    .filter((e) => e.type === 'expense')
    .reduce((sum, e) => sum + e.amount, 0);
  const netSurplus = totalIncome - totalExpense;
  const expenseRatio = totalIncome > 0 ? Math.round((totalExpense / totalIncome) * 100) : 0;

  const expenseCount = entries.filter((e) => e.type === 'expense').length;
  const incomeCount = entries.filter((e) => e.type === 'income').length;

  const visibleEntries = useMemo(
    () => entries.filter((e) => filterMode === 'all' || e.type === filterMode),
    [entries, filterMode]
  );

  const groupedEntries = useMemo(() => {
    const groups: { label: string; items: LedgerEntryItem[] }[] = [];
    for (const item of visibleEntries) {
      let existing = groups.find((g) => g.label === item.dateGroupLabel);
      if (!existing) {
        existing = { label: item.dateGroupLabel, items: [] };
        groups.push(existing);
      }
      existing.items.push(item);
    }
    return groups;
  }, [visibleEntries]);

  const toneBadge = (tone: LedgerEntryItem['tagTone']) => {
    if (tone === 'success') return 'bg-success-tint text-on-success-tint border-success';
    if (tone === 'red') return 'bg-mondrian-red-tint text-on-mondrian-red-tint border-mondrian-red';
    if (tone === 'yellow') return 'bg-mondrian-yellow-tint text-on-mondrian-yellow-tint border-ink-border';
    return 'bg-mondrian-blue-tint text-on-mondrian-blue-tint border-ink-border';
  };

  const tagPill = (tone: LedgerEntryItem['tagTone']) => {
    if (tone === 'success') return 'text-on-success-tint bg-success-tint';
    if (tone === 'red') return 'text-on-mondrian-red-tint bg-mondrian-red-tint';
    if (tone === 'yellow') return 'text-on-mondrian-yellow-tint bg-mondrian-yellow-tint';
    return 'text-on-mondrian-blue-tint bg-mondrian-blue-tint';
  };

  return (
    <AppShell
      activeTab="ledger"
      header={
        <ContextualHeader
          title={isSolo ? '個人收支記賬本' : '伴侶收支記賬本'}
          subtitle={isSolo ? '2026 年 12 月 · 支出與收入明細' : '2026 年 12 月 · 雙方共同同步'}
          backAriaLabel="返回藍圖賬本"
          onBack={() => navigate('ledger')}
          rightSlot={
            <button
              type="button"
              onClick={() => navigate('ledger-entry')}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded bg-mondrian-blue text-on-mondrian-blue border-2 border-ink-border shrink-0 hover:bg-light-primary transition-colors duration-100 whitespace-nowrap cursor-pointer"
            >
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                add
              </span>
              <span className="font-label text-label-sm">記一筆</span>
            </button>
          }
        />
      }
    >
      {/* Monthly Income & Expense Split Summary */}
      <section
        aria-label={isSolo ? '本月收支總覽' : '伴侶本月收支總覽'}
        className="bg-light-surface-container-lowest rounded-md border-2 border-ink-border mondrian-shadow p-4 flex flex-col gap-3"
      >
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <span className="material-symbols-outlined text-[18px] text-light-on-surface" aria-hidden="true">
              {isSolo ? 'calendar_month' : 'group'}
            </span>
            <span className="font-title text-title-md text-light-on-surface">
              {isSolo ? '2026 年 12 月' : '伴侶共同賬戶'}
            </span>
          </div>
          <span className="font-label text-label-sm px-2 py-0.5 rounded-sm bg-success-tint text-on-success-tint border border-success tabular-nums">
            淨結餘 {netSurplus >= 0 ? '+' : '-'}NT$ {Math.abs(netSurplus).toLocaleString()}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-gutter-sm">
          {/* Total Income Block */}
          <div className="p-3 rounded-sm bg-mondrian-blue text-on-mondrian-blue border-2 border-ink-border flex flex-col gap-1">
            <div className="flex items-center justify-between gap-1">
              <span className="font-label text-label-sm">{isSolo ? '本月總收入' : '共同總收入'}</span>
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                south_west
              </span>
            </div>
            <p className="font-mono text-mono-lg tabular-nums">${totalIncome.toLocaleString()}</p>
            <span className="font-label text-label-sm">
              {isSolo ? '含薪資與租金補助' : '含雙方薪資與補助'}
            </span>
          </div>

          {/* Total Expense Block */}
          <div className="p-3 rounded-sm bg-mondrian-red text-on-mondrian-red border-2 border-ink-border flex flex-col gap-1">
            <div className="flex items-center justify-between gap-1">
              <span className="font-label text-label-sm">{isSolo ? '本月總支出' : '共同總支出'}</span>
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                north_east
              </span>
            </div>
            <p className="font-mono text-mono-lg tabular-nums">${totalExpense.toLocaleString()}</p>
            <span className="font-label text-label-sm">佔本月收入 {expenseRatio}%</span>
          </div>
        </div>
      </section>

      {/* Filter Tabs */}
      <section
        aria-label={isSolo ? '篩選收支類型' : '篩選伴侶收支類型'}
        className="grid grid-cols-3 border-2 border-ink-border rounded-sm overflow-hidden bg-light-surface-container-lowest"
      >
        {(
          [
            { key: 'all', label: `全部 (${entries.length})` },
            { key: 'expense', label: `支出 (${expenseCount})` },
            { key: 'income', label: `收入 (${incomeCount})` },
          ] as const
        ).map((tab, idx) => {
          const active = filterMode === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              aria-pressed={active}
              onClick={() => setFilterMode(tab.key)}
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
      </section>

      {/* Daily Grouped Ledger List */}
      <section aria-label={isSolo ? '每日收支明細列表' : '伴侶每日收支明細列表'} className="flex flex-col gap-gutter-md">
        {groupedEntries.map((group) => {
          const grpIncome = group.items
            .filter((i) => i.type === 'income')
            .reduce((s, i) => s + i.amount, 0);
          const grpExpense = group.items
            .filter((i) => i.type === 'expense')
            .reduce((s, i) => s + i.amount, 0);

          const summaryParts: string[] = [];
          if (grpIncome > 0) summaryParts.push(`收 +$${grpIncome.toLocaleString()}`);
          if (grpExpense > 0) summaryParts.push(`支 -$${grpExpense.toLocaleString()}`);

          return (
            <div key={group.label} className="flex flex-col gap-gutter-sm">
              <div className="flex items-center justify-between px-0.5">
                <span className="font-label text-label-md text-light-on-surface">{group.label}</span>
                <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
                  {summaryParts.join(' · ')}
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-sm">
                {group.items.map((item) => (
                  <article
                    key={item.id}
                    className="bg-light-surface-container-lowest rounded-md border-2 border-ink-border p-3.5 flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className={`w-10 h-10 rounded-sm border flex items-center justify-center shrink-0 ${toneBadge(
                          item.tagTone
                        )}`}
                      >
                        <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                          {item.categoryIcon}
                        </span>
                      </div>
                      <div className="flex flex-col gap-0.5 min-w-0">
                        <span
                          className={`font-label text-label-sm px-1.5 py-0.5 rounded-sm w-fit ${tagPill(
                            item.tagTone
                          )}`}
                        >
                          {item.categoryTag}
                        </span>
                        <h2 className="font-title text-title-md text-light-on-surface truncate">
                          {item.title}
                        </h2>
                        <span className="font-label text-label-sm text-light-on-surface-variant truncate">
                          {item.subtitle}
                        </span>
                      </div>
                    </div>
                    <span
                      className={`font-mono text-mono-md tabular-nums shrink-0 ${
                        item.type === 'income' ? 'text-success' : 'text-mondrian-red'
                      }`}
                    >
                      {item.type === 'income' ? '+' : '-'}NT$ {item.amount.toLocaleString()}
                    </span>
                  </article>
                ))}
              </div>
            </div>
          );
        })}
      </section>

      {/* Primary Add Entry CTA */}
      <button
        type="button"
        onClick={() => navigate('ledger-entry')}
        className="w-full py-3 px-4 rounded bg-mondrian-blue text-on-mondrian-blue border-2 border-ink-border mondrian-shadow flex items-center justify-center gap-2 hover:bg-light-primary transition-colors duration-100 cursor-pointer"
      >
        <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
          add_circle
        </span>
        <span className="font-label text-label-lg">
          {isSolo ? '記一筆支出或收入' : '記一筆伴侶支出或收入'}
        </span>
      </button>
    </AppShell>
  );
}
