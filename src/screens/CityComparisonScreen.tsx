import { useState } from 'react';
import { AppShell, ContextualHeader, SharedAppHeader } from '../components/SharedChrome';
import { useApp } from '../context/AppContext';
import { getCityDetail, TAIWAN_CITIES_22, TAIWAN_CITY_OPTIONS } from '../data/mockData';

function getComparisonMetrics(cityKey: string) {
  const detail = getCityDetail(cityKey);
  const firstYearTotalMap: Record<string, number> = {
    taipei: 146000,
    newtaipei: 138000,
    taoyuan: 168000,
    hsinchu: 152000,
    taichung: 134000,
    kaohsiung: 144000,
  };
  const rentSubDisplayMap: Record<string, string> = {
    taipei: '$6,500/月',
    newtaipei: '$5,000/月',
    taoyuan: '$5,200/月',
    hsinchu: '$5,000/月',
    taichung: '$4,000/月',
    kaohsiung: '$4,000/月',
  };
  const transitDisplayMap: Record<string, string> = {
    taipei: '$8,000',
    newtaipei: '$4,000',
    taoyuan: '$9,000',
    hsinchu: '$6,000',
    taichung: '$6,000',
    kaohsiung: '$14,000',
  };

  const totalNum = firstYearTotalMap[detail.key] ?? 126000;
  return {
    name: detail.name,
    totalNum,
    total: `$${totalNum.toLocaleString()}`,
    birth: `$${detail.firstBirthBonus.toLocaleString()}`,
    residency: detail.residencyMonths === 12 ? '滿 1 年' : `滿 ${detail.residencyMonths} 個月`,
    rentSub: rentSubDisplayMap[detail.key] ?? `$${detail.rentSubsidyMonthly.toLocaleString()}/月`,
    transit: transitDisplayMap[detail.key] ?? `$${detail.pregnancyTransitBonus.toLocaleString()}`,
    marketRentNum: detail.marketRentMonthly,
    marketRent: `$${detail.marketRentMonthly.toLocaleString()}`,
    notes: detail.notes,
  };
}

function getSoloCityMetrics(city: string) {
  const rentSubMap: Record<string, string> = {
    台北市: '$3,600/月',
    新北市: '$4,000/月',
    桃園市: '$3,600/月',
  };
  const employmentMap: Record<string, string> = {
    桃園市: '$12,000',
  };
  const studioRentMap: Record<string, string> = {
    台北市: '$16,500',
    新北市: '$12,000',
    桃園市: '$10,500',
  };

  return {
    rentSub: rentSubMap[city] ?? '$2,880/月',
    employment: employmentMap[city] ?? '$10,000',
    studioRent: studioRentMap[city] ?? '$11,000',
    residency: '免設籍',
  };
}

export function CityComparisonScreen() {
  const { profile, setRelocationPair, navigate } = useApp();
  const [cityAKey, setCityAKey] = useState('taipei');
  const [cityBKey, setCityBKey] = useState('taoyuan');
  const [soloFromCity, setSoloFromCity] = useState('台北市');
  const [soloToCity, setSoloToCity] = useState('新北市');

  if (!profile.partnerBound) {
    const soloA = getSoloCityMetrics(soloFromCity);
    const soloB = getSoloCityMetrics(soloToCity);

    return (
      <AppShell
        activeTab="home"
        header={
          <ContextualHeader
            title="縣市個人補助比較"
            subtitle="單身租屋 · 就業獎勵 · 通勤成本"
            backAriaLabel="返回個人補助分布"
            onBack={() => navigate('region-compare')}
            rightSlot={
              <span className="font-label text-label-sm bg-mondrian-yellow text-on-mondrian-yellow px-2 py-0.5 rounded-sm border border-ink-border shrink-0">
                個人模式
              </span>
            }
          />
        }
      >
        <section
          aria-label="選擇比較縣市"
          className="bg-light-surface-container-lowest rounded-md border-2 border-ink-border mondrian-shadow p-4 flex flex-col gap-3"
        >
          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1">
              <label htmlFor="solo-city-a" className="font-label text-label-sm text-mondrian-blue">
                目前居住
              </label>
              <select
                id="solo-city-a"
                value={soloFromCity}
                onChange={(e) => setSoloFromCity(e.target.value)}
                className="w-full rounded-sm border-2 border-ink-border bg-mondrian-blue-tint text-on-mondrian-blue-tint font-label text-label-md py-2 px-2"
              >
                {TAIWAN_CITIES_22.map((city) => (
                  <option key={city} value={city}>
                    {city}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor="solo-city-b" className="font-label text-label-sm text-light-on-surface">
                搬遷目標
              </label>
              <select
                id="solo-city-b"
                value={soloToCity}
                onChange={(e) => setSoloToCity(e.target.value)}
                className="w-full rounded-sm border-2 border-ink-border bg-mondrian-yellow-tint text-on-mondrian-yellow-tint font-label text-label-md py-2 px-2"
              >
                {TAIWAN_CITIES_22.map((city) => (
                  <option key={city} value={city}>
                    {city}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </section>

        <section
          aria-label="個人補助與生活成本比較表"
          className="bg-light-surface-container-lowest rounded-md border-2 border-ink-border overflow-hidden"
        >
          <div className="grid grid-cols-3 bg-mondrian-blue text-on-mondrian-blue border-b-2 border-ink-border">
            <div className="p-3 border-r border-ink-border">
              <span className="font-label text-label-md">項目</span>
            </div>
            <div className="p-3 border-r border-ink-border text-center">
              <span className="font-label text-label-md">{soloFromCity}</span>
            </div>
            <div className="p-3 text-center bg-mondrian-yellow text-on-mondrian-yellow">
              <span className="font-label text-label-md">{soloToCity}</span>
            </div>
          </div>

          <div className="grid grid-cols-3 border-b border-light-outline-variant items-center">
            <div className="p-3 border-r border-light-outline-variant">
              <span className="font-label text-label-md">單身租金補貼</span>
            </div>
            <div className="p-3 border-r border-light-outline-variant text-center">
              <span className="font-mono text-mono-md tabular-nums">{soloA.rentSub}</span>
            </div>
            <div className="p-3 text-center bg-mondrian-yellow-tint">
              <span className="font-mono text-mono-md tabular-nums">{soloB.rentSub}</span>
            </div>
          </div>

          <div className="grid grid-cols-3 border-b border-light-outline-variant items-center">
            <div className="p-3 border-r border-light-outline-variant">
              <span className="font-label text-label-md">青年就業獎勵</span>
            </div>
            <div className="p-3 border-r border-light-outline-variant text-center">
              <span className="font-mono text-mono-md tabular-nums">{soloA.employment}</span>
            </div>
            <div className="p-3 text-center">
              <span className="font-mono text-mono-md tabular-nums">{soloB.employment}</span>
            </div>
          </div>

          <div className="grid grid-cols-3 border-b border-light-outline-variant items-center">
            <div className="p-3 border-r border-light-outline-variant">
              <span className="font-label text-label-md">單房平均月租</span>
            </div>
            <div className="p-3 border-r border-light-outline-variant text-center">
              <span className="font-mono text-mono-md tabular-nums">{soloA.studioRent}</span>
            </div>
            <div className="p-3 text-center bg-mondrian-yellow-tint">
              <span className="font-mono text-mono-md tabular-nums">{soloB.studioRent}</span>
            </div>
          </div>

          <div className="grid grid-cols-3 items-center">
            <div className="p-3 border-r border-light-outline-variant">
              <span className="font-label text-label-md">設籍門檻</span>
            </div>
            <div className="p-3 border-r border-light-outline-variant text-center">
              <span className="font-label text-label-md text-success">{soloA.residency}</span>
            </div>
            <div className="p-3 text-center">
              <span className="font-label text-label-md text-success">{soloB.residency}</span>
            </div>
          </div>
        </section>

        <button
          type="button"
          onClick={() => navigate('relocation-calc')}
          className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded bg-mondrian-blue text-on-mondrian-blue border-2 border-ink-border mondrian-shadow hover:bg-light-primary transition-colors duration-100 cursor-pointer"
        >
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
            calculate
          </span>
          <span className="font-label text-label-lg">前往個人補助試算</span>
        </button>
      </AppShell>
    );
  }

  const a = getComparisonMetrics(cityAKey);
  const b = getComparisonMetrics(cityBKey);

  const netA = a.totalNum - a.marketRentNum * 12;
  const netB = b.totalNum - b.marketRentNum * 12;
  const diff = Math.abs(netB - netA);

  const summaryHeadline =
    netB > netA
      ? `${b.name}每年多省 NT$ ${diff.toLocaleString()}`
      : netA > netB
      ? `${a.name}每年多省 NT$ ${diff.toLocaleString()}`
      : '兩縣市首年綜合支出相當';

  const handleSwap = () => {
    setCityAKey(cityBKey);
    setCityBKey(cityAKey);
  };

  return (
    <AppShell activeTab="home" header={<SharedAppHeader />}>
      {/* View Switch Tabs */}
      <div role="tablist" aria-label="檢視模式" className="grid grid-cols-2 border-2 border-ink-border rounded bg-light-surface-container-lowest overflow-hidden">
        <button
          type="button"
          role="tab"
          aria-selected="false"
          onClick={() => navigate('region-compare')}
          className="py-2.5 px-3 bg-light-surface-container-lowest text-light-on-surface border-r-2 border-ink-border inline-flex items-center justify-center gap-1.5 hover:bg-light-surface-container-low cursor-pointer"
        >
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
            map
          </span>
          <span className="font-label text-label-lg">全台地圖</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected="true"
          className="py-2.5 px-3 bg-mondrian-blue text-on-mondrian-blue inline-flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
            compare_arrows
          </span>
          <span className="font-label text-label-lg">縣市比較</span>
        </button>
      </div>

      {/* Dual City Picker */}
      <section
        aria-label="選擇比較縣市"
        className="bg-light-surface-container-lowest rounded-md border-2 border-ink-border mondrian-shadow p-4 flex flex-col gap-3"
      >
        <div className="flex items-center justify-between gap-2">
          <h1 className="font-title text-title-md text-light-on-surface">自選兩縣市並排對照</h1>
          <span className="font-label text-label-sm text-light-on-surface-variant">即時試算差異</span>
        </div>

        <div className="grid grid-cols-[1fr_auto_1fr] items-end gap-2">
          <div className="flex flex-col gap-1">
            <label htmlFor="city-a-select" className="font-label text-label-sm text-mondrian-blue">
              縣市 A（基準）
            </label>
            <select
              id="city-a-select"
              value={cityAKey}
              onChange={(e) => setCityAKey(e.target.value)}
              className="w-full rounded-sm border-2 border-ink-border bg-mondrian-blue-tint text-on-mondrian-blue-tint font-label text-label-md py-2 px-2"
            >
              {TAIWAN_CITY_OPTIONS.map((opt) => (
                <option key={opt.key} value={opt.key}>
                  {opt.name}
                </option>
              ))}
            </select>
          </div>

          <button
            type="button"
            onClick={handleSwap}
            aria-label="互換比較縣市"
            className="w-9 h-9 rounded-sm bg-light-surface-container-low text-light-on-surface border-2 border-ink-border flex items-center justify-center hover:bg-mondrian-yellow-tint transition-colors duration-100 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              swap_horiz
            </span>
          </button>

          <div className="flex flex-col gap-1">
            <label htmlFor="city-b-select" className="font-label text-label-sm text-light-on-surface">
              縣市 B（目標）
            </label>
            <select
              id="city-b-select"
              value={cityBKey}
              onChange={(e) => setCityBKey(e.target.value)}
              className="w-full rounded-sm border-2 border-ink-border bg-mondrian-yellow-tint text-on-mondrian-yellow-tint font-label text-label-md py-2 px-2"
            >
              {TAIWAN_CITY_OPTIONS.map((opt) => (
                <option key={opt.key} value={opt.key}>
                  {opt.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Summary Difference Banner */}
        <div className="bg-mondrian-yellow text-on-mondrian-yellow rounded-sm border-2 border-ink-border p-3 flex items-center justify-between gap-2">
          <div className="flex flex-col">
            <span className="font-label text-label-sm">首年補助＋房租綜合優勢</span>
            <p className="font-title text-title-md">{summaryHeadline}</p>
          </div>
          <span className="material-symbols-outlined text-[24px] shrink-0" aria-hidden="true">
            trending_up
          </span>
        </div>
      </section>

      {/* Side-by-Side Comparison Table */}
      <section
        aria-label="補助與生活成本比較表"
        className="bg-light-surface-container-lowest rounded-md border-2 border-ink-border overflow-hidden"
      >
        <div className="grid grid-cols-3 bg-mondrian-blue text-on-mondrian-blue border-b-2 border-ink-border">
          <div className="p-3 border-r border-ink-border">
            <span className="font-label text-label-md">比較項目</span>
          </div>
          <div className="p-3 border-r border-ink-border text-center">
            <span className="font-label text-label-md">{a.name}</span>
          </div>
          <div className="p-3 text-center bg-mondrian-yellow text-on-mondrian-yellow">
            <span className="font-label text-label-md">{b.name}</span>
          </div>
        </div>

        <div className="grid grid-cols-3 border-b border-light-outline-variant items-center">
          <div className="p-3 border-r border-light-outline-variant">
            <span className="font-label text-label-md">首年補助總額</span>
          </div>
          <div className="p-3 border-r border-light-outline-variant text-center">
            <span className="font-mono text-mono-md tabular-nums">{a.total}</span>
          </div>
          <div className="p-3 text-center bg-mondrian-yellow-tint">
            <span className="font-mono text-mono-md tabular-nums">{b.total}</span>
          </div>
        </div>

        <div className="grid grid-cols-3 border-b border-light-outline-variant items-center">
          <div className="p-3 border-r border-light-outline-variant">
            <span className="font-label text-label-md">第一胎生育金</span>
          </div>
          <div className="p-3 border-r border-light-outline-variant text-center">
            <span className="font-mono text-mono-md tabular-nums">{a.birth}</span>
          </div>
          <div className="p-3 text-center">
            <span className="font-mono text-mono-md tabular-nums">{b.birth}</span>
          </div>
        </div>

        <div className="grid grid-cols-3 border-b border-light-outline-variant items-center">
          <div className="p-3 border-r border-light-outline-variant">
            <span className="font-label text-label-md">設籍門檻</span>
          </div>
          <div className="p-3 border-r border-light-outline-variant text-center">
            <span className="font-body text-body-md">{a.residency}</span>
          </div>
          <div className="p-3 text-center bg-mondrian-yellow-tint">
            <span className="font-body text-body-md">{b.residency}</span>
          </div>
        </div>

        <div className="grid grid-cols-3 border-b border-light-outline-variant items-center">
          <div className="p-3 border-r border-light-outline-variant">
            <span className="font-label text-label-md">伴侶租屋補貼</span>
          </div>
          <div className="p-3 border-r border-light-outline-variant text-center">
            <span className="font-mono text-mono-md tabular-nums">{a.rentSub}</span>
          </div>
          <div className="p-3 text-center">
            <span className="font-mono text-mono-md tabular-nums">{b.rentSub}</span>
          </div>
        </div>

        <div className="grid grid-cols-3 border-b border-light-outline-variant items-center">
          <div className="p-3 border-r border-light-outline-variant">
            <span className="font-label text-label-md">產檢／乘車金</span>
          </div>
          <div className="p-3 border-r border-light-outline-variant text-center">
            <span className="font-mono text-mono-md tabular-nums">{a.transit}</span>
          </div>
          <div className="p-3 text-center bg-mondrian-yellow-tint">
            <span className="font-mono text-mono-md tabular-nums">{b.transit}</span>
          </div>
        </div>

        <div className="grid grid-cols-3 items-center">
          <div className="p-3 border-r border-light-outline-variant">
            <span className="font-label text-label-md">平均兩房月租</span>
          </div>
          <div className="p-3 border-r border-light-outline-variant text-center text-mondrian-red">
            <span className="font-mono text-mono-md tabular-nums">{a.marketRent}</span>
          </div>
          <div className="p-3 text-center text-success">
            <span className="font-mono text-mono-md tabular-nums">{b.marketRent}</span>
          </div>
        </div>
      </section>

      {/* Key Highlights Comparison */}
      <section aria-label="兩縣市特色福利重點" className="grid grid-cols-2 gap-gutter-md">
        <article className="bg-light-surface-container-lowest rounded-md border-2 border-ink-border p-3 flex flex-col gap-2">
          <span className="font-label text-label-sm bg-mondrian-blue text-on-mondrian-blue px-2 py-0.5 rounded-sm self-start">
            {a.name}重點
          </span>
          <ul className="font-body text-body-md text-light-on-surface-variant list-disc pl-4 space-y-1">
            {a.notes.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
        </article>

        <article className="bg-light-surface-container-lowest rounded-md border-2 border-ink-border p-3 flex flex-col gap-2">
          <span className="font-label text-label-sm bg-mondrian-yellow text-on-mondrian-yellow px-2 py-0.5 rounded-sm border border-ink-border self-start">
            {b.name}重點
          </span>
          <ul className="font-body text-body-md text-light-on-surface-variant list-disc pl-4 space-y-1">
            {b.notes.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
        </article>
      </section>

      {/* Primary CTA */}
      <button
        type="button"
        onClick={() => {
          setRelocationPair(cityAKey, cityBKey);
          navigate('relocation-calc');
        }}
        className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded bg-mondrian-blue text-on-mondrian-blue border-2 border-ink-border mondrian-shadow hover:bg-light-primary transition-colors duration-100 cursor-pointer"
      >
        <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
          calculate
        </span>
        <span className="font-label text-label-lg">帶入兩縣市進行搬遷試算</span>
      </button>
    </AppShell>
  );
}
