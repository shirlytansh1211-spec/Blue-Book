import { AppShell, SharedAppHeader } from '../components/SharedChrome';
import { useApp } from '../context/AppContext';
import { STAGE_CONFIG, TAIWAN_CITY_OPTIONS } from '../data/mockData';

export function MyProfileScreen() {
  const { profile, setCity, updateProfile, navigate } = useApp();

  const headerTag = profile.partnerBound ? STAGE_CONFIG[profile.stage].headerTag : '個人';

  return (
    <AppShell activeTab="profile" header={<SharedAppHeader showSettingsBtn />}>
      {/* Identity Hero */}
      {profile.partnerBound ? (
        <article className="bg-mondrian-blue text-on-mondrian-blue rounded-md border-2 border-ink-border mondrian-shadow p-4 flex flex-col gap-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-3">
              <div className="flex items-center -space-x-2 shrink-0">
                <div className="w-10 h-10 rounded-sm bg-mondrian-yellow text-on-mondrian-yellow border-2 border-ink-border flex items-center justify-center">
                  <span className="font-title text-title-md">{profile.name.slice(0, 1)}</span>
                </div>
                <div className="w-10 h-10 rounded-sm bg-mondrian-red text-on-mondrian-red border-2 border-ink-border flex items-center justify-center">
                  <span className="font-title text-title-md">{profile.partnerName.slice(0, 1)}</span>
                </div>
              </div>
              <div>
                <h1 className="font-title text-title-lg">
                  {profile.name} &amp; {profile.partnerName}
                </h1>
                <p className="font-label text-label-sm opacity-90">
                  {headerTag} · 設籍{profile.cityName.replace('市', '').replace('縣', '')}{' '}
                  {profile.residencyMonths} 個月
                </p>
              </div>
            </div>
            <span className="font-label text-label-sm bg-mondrian-yellow text-on-mondrian-yellow px-2 py-0.5 rounded-sm border border-ink-border shrink-0">
              已同步
            </span>
          </div>
        </article>
      ) : (
        <article className="bg-mondrian-blue text-on-mondrian-blue rounded-md border-2 border-ink-border mondrian-shadow p-4 flex flex-col gap-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-sm bg-mondrian-yellow text-on-mondrian-yellow border-2 border-ink-border flex items-center justify-center shrink-0">
                <span className="font-title text-title-md">{profile.name.slice(0, 1)}</span>
              </div>
              <div>
                <h1 className="font-title text-title-lg">{profile.name}</h1>
                <p className="font-label text-label-sm opacity-90">
                  個人模式 · 設籍{profile.cityName.replace('市', '').replace('縣', '')}{' '}
                  {profile.residencyMonths} 個月
                </p>
              </div>
            </div>
            <span className="font-label text-label-sm bg-light-surface-container-lowest text-light-on-surface px-2 py-0.5 rounded-sm border border-ink-border shrink-0">
              未綁定伴侶
            </span>
          </div>

          <button
            type="button"
            onClick={() => navigate('partner-bind')}
            className="w-full py-2 px-3 rounded-sm bg-mondrian-yellow text-on-mondrian-yellow border border-ink-border flex items-center justify-center gap-1.5 hover:bg-mondrian-yellow-tint transition-colors duration-100 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[17px]" aria-hidden="true">
              group_add
            </span>
            <span className="font-label text-label-md">邀請或綁定伴侶帳號</span>
          </button>
        </article>
      )}

      {/* Eligibility Settings */}
      <section
        aria-label={profile.partnerBound ? '伴侶補助資格條件' : '個人補助資格條件'}
        className="bg-light-surface-container-lowest rounded-md border-2 border-ink-border p-4 flex flex-col gap-3"
      >
        <div className="flex items-center justify-between">
          <h2 className="font-title text-title-md text-light-on-surface">
            {profile.partnerBound ? '補助試算條件' : '個人試算條件'}
          </h2>
          <span className="font-label text-label-sm text-mondrian-blue">即時套用全站試算</span>
        </div>

        <div className="flex flex-col divide-y divide-light-outline-variant">
          <div className="py-2.5 flex items-center justify-between gap-2">
            <div>
              <p className="font-label text-label-lg">目前戶籍地</p>
              <p className="font-label text-label-sm text-light-on-surface-variant">
                {profile.partnerBound ? '影響地方生育與托育加碼' : '影響地方補助與設籍門檻'}
              </p>
            </div>
            <select
              aria-label="目前戶籍地"
              value={profile.cityKey === 'new-taipei' ? 'newtaipei' : profile.cityKey}
              onChange={(e) => {
                const found = TAIWAN_CITY_OPTIONS.find((c) => c.key === e.target.value);
                if (found) setCity(found.key, found.name);
              }}
              className="rounded-sm border border-ink-border bg-light-surface-container-low font-body text-body-md py-1.5 px-2.5"
            >
              {TAIWAN_CITY_OPTIONS.map((c) => (
                <option key={c.key} value={c.key}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          <div className="py-2.5 flex items-center justify-between gap-2">
            <div>
              <p className="font-label text-label-lg">
                {profile.partnerBound ? '伴侶年收合計' : '個人年收區間'}
              </p>
              <p className="font-label text-label-sm text-light-on-surface-variant">
                {profile.partnerBound ? '用於判斷租金補貼與所得門檻' : '用於判斷租金補貼所得門檻'}
              </p>
            </div>
            {profile.partnerBound ? (
              <select
                aria-label="伴侶年收合計"
                value={profile.incomeBracket}
                onChange={(e) => updateProfile({ incomeBracket: e.target.value })}
                className="rounded-sm border border-ink-border bg-light-surface-container-low font-body text-body-md py-1.5 px-2.5"
              >
                <option value="120 萬以下">120 萬以下</option>
                <option value="120 – 180 萬">120 – 180 萬</option>
                <option value="180 萬以上">180 萬以上</option>
              </select>
            ) : (
              <select
                aria-label="個人年收區間"
                value={profile.soloIncomeBracket}
                onChange={(e) => updateProfile({ soloIncomeBracket: e.target.value })}
                className="rounded-sm border border-ink-border bg-light-surface-container-low font-body text-body-md py-1.5 px-2.5"
              >
                <option value="80 萬以下">80 萬以下</option>
                <option value="80 – 120 萬">80 – 120 萬</option>
                <option value="120 萬以上">120 萬以上</option>
              </select>
            )}
          </div>

          <div className="py-2.5 flex items-center justify-between gap-2">
            <div>
              <p className="font-label text-label-lg">居住與購屋狀態</p>
              <p className="font-label text-label-sm text-light-on-surface-variant">
                {profile.partnerBound ? '切換租屋補貼或青安貸款試算' : '切換租屋補貼或首購貸款試算'}
              </p>
            </div>
            <select
              aria-label="居住與購屋狀態"
              value={profile.housingStatus}
              onChange={(e) =>
                updateProfile({
                  housingStatus: e.target.value as '租屋中' | '準備首購' | '自有住宅',
                })
              }
              className="rounded-sm border border-ink-border bg-light-surface-container-low font-body text-body-md py-1.5 px-2.5"
            >
              <option value="租屋中">租屋中</option>
              <option value="準備首購">準備首購</option>
              <option value="自有住宅">自有住宅</option>
            </select>
          </div>

          {profile.partnerBound && (
            <div className="pt-2.5 flex items-center justify-between gap-2">
              <div>
                <p className="font-label text-label-lg">勞保投保年資</p>
                <p className="font-label text-label-sm text-light-on-surface-variant">
                  滿 280 日可領 2 個月生育給付
                </p>
              </div>
              <span className="font-label text-label-md bg-success-tint text-on-success-tint px-2.5 py-1 rounded-sm border border-ink-border">
                已達標
              </span>
            </div>
          )}
        </div>
      </section>

      {/* Couple Reminder Toggles */}
      {profile.partnerBound && (
        <section
          aria-label="到期與政策提醒設定"
          className="bg-light-surface-container-lowest rounded-md border-2 border-ink-border p-4 flex flex-col gap-3"
        >
          <h2 className="font-title text-title-md text-light-on-surface">提醒與通知</h2>

          <label className="flex items-center justify-between gap-3 py-1.5 cursor-pointer">
            <div>
              <p className="font-label text-label-lg">申請截止前 14 天提醒</p>
              <p className="font-label text-label-sm text-light-on-surface-variant">
                避免錯過租金補貼與地方申辦期限
              </p>
            </div>
            <input
              type="checkbox"
              checked={profile.deadlineAlert14d}
              onChange={(e) => updateProfile({ deadlineAlert14d: e.target.checked })}
              className="w-5 h-5 rounded-sm border-2 border-ink-border text-mondrian-blue focus:ring-mondrian-blue"
            />
          </label>

          <label className="flex items-center justify-between gap-3 py-1.5 border-t border-light-outline-variant cursor-pointer">
            <div>
              <p className="font-label text-label-lg">搬遷設籍滿期倒數通知</p>
              <p className="font-label text-label-sm text-light-on-surface-variant">
                追蹤新縣市設籍滿 6～10 個月進度
              </p>
            </div>
            <input
              type="checkbox"
              checked={profile.residencyCountdownAlert}
              onChange={(e) => updateProfile({ residencyCountdownAlert: e.target.checked })}
              className="w-5 h-5 rounded-sm border-2 border-ink-border text-mondrian-blue focus:ring-mondrian-blue"
            />
          </label>

          <label className="flex items-center justify-between gap-3 py-1.5 border-t border-light-outline-variant cursor-pointer">
            <div>
              <p className="font-label text-label-lg">各縣市新制加碼推播</p>
              <p className="font-label text-label-sm text-light-on-surface-variant">
                生育津貼調高或新開辦補助時通知
              </p>
            </div>
            <input
              type="checkbox"
              checked={profile.policyNewsPush}
              onChange={(e) => updateProfile({ policyNewsPush: e.target.checked })}
              className="w-5 h-5 rounded-sm border-2 border-ink-border text-mondrian-blue focus:ring-mondrian-blue"
            />
          </label>
        </section>
      )}

      {/* Customer Service, Settings & Suggested Tools */}
      {profile.partnerBound ? (
        <section
          aria-label="客服與系統設定"
          className="bg-light-surface-container-lowest rounded-md border-2 border-ink-border p-4 flex flex-col gap-3"
        >
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-title text-title-md text-light-on-surface">客服與設定</h2>
            <span className="font-label text-label-sm text-light-on-surface-variant">支援與常用工具</span>
          </div>

          <div className="flex flex-col divide-y divide-light-outline-variant">
            <button
              type="button"
              onClick={() => navigate('customer-support')}
              className="py-2.5 flex items-center justify-between gap-3 text-left hover:bg-light-surface-container-low transition-colors duration-100 cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-sm bg-mondrian-blue text-on-mondrian-blue border-2 border-ink-border flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    support_agent
                  </span>
                </div>
                <div>
                  <p className="font-label text-label-lg text-light-on-surface">線上客服與補助諮詢</p>
                  <p className="font-label text-label-sm text-light-on-surface-variant">
                    資格疑問、文件補件或申辦進度協助
                  </p>
                </div>
              </div>
              <span className="material-symbols-outlined text-[18px] text-light-on-surface-variant shrink-0" aria-hidden="true">
                chevron_right
              </span>
            </button>

            <button
              type="button"
              onClick={() => navigate('settings')}
              className="py-2.5 flex items-center justify-between gap-3 text-left hover:bg-light-surface-container-low transition-colors duration-100 cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-sm bg-mondrian-yellow text-on-mondrian-yellow border-2 border-ink-border flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    settings
                  </span>
                </div>
                <div>
                  <p className="font-label text-label-lg text-light-on-surface">系統設定</p>
                  <p className="font-label text-label-sm text-light-on-surface-variant">
                    帳號安全、通知頻率與隱私權限
                  </p>
                </div>
              </div>
              <span className="material-symbols-outlined text-[18px] text-light-on-surface-variant shrink-0" aria-hidden="true">
                chevron_right
              </span>
            </button>

            <button
              type="button"
              onClick={() => navigate('document-vault')}
              className="py-2.5 flex items-center justify-between gap-3 text-left hover:bg-light-surface-container-low transition-colors duration-100 cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-sm bg-light-surface-container-low text-light-on-surface border-2 border-ink-border flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    folder_shared
                  </span>
                </div>
                <div>
                  <p className="font-label text-label-lg text-light-on-surface">常用證件與文件匣</p>
                  <p className="font-label text-label-sm text-light-on-surface-variant">
                    集中收納戶口名簿、租約與產檢證明
                  </p>
                </div>
              </div>
              <span className="material-symbols-outlined text-[18px] text-light-on-surface-variant shrink-0" aria-hidden="true">
                chevron_right
              </span>
            </button>

            <button
              type="button"
              onClick={() => navigate('subsidy-summary')}
              className="pt-2.5 flex items-center justify-between gap-3 text-left hover:bg-light-surface-container-low transition-colors duration-100 cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-sm bg-light-surface-container-low text-light-on-surface border-2 border-ink-border flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    summarize
                  </span>
                </div>
                <div>
                  <p className="font-label text-label-lg text-light-on-surface">匯出伴侶補助試算摘要</p>
                  <p className="font-label text-label-sm text-light-on-surface-variant">
                    產生縣市比較簡報與搬遷前檢查表
                  </p>
                </div>
              </div>
              <span className="material-symbols-outlined text-[18px] text-light-on-surface-variant shrink-0" aria-hidden="true">
                chevron_right
              </span>
            </button>
          </div>
        </section>
      ) : (
        <section
          aria-label="常用工具與設定"
          className="bg-light-surface-container-lowest rounded-md border-2 border-ink-border p-4 flex flex-col divide-y divide-light-outline-variant"
        >
          <button
            type="button"
            onClick={() => navigate('subsidy-summary')}
            className="pb-2.5 flex items-center justify-between gap-3 text-left hover:bg-light-surface-container-low cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-sm bg-mondrian-blue text-on-mondrian-blue border-2 border-ink-border flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  summarize
                </span>
              </div>
              <div>
                <p className="font-label text-label-lg text-light-on-surface">個人補助試算摘要</p>
                <p className="font-label text-label-sm text-light-on-surface-variant">
                  查看首年可領總額與遷戶檢查表
                </p>
              </div>
            </div>
            <span className="material-symbols-outlined text-[18px] text-light-on-surface-variant shrink-0" aria-hidden="true">
              chevron_right
            </span>
          </button>

          <button
            type="button"
            onClick={() => navigate('document-vault')}
            className="py-2.5 flex items-center justify-between gap-3 text-left hover:bg-light-surface-container-low cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-sm bg-light-surface-container-low text-light-on-surface border-2 border-ink-border flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  folder_shared
                </span>
              </div>
              <div>
                <p className="font-label text-label-lg text-light-on-surface">常用證件與文件匣</p>
                <p className="font-label text-label-sm text-light-on-surface-variant">
                  個人檔案已完整保留
                </p>
              </div>
            </div>
            <span className="material-symbols-outlined text-[18px] text-light-on-surface-variant shrink-0" aria-hidden="true">
              chevron_right
            </span>
          </button>

          <button
            type="button"
            onClick={() => navigate('customer-support')}
            className="py-2.5 flex items-center justify-between gap-3 text-left hover:bg-light-surface-container-low cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-sm bg-mondrian-blue text-on-mondrian-blue border-2 border-ink-border flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  support_agent
                </span>
              </div>
              <div>
                <p className="font-label text-label-lg text-light-on-surface">線上客服與補助諮詢</p>
                <p className="font-label text-label-sm text-light-on-surface-variant">
                  資格疑問或帳號綁定協助
                </p>
              </div>
            </div>
            <span className="material-symbols-outlined text-[18px] text-light-on-surface-variant shrink-0" aria-hidden="true">
              chevron_right
            </span>
          </button>

          <button
            type="button"
            onClick={() => navigate('settings')}
            className="pt-2.5 flex items-center justify-between gap-3 text-left hover:bg-light-surface-container-low cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-sm bg-mondrian-yellow text-on-mondrian-yellow border-2 border-ink-border flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  settings
                </span>
              </div>
              <div>
                <p className="font-label text-label-lg text-light-on-surface">系統設定</p>
                <p className="font-label text-label-sm text-light-on-surface-variant">
                  帳號安全、通知頻率與登出
                </p>
              </div>
            </div>
            <span className="material-symbols-outlined text-[18px] text-light-on-surface-variant shrink-0" aria-hidden="true">
              chevron_right
            </span>
          </button>
        </section>
      )}

      {/* Unbind Action for Couple Mode */}
      {profile.partnerBound && (
        <section aria-label="帳號管理" className="flex flex-col gap-gutter-sm">
          <button
            type="button"
            onClick={() => navigate('partner-unbind')}
            className="w-full py-2.5 px-4 rounded bg-light-surface-container-lowest text-mondrian-red border-2 border-ink-border hover:bg-mondrian-red-tint transition-colors duration-100 text-center cursor-pointer"
          >
            <span className="font-label text-label-lg">解除伴侶共享綁定</span>
          </button>
        </section>
      )}
    </AppShell>
  );
}
