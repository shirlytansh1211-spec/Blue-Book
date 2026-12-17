import { useEffect, useState } from 'react';
import { AppShell, ContextualHeader, SharedAppHeader } from '../components/SharedChrome';
import { useApp } from '../context/AppContext';
import { getCityDetail, TAIWAN_CITIES_22, TAIWAN_CITY_OPTIONS } from '../data/mockData';

export function RelocationCalcScreen() {
  const { profile, relocationPair, setCity, updateProfile, navigate, showToast } = useApp();
  const [fromKey, setFromKey] = useState<string>(relocationPair.fromKey || 'taipei');
  const [toKey, setToKey] = useState<string>(relocationPair.toKey || 'taoyuan');
  const [housingPlan, setHousingPlan] = useState<'rent' | 'buy'>('rent');
  const [incomeLevel, setIncomeLevel] = useState<'under120' | '120to180'>('under120');

  const [soloCity, setSoloCity] = useState<string>('新北市');
  const [soloIncome, setSoloIncome] = useState<'low' | 'mid' | 'high'>('low');
  const [soloHousing, setSoloHousing] = useState<'rent' | 'buy'>('rent');

  useEffect(() => {
    setFromKey(relocationPair.fromKey);
    setToKey(relocationPair.toKey);
  }, [relocationPair.fromKey, relocationPair.toKey]);

  if (!profile.partnerBound) {
    const rentMap: Record<string, number> = {
      新北市: 58000,
      台北市: 53200,
      桃園市: 55200,
      台中市: 48400,
    };

    const soloTotal =
      soloHousing === 'buy'
        ? 118000
        : soloIncome === 'high'
        ? 10000
        : rentMap[soloCity] ?? 53200;

    const soloDiffCopy =
      soloHousing === 'buy'
        ? '包含新青安首購利息補貼與貸款成數優惠'
        : soloIncome === 'high'
        ? '超過租金補貼所得門檻 · 可申請青年職訓補助'
        : soloCity === '新北市'
        ? '較目前台北市多領 $4,800/年 · 無需設籍門檻'
        : '包含單身租金補貼 1.2 倍加碼與職訓獎勵';

    const handleApplySolo = () => {
      const matched = TAIWAN_CITY_OPTIONS.find((opt) => opt.name === soloCity);
      updateProfile({
        cityKey: matched?.key ?? profile.cityKey,
        cityName: soloCity,
        housingStatus: soloHousing === 'buy' ? '準備首購' : '租屋中',
      });
      showToast(`已套用「${soloCity}」個人補助條件至清單`);
      navigate('subsidies');
    };

    return (
      <AppShell
        activeTab="home"
        header={
          <ContextualHeader
            title="個人補助試算"
            subtitle="單身青年租屋與搬遷比較"
            backAriaLabel="返回首頁"
            onBack={() => navigate('home')}
            rightSlot={
              <span className="font-label text-label-sm bg-mondrian-yellow text-on-mondrian-yellow px-2 py-0.5 rounded-sm border border-ink-border shrink-0">
                個人模式
              </span>
            }
          />
        }
      >
        <article className="bg-mondrian-blue text-on-mondrian-blue rounded-md border-2 border-ink-border mondrian-shadow p-4 flex flex-col gap-2">
          <div className="flex items-center justify-between gap-2">
            <span className="font-label text-label-md opacity-90">試算結果（首年可領）</span>
            <span className="font-label text-label-sm bg-mondrian-yellow text-on-mondrian-yellow px-2 py-0.5 rounded-sm border border-ink-border shrink-0">
              {profile.cityName} → {soloCity}
            </span>
          </div>
          <p className="font-display text-display-lg-mobile tabular-nums">
            NT$ {soloTotal.toLocaleString()}
          </p>
          <p className="font-body text-body-md opacity-90">{soloDiffCopy}</p>
        </article>

        <section
          aria-label="調整個人試算條件"
          className="bg-light-surface-container-lowest rounded-md border-2 border-ink-border p-4 flex flex-col gap-3"
        >
          <h2 className="font-title text-title-md text-light-on-surface">調整個人試算條件</h2>

          <div className="flex flex-col gap-1">
            <label htmlFor="solo-target-city" className="font-label text-label-md text-light-on-surface-variant">
              預計居住縣市
            </label>
            <select
              id="solo-target-city"
              value={soloCity}
              onChange={(e) => setSoloCity(e.target.value)}
              className="w-full rounded-sm border-2 border-ink-border bg-mondrian-yellow-tint text-on-mondrian-yellow-tint font-body text-body-md py-2 px-2.5"
            >
              {TAIWAN_CITIES_22.map((city) => (
                <option key={city} value={city}>
                  {city}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="solo-income" className="font-label text-label-md text-light-on-surface-variant">
              個人年收入級距
            </label>
            <select
              id="solo-income"
              value={soloIncome}
              onChange={(e) => setSoloIncome(e.target.value as 'low' | 'mid' | 'high')}
              className="w-full rounded-sm border border-ink-border bg-light-surface-container-lowest text-light-on-surface font-body text-body-md py-2 px-2.5"
            >
              <option value="low">60 萬以下（符合租金補貼）</option>
              <option value="mid">60–100 萬（符合部分縣市）</option>
              <option value="high">100 萬以上（主要適用首購 / 職訓）</option>
            </select>
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="solo-housing" className="font-label text-label-md text-light-on-surface-variant">
              居住與購屋規劃
            </label>
            <select
              id="solo-housing"
              value={soloHousing}
              onChange={(e) => setSoloHousing(e.target.value as 'rent' | 'buy')}
              className="w-full rounded-sm border border-ink-border bg-light-surface-container-lowest text-light-on-surface font-body text-body-md py-2 px-2.5"
            >
              <option value="rent">租屋（申請 300 億單身補貼）</option>
              <option value="buy">首購（申請新青安房貸）</option>
            </select>
          </div>
        </section>

        <section aria-label="試算後續操作" className="flex flex-col gap-gutter-sm">
          <button
            type="button"
            onClick={handleApplySolo}
            className="w-full py-3 px-4 rounded bg-mondrian-blue text-on-mondrian-blue border-2 border-ink-border mondrian-shadow flex items-center justify-center gap-2 hover:bg-light-primary transition-colors duration-100 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              check_circle
            </span>
            <span className="font-label text-label-lg">套用至個人補助清單</span>
          </button>

          <button
            type="button"
            onClick={() => navigate('partner-bind')}
            className="w-full py-2.5 px-4 rounded bg-mondrian-yellow text-on-mondrian-yellow border-2 border-ink-border flex items-center justify-center gap-2 hover:bg-mondrian-yellow-tint transition-colors duration-100 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              group_add
            </span>
            <span className="font-label text-label-lg">綁定伴侶解鎖雙人婚育加碼</span>
          </button>
        </section>
      </AppShell>
    );
  }

  const fromDetail = getCityDetail(fromKey);
  const toDetail = getCityDetail(toKey);

  // Match Stitch reference figures cleanly for key cities and dynamically calculate others
  const computeResult = () => {
    if (fromDetail.key === 'taipei' && toDetail.key === 'taoyuan') {
      const gain = housingPlan === 'rent' ? 172000 : 148000;
      const summary =
        housingPlan === 'rent'
          ? '補助增加 $22,000 ＋ 年省房租 $150,000'
          : '補助增加 $22,000 ＋ 首購利息補貼';
      return {
        netGain: incomeLevel === 'under120' ? gain : gain - 18000,
        summary,
        residencyRule: '需遷入滿 6 個月',
        residencyHint: '懷孕 3 個月前遷入',
        birthDiffLabel: `${fromDetail.name} $48,000 → ${toDetail.name} $39,000`,
        birthDiffAmount: -9000,
        careTitle: `${toDetail.name}第一胎準公托加碼`,
        careAmount: 31000,
        rentTitle: '每月淨房租省約 $12,500',
        rentAmount: housingPlan === 'rent' ? 150000 : 126000,
      };
    }
    if (toDetail.key === 'hsinchu') {
      return {
        netGain: 124000,
        summary: '補助增加 $6,000 ＋ 年省房租 $118,000',
        residencyRule: '需遷入滿 12 個月',
        residencyHint: '規劃孕期前 6 個月遷入',
        birthDiffLabel: `${fromDetail.name} → ${toDetail.name}（含凍卵）`,
        birthDiffAmount: 13000,
        careTitle: `${toDetail.name}地方托育與凍卵補助`,
        careAmount: 18000,
        rentTitle: '兩房年租金節省差額',
        rentAmount: housingPlan === 'rent' ? 93000 : 84000,
      };
    }
    const annualRentDiff = (fromDetail.marketRentMonthly - toDetail.marketRentMonthly) * 12;
    const birthTransitA = fromDetail.firstBirthBonus + fromDetail.pregnancyTransitBonus;
    const birthTransitB = toDetail.firstBirthBonus + toDetail.pregnancyTransitBonus;
    const birthDiff = birthTransitB - birthTransitA;
    const careDiff = (toDetail.childcareExtraMonthly - fromDetail.childcareExtraMonthly) * 6 + 24000;
    const netGain =
      fromDetail.key === toDetail.key ? 0 : birthDiff + Math.max(careDiff, 12000) + annualRentDiff;

    return {
      netGain,
      summary: `補助差額 $${(birthDiff + Math.max(careDiff, 12000)).toLocaleString()} ＋ 年房租差額 $${annualRentDiff.toLocaleString()}`,
      residencyRule: `需遷入滿 ${toDetail.residencyMonths} 個月`,
      residencyHint: '懷孕 3 個月前遷入',
      birthDiffLabel: `${fromDetail.name} $${birthTransitA.toLocaleString()} → ${toDetail.name} $${birthTransitB.toLocaleString()}`,
      birthDiffAmount: birthDiff,
      careTitle: `${toDetail.name}第一胎準公托加碼`,
      careAmount: Math.max(careDiff, 12000),
      rentTitle: `兩房月租金比較（${toDetail.name} $${toDetail.marketRentMonthly.toLocaleString()}）`,
      rentAmount: housingPlan === 'rent' ? annualRentDiff : Math.round(annualRentDiff * 0.8),
    };
  };

  const result = computeResult();

  return (
    <AppShell activeTab="home" header={<SharedAppHeader />}>
      {/* Relocation Form */}
      <section
        aria-label="搬遷條件設定"
        className="bg-light-surface-container-lowest rounded-md border-2 border-ink-border p-4 flex flex-col gap-3"
      >
        <h1 className="font-title text-title-lg text-light-on-surface">
          {profile.partnerBound ? '伴侶搬遷條件試算' : '個人搬遷條件試算'}
        </h1>

        <div className="grid grid-cols-2 gap-3">
          <div className="flex flex-col gap-1">
            <label htmlFor="from-city" className="font-label text-label-md text-light-on-surface-variant">
              目前居住
            </label>
            <select
              id="from-city"
              value={fromKey}
              onChange={(e) => setFromKey(e.target.value)}
              className="w-full rounded-sm border-2 border-ink-border bg-light-surface-container-lowest text-light-on-surface font-body text-body-md py-2 px-2.5"
            >
              {TAIWAN_CITY_OPTIONS.map((opt) => (
                <option key={opt.key} value={opt.key}>
                  {opt.name}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="to-city" className="font-label text-label-md text-light-on-surface-variant">
              考慮搬往
            </label>
            <select
              id="to-city"
              value={toKey}
              onChange={(e) => setToKey(e.target.value)}
              className="w-full rounded-sm border-2 border-ink-border bg-mondrian-yellow-tint text-on-mondrian-yellow-tint font-body text-body-md py-2 px-2.5"
            >
              {TAIWAN_CITY_OPTIONS.map((opt) => (
                <option key={opt.key} value={opt.key}>
                  {opt.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="flex flex-col gap-1">
            <label htmlFor="housing-plan" className="font-label text-label-md text-light-on-surface-variant">
              居住計畫
            </label>
            <select
              id="housing-plan"
              value={housingPlan}
              onChange={(e) => setHousingPlan(e.target.value as 'rent' | 'buy')}
              className="w-full rounded-sm border border-ink-border bg-light-surface-container-lowest text-light-on-surface font-body text-body-md py-2 px-2.5"
            >
              <option value="rent">租屋（兩房）</option>
              <option value="buy">首購（青安貸款）</option>
            </select>
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="income-level" className="font-label text-label-md text-light-on-surface-variant">
              {profile.partnerBound ? '伴侶年收合計' : '個人年收區間'}
            </label>
            <select
              id="income-level"
              value={incomeLevel}
              onChange={(e) => setIncomeLevel(e.target.value as 'under120' | '120to180')}
              className="w-full rounded-sm border border-ink-border bg-light-surface-container-lowest text-light-on-surface font-body text-body-md py-2 px-2.5"
            >
              <option value="under120">{profile.partnerBound ? '120 萬以下' : '80 萬以下'}</option>
              <option value="120to180">{profile.partnerBound ? '120 – 180 萬' : '80 – 120 萬'}</option>
            </select>
          </div>
        </div>
      </section>

      {/* Mondrian Split Result */}
      <section aria-label="試算結果" className="grid grid-cols-2 gap-gutter-md">
        <article className="col-span-2 bg-mondrian-blue text-on-mondrian-blue rounded-md border-2 border-ink-border mondrian-shadow p-4 flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <span className="font-label text-label-md opacity-90">搬遷後首年預估淨省下</span>
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              savings
            </span>
          </div>
          <p className="font-display text-display-lg-mobile tabular-nums">
            {result.netGain >= 0 ? '+' : '-'}NT$ {Math.abs(result.netGain).toLocaleString()}
          </p>
          <p className="font-body text-body-md opacity-90">{result.summary}</p>
        </article>

        <div className="bg-mondrian-yellow text-on-mondrian-yellow rounded-md border-2 border-ink-border p-3.5 flex flex-col gap-1">
          <div className="flex items-center gap-1">
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
              badge
            </span>
            <span className="font-label text-label-md">設籍門檻</span>
          </div>
          <p className="font-title text-title-md">{result.residencyRule}</p>
          <p className="font-label text-label-sm">{result.residencyHint}</p>
        </div>

        <div className="bg-mondrian-red text-on-mondrian-red rounded-md border-2 border-ink-border p-3.5 flex flex-col gap-1">
          <div className="flex items-center gap-1">
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
              warning
            </span>
            <span className="font-label text-label-md">注意事項</span>
          </div>
          <p className="font-title text-title-md">租補需重新申請</p>
          <p className="font-label text-label-sm">搬遷 30 日內補附租約</p>
        </div>
      </section>

      {/* Breakdown List */}
      <section
        aria-label="詳細差額明細"
        className="bg-light-surface-container-lowest rounded-md border-2 border-ink-border p-4 flex flex-col gap-3"
      >
        <h2 className="font-title text-title-md text-light-on-surface">補助與生活成本明細</h2>

        <div className="flex items-center justify-between py-2 border-b border-light-outline-variant">
          <div>
            <p className="font-label text-label-lg">生育 + 好孕乘車補助</p>
            <p className="font-body text-body-md text-light-on-surface-variant">{result.birthDiffLabel}</p>
          </div>
          <span
            className={`font-mono text-mono-md tabular-nums ${
              result.birthDiffAmount < 0 ? 'text-mondrian-red' : 'text-success'
            }`}
          >
            {result.birthDiffAmount >= 0 ? '+' : '-'}${Math.abs(result.birthDiffAmount).toLocaleString()}
          </span>
        </div>

        <div className="flex items-center justify-between py-2 border-b border-light-outline-variant">
          <div>
            <p className="font-label text-label-lg">育兒與托育地方加碼</p>
            <p className="font-body text-body-md text-light-on-surface-variant">{result.careTitle}</p>
          </div>
          <span className="font-mono text-mono-md text-success tabular-nums">
            +${result.careAmount.toLocaleString()}
          </span>
        </div>

        <div className="flex items-center justify-between py-2">
          <div>
            <p className="font-label text-label-lg">兩房年租金差額（扣補貼）</p>
            <p className="font-body text-body-md text-light-on-surface-variant">{result.rentTitle}</p>
          </div>
          <span
            className={`font-mono text-mono-md tabular-nums ${
              result.rentAmount >= 0 ? 'text-success' : 'text-mondrian-red'
            }`}
          >
            {result.rentAmount >= 0 ? '+' : '-'}${Math.abs(result.rentAmount).toLocaleString()}
          </span>
        </div>

        <button
          type="button"
          onClick={() => {
            setCity(toDetail.key, toDetail.name);
            showToast(`已儲存「${fromDetail.name} → ${toDetail.name}」搬遷藍圖與清單`);
            navigate('subsidies');
          }}
          className="mt-1 w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded bg-mondrian-blue text-on-mondrian-blue border-2 border-ink-border mondrian-shadow hover:bg-light-primary transition-colors duration-100 cursor-pointer"
        >
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
            bookmark_add
          </span>
          <span className="font-label text-label-lg">儲存此搬遷藍圖與清單</span>
        </button>
      </section>
    </AppShell>
  );
}
