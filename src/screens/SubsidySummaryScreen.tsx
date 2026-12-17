import { useState } from 'react';
import { AppShell, ContextualHeader } from '../components/SharedChrome';
import { useApp } from '../context/AppContext';
import { getCityDetail, STAGE_CONFIG } from '../data/mockData';

export function SubsidySummaryScreen() {
  const {
    profile,
    preRelocationChecklist,
    togglePreRelocationCheck,
    soloChecklist,
    toggleSoloChecklist,
    relocationPair,
    goBack,
    navigate,
    showToast,
  } = useApp();
  const [copiedBanner, setCopiedBanner] = useState(false);

  const currentCity = getCityDetail(profile.cityKey);
  const targetCity = getCityDetail(
    relocationPair.toKey === profile.cityKey ? 'newtaipei' : relocationPair.toKey
  );

  const checkedCount = preRelocationChecklist.filter((c) => c.checked).length;

  const handleCopySummary = () => {
    const owner = profile.partnerBound ? `${profile.name} & ${profile.partnerName}` : profile.name;
    const summary = profile.partnerBound
      ? `【藍圖賬｜伴侶補助試算摘要】\n${owner}（${profile.cityName} · ${STAGE_CONFIG[profile.stage].headerTag} · ${profile.housingStatus}）\n預估首年可領總額：NT$ 264,000\n- 中央津貼：NT$ 144,000\n- 地方加碼：NT$ 84,000\n- 租屋補貼：NT$ 36,000`
      : `【藍圖賬｜個人補助試算摘要】\n${owner}（${profile.cityName} · 單身租屋 · 個人模式）\n預估首年可領總額：NT$ 66,000\n- 租金補貼：NT$ 43,200\n- 職訓進修：NT$ 18,000\n- 青年津貼：NT$ 4,800`;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(summary).catch(() => {});
    }
    setCopiedBanner(true);
    showToast(
      profile.partnerBound
        ? '已複製試算摘要，可直接貼給伴侶討論'
        : '已複製個人試算摘要，可儲存備忘或分享'
    );
  };

  if (!profile.partnerBound) {
    const soloCheckedCount = soloChecklist.filter((c) => c.checked).length;

    return (
      <AppShell
        activeTab="profile"
        header={
          <ContextualHeader
            title="個人補助試算摘要"
            subtitle={`${profile.cityName} · 單身租屋 · 個人模式`}
            backAriaLabel="返回我"
            onBack={() => navigate('my-profile')}
            rightSlot={
              <button
                type="button"
                onClick={handleCopySummary}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded bg-mondrian-blue text-on-mondrian-blue border-2 border-ink-border shrink-0 hover:bg-light-primary transition-colors duration-100 cursor-pointer"
              >
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  share
                </span>
                <span className="font-label text-label-sm">分享摘要</span>
              </button>
            }
          />
        }
      >
        {copiedBanner && (
          <div
            role="status"
            className="bg-success-tint text-on-success-tint rounded-md border-2 border-ink-border px-3.5 py-2.5 flex items-center gap-2"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              check_circle
            </span>
            <span className="font-label text-label-md">已複製個人試算摘要至剪貼簿</span>
          </div>
        )}

        <article className="bg-mondrian-blue text-on-mondrian-blue rounded-md border-2 border-ink-border mondrian-shadow p-4 flex flex-col gap-3">
          <div className="flex items-center justify-between gap-2">
            <span className="font-label text-label-md opacity-90">2026 個人試算報告</span>
            <span className="font-label text-label-sm bg-mondrian-yellow text-on-mondrian-yellow px-2 py-0.5 rounded-sm border border-ink-border shrink-0">
              {profile.name} · 個人模式
            </span>
          </div>

          <div className="flex flex-col gap-0.5">
            <span className="font-label text-label-sm opacity-90">
              預估首年可領總額（{profile.cityName}）
            </span>
            <p className="font-display text-display-lg-mobile tabular-nums">NT$ 66,000</p>
          </div>

          <div className="grid grid-cols-3 gap-2 pt-2 border-t border-white/25">
            <div className="flex flex-col">
              <span className="font-label text-label-sm opacity-80">租金補貼</span>
              <span className="font-mono text-mono-md tabular-nums">$43,200</span>
            </div>
            <div className="flex flex-col">
              <span className="font-label text-label-sm opacity-80">職訓進修</span>
              <span className="font-mono text-mono-md tabular-nums">$18,000</span>
            </div>
            <div className="flex flex-col">
              <span className="font-label text-label-sm opacity-80">青年津貼</span>
              <span className="font-mono text-mono-md tabular-nums">$4,800</span>
            </div>
          </div>
        </article>

        <section
          aria-label="縣市比較簡報"
          className="bg-light-surface-container-lowest rounded-md border-2 border-ink-border p-4 flex flex-col gap-3"
        >
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-title text-title-md text-light-on-surface">縣市比較簡報</h2>
            <button
              type="button"
              onClick={() => navigate('city-comparison')}
              className="font-label text-label-sm text-mondrian-blue hover:underline shrink-0 cursor-pointer"
            >
              切換縣市
            </button>
          </div>

          <div className="grid grid-cols-3 gap-2 pb-2 border-b-2 border-ink-border">
            <span className="font-label text-label-sm text-light-on-surface-variant">補助項目</span>
            <span className="font-label text-label-sm text-mondrian-blue text-right">台北市（現居）</span>
            <span className="font-label text-label-sm text-light-on-surface text-right">新北市（搬遷）</span>
          </div>

          <div className="flex flex-col divide-y divide-light-outline-variant">
            <div className="py-2 grid grid-cols-3 items-center gap-2">
              <span className="font-label text-label-md text-light-on-surface">單身租金補貼</span>
              <span className="font-mono text-mono-md text-mondrian-blue text-right tabular-nums">
                $3,600/月
              </span>
              <span className="font-mono text-mono-md text-light-on-surface text-right tabular-nums">
                $3,000/月
              </span>
            </div>

            <div className="py-2 grid grid-cols-3 items-center gap-2">
              <span className="font-label text-label-md text-light-on-surface">青年職訓進修</span>
              <span className="font-mono text-mono-md text-mondrian-blue text-right tabular-nums">
                $18,000
              </span>
              <span className="font-mono text-mono-md text-light-on-surface text-right tabular-nums">
                $15,000
              </span>
            </div>

            <div className="py-2 grid grid-cols-3 items-center gap-2">
              <span className="font-label text-label-md text-light-on-surface">青年就業獎勵</span>
              <span className="font-mono text-mono-md text-light-on-surface text-right tabular-nums">
                $20,000
              </span>
              <span className="font-mono text-mono-md text-light-on-surface text-right tabular-nums">
                $20,000
              </span>
            </div>

            <div className="pt-2 grid grid-cols-3 items-center gap-2">
              <span className="font-label text-label-md text-light-on-surface">設籍門檻</span>
              <span className="font-label text-label-sm text-success text-right">已滿 18 個月</span>
              <span className="font-label text-label-sm text-mondrian-red text-right">需滿 6 個月</span>
            </div>
          </div>
        </section>

        <section
          aria-label="遷戶前檢查表"
          className="bg-light-surface-container-lowest rounded-md border-2 border-ink-border p-4 flex flex-col gap-3"
        >
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-title text-title-md text-light-on-surface">遷戶前檢查表</h2>
            <span className="font-label text-label-sm bg-mondrian-yellow-tint text-on-mondrian-yellow-tint px-2 py-0.5 rounded-sm border border-ink-border tabular-nums">
              {soloCheckedCount} / {soloChecklist.length} 已確認
            </span>
          </div>

          <div className="flex flex-col divide-y divide-light-outline-variant">
            {soloChecklist.map((item) => (
              <div key={item.id} className="py-2 flex items-start justify-between gap-2">
                <label className="flex items-start gap-2.5 cursor-pointer flex-1">
                  <input
                    type="checkbox"
                    checked={item.checked}
                    onChange={() => toggleSoloChecklist(item.id)}
                    className="mt-0.5 w-4 h-4 rounded-sm border-2 border-ink-border text-mondrian-blue focus:ring-mondrian-blue"
                  />
                  <div className="flex flex-col">
                    <span className="font-label text-label-lg text-light-on-surface">{item.label}</span>
                    <span
                      className={`font-label text-label-sm ${
                        item.sublabelTone === 'red'
                          ? 'text-mondrian-red'
                          : 'text-light-on-surface-variant'
                      }`}
                    >
                      {item.sublabel}
                    </span>
                  </div>
                </label>

                {item.actionLabel && item.actionRoute && (
                  <button
                    type="button"
                    onClick={() => navigate(item.actionRoute!)}
                    className="font-label text-label-sm text-mondrian-blue px-2 py-1 rounded-sm border border-ink-border bg-mondrian-blue-tint hover:bg-mondrian-yellow-tint shrink-0 cursor-pointer"
                  >
                    {item.actionLabel}
                  </button>
                )}
              </div>
            ))}
          </div>
        </section>

        <section aria-label="摘要匯出操作" className="grid grid-cols-1 gap-gutter-sm">
          <button
            type="button"
            onClick={handleCopySummary}
            className="w-full py-3 px-4 rounded bg-mondrian-blue text-on-mondrian-blue border-2 border-ink-border mondrian-shadow flex items-center justify-center gap-2 hover:bg-light-primary transition-colors duration-100 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              content_copy
            </span>
            <span className="font-label text-label-lg">複製完整試算摘要</span>
          </button>

          <button
            type="button"
            onClick={() => navigate('relocation-calc')}
            className="w-full py-2.5 px-4 rounded bg-mondrian-yellow text-on-mondrian-yellow border-2 border-ink-border flex items-center justify-center gap-2 hover:bg-mondrian-yellow-tint transition-colors duration-100 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              calculate
            </span>
            <span className="font-label text-label-lg">調整個人搬遷試算條件</span>
          </button>
        </section>
      </AppShell>
    );
  }

  return (
    <AppShell
      activeTab="profile"
      header={
        <ContextualHeader
          title={profile.partnerBound ? '伴侶補助試算摘要' : '個人補助試算摘要'}
          subtitle={`${profile.cityName} · ${
            profile.partnerBound ? STAGE_CONFIG[profile.stage].headerTag : '個人'
          } · ${profile.housingStatus}`}
          backAriaLabel="返回我"
          onBack={goBack}
          rightSlot={
            <button
              type="button"
              onClick={handleCopySummary}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded bg-mondrian-blue text-on-mondrian-blue border-2 border-ink-border shrink-0 hover:bg-light-primary transition-colors duration-100 cursor-pointer"
            >
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                share
              </span>
              <span className="font-label text-label-sm">分享摘要</span>
            </button>
          }
        />
      }
    >
      {copiedBanner && (
        <div
          role="status"
          className="bg-success-tint text-on-success-tint rounded-md border-2 border-ink-border px-3.5 py-2.5 flex items-center gap-2"
        >
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
            check_circle
          </span>
          <span className="font-label text-label-md">
            {profile.partnerBound
              ? '已複製試算摘要，可直接貼給伴侶討論'
              : '已複製試算摘要至剪貼簿'}
          </span>
        </div>
      )}

      {/* Summary Hero Card */}
      <article className="bg-mondrian-blue text-on-mondrian-blue rounded-md border-2 border-ink-border mondrian-shadow p-4 flex flex-col gap-3">
        <div className="flex items-center justify-between gap-2">
          <span className="font-label text-label-md opacity-90">
            {profile.partnerBound ? '2026 伴侶試算報告' : '2026 個人試算報告'}
          </span>
          <span className="font-label text-label-sm bg-mondrian-yellow text-on-mondrian-yellow px-2 py-0.5 rounded-sm border border-ink-border shrink-0">
            {profile.partnerBound ? `${profile.name} & ${profile.partnerName}` : profile.name}
          </span>
        </div>

        <div className="flex flex-col gap-0.5">
          <span className="font-label text-label-sm opacity-90">
            預估首年可領總額（{profile.cityName}）
          </span>
          <p className="font-display text-display-lg-mobile tabular-nums">NT$ 264,000</p>
        </div>

        <div className="grid grid-cols-3 gap-2 pt-2 border-t border-white/25">
          <div className="flex flex-col">
            <span className="font-label text-label-sm opacity-80">中央津貼</span>
            <span className="font-mono text-mono-md tabular-nums">$144,000</span>
          </div>
          <div className="flex flex-col">
            <span className="font-label text-label-sm opacity-80">地方加碼</span>
            <span className="font-mono text-mono-md tabular-nums">$84,000</span>
          </div>
          <div className="flex flex-col">
            <span className="font-label text-label-sm opacity-80">租屋補貼</span>
            <span className="font-mono text-mono-md tabular-nums">$36,000</span>
          </div>
        </div>
      </article>

      {/* City Comparison Brief */}
      <section
        aria-label="縣市比較簡報"
        className="bg-light-surface-container-lowest rounded-md border-2 border-ink-border p-4 flex flex-col gap-3"
      >
        <div className="flex items-center justify-between gap-2">
          <h2 className="font-title text-title-md text-light-on-surface">縣市比較簡報</h2>
          <button
            type="button"
            onClick={() => navigate('city-comparison')}
            className="font-label text-label-sm text-mondrian-blue hover:underline shrink-0 cursor-pointer"
          >
            切換縣市
          </button>
        </div>

        <div className="grid grid-cols-3 gap-2 pb-2 border-b-2 border-ink-border">
          <span className="font-label text-label-sm text-light-on-surface-variant">補助項目</span>
          <span className="font-label text-label-sm text-mondrian-blue text-right">
            {currentCity.name}（現居）
          </span>
          <span className="font-label text-label-sm text-light-on-surface text-right">
            {targetCity.name}（搬遷）
          </span>
        </div>

        <div className="flex flex-col divide-y divide-light-outline-variant">
          <div className="py-2 grid grid-cols-3 items-center gap-2">
            <span className="font-label text-label-md text-light-on-surface">生育獎勵金</span>
            <span className="font-mono text-mono-md text-mondrian-blue text-right tabular-nums">
              ${currentCity.firstBirthBonus.toLocaleString()}
            </span>
            <span className="font-mono text-mono-md text-light-on-surface text-right tabular-nums">
              ${targetCity.firstBirthBonus.toLocaleString()}
            </span>
          </div>

          <div className="py-2 grid grid-cols-3 items-center gap-2">
            <span className="font-label text-label-md text-light-on-surface">租金補貼</span>
            <span className="font-mono text-mono-md text-light-on-surface text-right tabular-nums">
              ${currentCity.rentSubsidyMonthly.toLocaleString()}/月
            </span>
            <span className="font-mono text-mono-md text-mondrian-blue text-right tabular-nums">
              ${targetCity.rentSubsidyMonthly.toLocaleString()}/月
            </span>
          </div>

          <div className="py-2 grid grid-cols-3 items-center gap-2">
            <span className="font-label text-label-md text-light-on-surface">準公托加碼</span>
            <span className="font-mono text-mono-md text-mondrian-blue text-right tabular-nums">
              ${currentCity.childcareExtraMonthly.toLocaleString()}/月
            </span>
            <span className="font-mono text-mono-md text-light-on-surface text-right tabular-nums">
              ${targetCity.childcareExtraMonthly.toLocaleString()}/月
            </span>
          </div>

          <div className="pt-2 grid grid-cols-3 items-center gap-2">
            <span className="font-label text-label-md text-light-on-surface">設籍門檻</span>
            <span className="font-label text-label-sm text-success text-right">
              已滿 {profile.residencyMonths} 個月
            </span>
            <span className="font-label text-label-sm text-mondrian-red text-right">
              需滿 {targetCity.residencyMonths} 個月
            </span>
          </div>
        </div>
      </section>

      {/* Pre-Relocation Checklist */}
      <section
        aria-label="搬遷前檢查表"
        className="bg-light-surface-container-lowest rounded-md border-2 border-ink-border p-4 flex flex-col gap-3"
      >
        <div className="flex items-center justify-between gap-2">
          <h2 className="font-title text-title-md text-light-on-surface">搬遷前檢查表</h2>
          <span className="font-label text-label-sm bg-mondrian-yellow-tint text-on-mondrian-yellow-tint px-2 py-0.5 rounded-sm border border-ink-border tabular-nums">
            {checkedCount} / {preRelocationChecklist.length} 已確認
          </span>
        </div>

        <div className="flex flex-col divide-y divide-light-outline-variant">
          {preRelocationChecklist.map((item) => (
            <div key={item.id} className="py-2 flex items-start justify-between gap-2">
              <label className="flex items-start gap-2.5 cursor-pointer flex-1">
                <input
                  type="checkbox"
                  checked={item.checked}
                  onChange={() => togglePreRelocationCheck(item.id)}
                  className="mt-0.5 w-4 h-4 rounded-sm border-2 border-ink-border text-mondrian-blue focus:ring-mondrian-blue"
                />
                <div className="flex flex-col">
                  <span className="font-label text-label-lg text-light-on-surface">{item.label}</span>
                  <span
                    className={`font-label text-label-sm ${
                      item.sublabelTone === 'red'
                        ? 'text-mondrian-red'
                        : 'text-light-on-surface-variant'
                    }`}
                  >
                    {item.sublabel}
                  </span>
                </div>
              </label>

              {item.actionLabel && item.actionRoute && (
                <button
                  type="button"
                  onClick={() => navigate(item.actionRoute!)}
                  className="font-label text-label-sm text-mondrian-blue px-2 py-1 rounded-sm border border-ink-border bg-mondrian-blue-tint hover:bg-mondrian-yellow-tint shrink-0 cursor-pointer"
                >
                  {item.actionLabel}
                </button>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Action Buttons */}
      <section aria-label="摘要匯出操作" className="grid grid-cols-1 gap-gutter-sm">
        <button
          type="button"
          onClick={handleCopySummary}
          className="w-full py-3 px-4 rounded bg-mondrian-blue text-on-mondrian-blue border-2 border-ink-border mondrian-shadow flex items-center justify-center gap-2 hover:bg-light-primary transition-colors duration-100 cursor-pointer"
        >
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
            content_copy
          </span>
          <span className="font-label text-label-lg">複製完整試算摘要</span>
        </button>

        <button
          type="button"
          onClick={() => navigate('relocation-calc')}
          className="w-full py-2.5 px-4 rounded bg-mondrian-yellow text-on-mondrian-yellow border-2 border-ink-border flex items-center justify-center gap-2 hover:bg-mondrian-yellow-tint transition-colors duration-100 cursor-pointer"
        >
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
            calculate
          </span>
          <span className="font-label text-label-lg">調整搬遷設籍試算條件</span>
        </button>
      </section>
    </AppShell>
  );
}
