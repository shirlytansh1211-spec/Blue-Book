import { useState } from 'react';
import { AppShell, ContextualHeader } from '../components/SharedChrome';
import { useApp } from '../context/AppContext';
import { PARTNER_HOSPITALS } from '../data/mockData';

const DISTRICTS = [
  { key: 'all', label: '全部 (5)' },
  { key: '中正區', label: '中正區 (2)' },
  { key: '大安區', label: '大安區 (1)' },
  { key: '信義區', label: '信義區 (1)' },
  { key: '中山區', label: '中山區 (1)' },
];

export function PartnerHospitalsScreen() {
  const { navigate, bookHospital, bookedHospitals } = useApp();
  const [district, setDistrict] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [lastBooked, setLastBooked] = useState<string | null>(null);

  const query = searchQuery.trim().toLowerCase();
  const visibleHospitals = PARTNER_HOSPITALS.filter((h) => {
    const distMatch = district === 'all' || h.district === district;
    const textMatch =
      !query ||
      h.name.toLowerCase().includes(query) ||
      h.address.toLowerCase().includes(query) ||
      h.tag.toLowerCase().includes(query) ||
      h.note.toLowerCase().includes(query);
    return distMatch && textMatch;
  });

  const handleBook = (name: string) => {
    bookHospital(name);
    setLastBooked(name);
  };

  return (
    <AppShell
      activeTab="subsidies"
      header={
        <ContextualHeader
          title="特約醫療院所"
          subtitle="婚後孕前健檢 · 台北市"
          backAriaLabel="返回補助清單"
          onBack={() => navigate('subsidies')}
          rightSlot={
            <span className="font-label text-label-sm bg-mondrian-blue-tint text-on-mondrian-blue-tint px-2.5 py-1 rounded-sm border border-ink-border shrink-0">
              共 5 家
            </span>
          }
        />
      }
    >
      {/* Subsidy Info Hero */}
      <article className="bg-mondrian-blue text-on-mondrian-blue rounded-md border-2 border-ink-border mondrian-shadow p-4 flex flex-col gap-2.5">
        <div className="flex items-center justify-between gap-2">
          <span className="font-label text-label-md opacity-90">台北市婚後孕前健康檢查</span>
          <span className="font-label text-label-sm bg-mondrian-yellow text-on-mondrian-yellow px-2 py-0.5 rounded-sm border border-ink-border shrink-0">
            最高補助 $2,250
          </span>
        </div>
        <p className="font-headline text-headline-md">免掛號費特約院所清單</p>
        <p className="font-body text-body-md opacity-90">
          攜帶夫妻雙方身分證、健保卡與戶口名簿即可預約
        </p>
      </article>

      {/* Search & District Filters */}
      <section aria-label="搜尋與行政區篩選" className="flex flex-col gap-gutter-sm">
        <div className="relative flex items-center">
          <span
            className="material-symbols-outlined text-[18px] text-light-on-surface-variant absolute left-3 pointer-events-none"
            aria-hidden="true"
          >
            search
          </span>
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="搜尋醫院名稱、路名或檢查項目"
            aria-label="搜尋醫院名稱、路名或檢查項目"
            className="w-full pl-9 pr-3 py-2 rounded-sm border-2 border-ink-border bg-light-surface-container-lowest font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:ring-mondrian-blue focus:border-mondrian-blue"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {DISTRICTS.map((d) => {
            const active = district === d.key;
            return (
              <button
                key={d.key}
                type="button"
                aria-pressed={active}
                onClick={() => setDistrict(d.key)}
                className={`shrink-0 px-3 py-1.5 rounded-sm transition-colors duration-100 cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-mondrian-blue text-on-mondrian-blue border-2 border-ink-border'
                    : 'bg-light-surface-container-lowest text-light-on-surface border border-ink-border hover:bg-light-surface-container-low'
                }`}
              >
                <span className="font-label text-label-md">{d.label}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Inline Booking Feedback */}
      {lastBooked && (
        <div
          role="status"
          className="bg-success-tint text-on-success-tint rounded-md border-2 border-ink-border px-3.5 py-2.5 flex items-center gap-2"
        >
          <span className="material-symbols-outlined text-[18px] shrink-0" aria-hidden="true">
            event_available
          </span>
          <span className="font-label text-label-md">
            已選擇「{lastBooked}」，請攜帶身分證與健保卡前往預約
          </span>
        </div>
      )}

      {/* Hospital List */}
      <section aria-label="特約醫院清單" className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-md">
        {visibleHospitals.map((h) => {
          const isBooked = bookedHospitals.includes(h.name);
          return (
            <article
              key={h.id}
              className="bg-light-surface-container-lowest rounded-md border-2 border-ink-border p-4 flex flex-col justify-between gap-3"
            >
              <div className="flex flex-col gap-3">
                <header className="flex items-start justify-between gap-2">
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-1.5">
                      <span className="font-label text-label-sm bg-mondrian-blue-tint text-on-mondrian-blue-tint px-2 py-0.5 rounded-sm border border-ink-border">
                        {h.district}
                      </span>
                      <span
                        className={`font-label text-label-sm px-2 py-0.5 rounded-sm ${
                          h.tagTone === 'yellow'
                            ? 'bg-mondrian-yellow-tint text-on-mondrian-yellow-tint border border-ink-border'
                            : 'bg-success-tint text-on-success-tint'
                        }`}
                      >
                        {h.tag}
                      </span>
                    </div>
                    <h2 className="font-title text-title-md text-light-on-surface">{h.name}</h2>
                  </div>
                </header>

                <div className="flex flex-col gap-1 text-light-on-surface-variant">
                  <div className="flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-[16px] shrink-0" aria-hidden="true">
                      location_on
                    </span>
                    <span className="font-body text-body-md">{h.address}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-[16px] shrink-0" aria-hidden="true">
                      call
                    </span>
                    <span className="font-mono text-mono-md tabular-nums">{h.phone}</span>
                  </div>
                </div>
              </div>

              <footer className="pt-2 border-t border-light-outline-variant flex items-center justify-between gap-2">
                <span className="font-label text-label-sm text-light-on-surface-variant">{h.note}</span>
                <button
                  type="button"
                  onClick={() => handleBook(h.name)}
                  className={`inline-flex items-center gap-1 px-3 py-1.5 rounded border border-ink-border shrink-0 whitespace-nowrap cursor-pointer transition-colors duration-100 ${
                    isBooked
                      ? 'bg-success text-on-success'
                      : 'bg-mondrian-blue text-on-mondrian-blue hover:bg-light-primary'
                  }`}
                >
                  <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                    {isBooked ? 'check' : 'calendar_month'}
                  </span>
                  <span className="font-label text-label-sm">
                    {isBooked ? '已預約' : '預約健檢'}
                  </span>
                </button>
              </footer>
            </article>
          );
        })}
      </section>
    </AppShell>
  );
}
