import { AppShell, ContextualHeader } from '../components/SharedChrome';
import { useApp } from '../context/AppContext';
import { CITY_COMPARE_DATA } from '../data/mockData';
import { getTaiwanRegionByKey } from '../data/taiwanRegionsData';

export function RegionDetailScreen() {
  const {
    profile,
    selectedRegionKey,
    trackedSubsidies,
    soloTrackedSubsidies,
    addTrackedItemFromRegion,
    setCity,
    setRelocationPair,
    goBack,
    navigate,
  } = useApp();

  const region = getTaiwanRegionByKey(selectedRegionKey);
  const isPartner = profile.partnerBound;
  const items = isPartner ? region.subsidies : region.soloSubsidies;
  const trackedList = isPartner ? trackedSubsidies : soloTrackedSubsidies;
  const isCurrentCity = profile.cityKey === region.key;
  const canCompare = CITY_COMPARE_DATA.some((c) => c.key === region.key);

  const badgeToneClass = (tone: 'red' | 'blue' | 'yellow' | 'success') => {
    if (tone === 'red') return 'bg-mondrian-red text-on-mondrian-red';
    if (tone === 'yellow') return 'bg-mondrian-yellow text-on-mondrian-yellow border border-ink-border';
    if (tone === 'success') return 'bg-success text-on-success';
    return 'bg-mondrian-blue-tint text-on-mondrian-blue-tint border border-ink-border';
  };

  return (
    <AppShell
      activeTab="home"
      header={
        <ContextualHeader
          title={`${region.name}補助清單`}
          subtitle={`${region.zoneLabel} · ${region.residencyLabel}`}
          backAriaLabel="返回全台地圖"
          onBack={goBack}
          rightSlot={
            <button
              type="button"
              onClick={() => {
                setRelocationPair(profile.cityKey, region.key);
                navigate('relocation-calc');
              }}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded bg-mondrian-yellow text-on-mondrian-yellow border-2 border-ink-border shrink-0 cursor-pointer whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                calculate
              </span>
              <span className="font-label text-label-sm">搬遷試算</span>
            </button>
          }
        />
      }
    >
      {/* Region Summary Hero */}
      <article className="bg-mondrian-blue text-on-mondrian-blue rounded-md border-2 border-ink-border mondrian-shadow p-4 flex flex-col gap-3">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <div className="flex items-center gap-2">
            <span className="font-label text-label-sm bg-mondrian-yellow text-on-mondrian-yellow px-2 py-0.5 rounded-sm border border-ink-border">
              {region.zoneLabel}
            </span>
            <span className="font-label text-label-sm bg-light-surface-container-lowest/20 px-2 py-0.5 rounded-sm">
              {region.residencyLabel}
            </span>
          </div>
          {isCurrentCity ? (
            <span className="font-label text-label-sm bg-success text-on-success px-2 py-0.5 rounded-sm border border-ink-border">
              目前戶籍地
            </span>
          ) : region.featuredTag ? (
            <span className="font-label text-label-sm bg-mondrian-red text-on-mondrian-red px-2 py-0.5 rounded-sm border border-ink-border">
              {region.featuredTag}
            </span>
          ) : null}
        </div>

        <div className="flex items-baseline justify-between gap-3 flex-wrap">
          <div>
            <p className="font-label text-label-md opacity-85">
              {isPartner ? `${region.name}首年預估可領總額` : `${region.name}個人年度預估補助`}
            </p>
            <p className="font-display text-display-lg-mobile tabular-nums mt-0.5">
              NT$ {(isPartner ? region.firstYearTotal : region.soloYearlyTotal).toLocaleString()}
            </p>
          </div>
          <span className="font-mono text-mono-lg bg-light-surface-container-lowest text-mondrian-blue px-3 py-1 rounded-sm border-2 border-ink-border tabular-nums">
            {isPartner ? region.shortTotal : region.soloShortTotal}
          </span>
        </div>

        <p className="font-body text-body-md opacity-95">{region.highlight}</p>

        <div className="flex items-center gap-2 flex-wrap pt-1">
          <button
            type="button"
            disabled={isCurrentCity}
            onClick={() => setCity(region.key, region.name)}
            className={`px-3 py-2 rounded-sm border-2 border-ink-border font-label text-label-md transition-colors duration-100 ${
              isCurrentCity
                ? 'bg-success-tint text-on-success-tint cursor-default'
                : 'bg-mondrian-yellow text-on-mondrian-yellow hover:bg-mondrian-yellow-tint cursor-pointer'
            }`}
          >
            {isCurrentCity ? '已為目前戶籍' : `設「${region.name}」為目前戶籍`}
          </button>

          {canCompare && (
            <button
              type="button"
              onClick={() => navigate('city-comparison')}
              className="px-3 py-2 rounded-sm bg-light-surface-container-lowest text-light-on-surface border-2 border-ink-border font-label text-label-md hover:bg-mondrian-yellow-tint transition-colors duration-100 cursor-pointer"
            >
              前往兩市比較
            </button>
          )}
        </div>
      </article>

      {/* Regional Subsidies List */}
      <section aria-label={`${region.name}可申請補助項目`} className="flex flex-col gap-gutter-md">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h2 className="font-title text-title-md text-light-on-surface">
              {region.name}相應補助清單與金額
            </h2>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              共 {items.length} 項適用補助（含地方加碼與中央給付）
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('subsidies')}
            className="font-label text-label-sm text-mondrian-blue hover:underline shrink-0 cursor-pointer"
          >
            查看我的申請清單
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-md">
          {items.map((item) => {
            const alreadyAdded = trackedList.some((t) => t.overviewId === item.id);
            return (
              <article
                key={item.id}
                className="bg-light-surface-container-lowest rounded-md border-2 border-ink-border p-4 flex flex-col justify-between gap-3"
              >
                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <div className="flex items-center gap-1.5">
                      <span
                        className={`font-label text-label-sm px-2 py-0.5 rounded-sm whitespace-nowrap ${badgeToneClass(
                          item.tone
                        )}`}
                      >
                        {item.categoryTag}
                      </span>
                      <span className="font-label text-label-sm bg-light-surface-container-low text-light-on-surface-variant px-2 py-0.5 rounded-sm border border-light-outline-variant whitespace-nowrap">
                        {item.authority}
                      </span>
                    </div>
                    <span className="font-mono text-mono-md text-mondrian-blue tabular-nums whitespace-nowrap">
                      {item.amountLabel}
                    </span>
                  </div>

                  <h3 className="font-title text-title-md text-light-on-surface">{item.title}</h3>

                  <ul className="font-body text-body-md text-light-on-surface-variant list-disc pl-5 space-y-1">
                    {item.conditions.map((cond) => (
                      <li key={cond}>{cond}</li>
                    ))}
                  </ul>
                </div>

                <footer className="pt-2 border-t border-light-outline-variant flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      if (alreadyAdded) {
                        navigate('subsidies');
                      } else {
                        addTrackedItemFromRegion(region.name, item);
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
      </section>
    </AppShell>
  );
}
