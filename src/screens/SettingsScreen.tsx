import { AppShell, ContextualHeader } from '../components/SharedChrome';
import { useApp } from '../context/AppContext';

export function SettingsScreen() {
  const { profile, updateProfile, clearAppCache, goBack, navigate } = useApp();

  return (
    <AppShell
      activeTab="profile"
      header={
        <ContextualHeader
          title="系統設定"
          subtitle="帳號安全、通知偏好與資料管理"
          backAriaLabel="返回我的頁面"
          onBack={goBack}
          rightSlot={
            <span className="font-label text-label-sm bg-mondrian-blue text-on-mondrian-blue px-2.5 py-1 rounded-sm border border-ink-border shrink-0">
              v1.2.0
            </span>
          }
        />
      }
    >
      {/* Account & Security */}
      <section
        aria-label="帳號與伴侶安全"
        className="bg-light-surface-container-lowest rounded-md border-2 border-ink-border p-4 flex flex-col gap-3"
      >
        <div className="flex items-center justify-between">
          <h2 className="font-title text-title-md text-light-on-surface">
            {profile.partnerBound ? '帳號與伴侶安全' : '帳號與隱私安全'}
          </h2>
          <span className="font-label text-label-sm text-success">已啟用保護</span>
        </div>

        {profile.partnerBound && (
          <label className="flex items-center justify-between gap-3 py-1.5 cursor-pointer">
            <div>
              <p className="font-label text-label-lg">伴侶共同編輯權限</p>
              <p className="font-label text-label-sm text-light-on-surface-variant">
                允許{profile.partnerName}同步新增賬本與補助清單
              </p>
            </div>
            <input
              type="checkbox"
              checked={profile.coupleEditPermission}
              onChange={(e) => updateProfile({ coupleEditPermission: e.target.checked })}
              className="w-5 h-5 rounded-sm border-2 border-ink-border text-mondrian-blue focus:ring-mondrian-blue"
            />
          </label>
        )}

        <label
          className={`flex items-center justify-between gap-3 py-1.5 cursor-pointer ${
            profile.partnerBound ? 'border-t border-light-outline-variant' : ''
          }`}
        >
          <div>
            <p className="font-label text-label-lg">生物辨識快速解鎖</p>
            <p className="font-label text-label-sm text-light-on-surface-variant">
              開啟 App 與證件文件匣時驗證身份
            </p>
          </div>
          <input
            type="checkbox"
            checked={profile.biometricUnlock}
            onChange={(e) => updateProfile({ biometricUnlock: e.target.checked })}
            className="w-5 h-5 rounded-sm border-2 border-ink-border text-mondrian-blue focus:ring-mondrian-blue"
          />
        </label>

        <div className="pt-2 border-t border-light-outline-variant flex items-center justify-between gap-2">
          <div>
            <p className="font-label text-label-lg">手機號碼綁定</p>
            <p className="font-mono text-mono-md text-light-on-surface-variant tabular-nums">
              {profile.phoneMasked}
            </p>
          </div>
          <span className="font-label text-label-sm bg-success-tint text-on-success-tint px-2 py-0.5 rounded-sm border border-ink-border">
            已驗證
          </span>
        </div>
      </section>

      {/* Sync & Display Preferences */}
      <section
        aria-label="資料同步與顯示偏好"
        className="bg-light-surface-container-lowest rounded-md border-2 border-ink-border p-4 flex flex-col gap-3"
      >
        <h2 className="font-title text-title-md text-light-on-surface">資料同步與顯示</h2>

        <div className="flex flex-col divide-y divide-light-outline-variant">
          <div className="py-2.5 flex items-center justify-between gap-2">
            <div>
              <p className="font-label text-label-lg">補助政策更新頻率</p>
              <p className="font-label text-label-sm text-light-on-surface-variant">
                自動同步中央與各縣市最新辦法
              </p>
            </div>
            <select
              aria-label="補助政策更新頻率"
              value={profile.policySyncFreq}
              onChange={(e) =>
                updateProfile({
                  policySyncFreq: e.target.value as '每日自動' | '每週更新' | '僅 Wi-Fi',
                })
              }
              className="rounded-sm border border-ink-border bg-light-surface-container-low font-body text-body-md py-1.5 px-2.5"
            >
              <option value="每日自動">每日自動</option>
              <option value="每週更新">每週更新</option>
              <option value="僅 Wi-Fi">僅 Wi-Fi</option>
            </select>
          </div>

          <div className="pt-2.5 flex items-center justify-between gap-2">
            <div>
              <p className="font-label text-label-lg">金額顯示格式</p>
              <p className="font-label text-label-sm text-light-on-surface-variant">
                首頁與地圖試算數字格式
              </p>
            </div>
            <select
              aria-label="金額顯示格式"
              value={profile.currencyFormat}
              onChange={(e) =>
                updateProfile({
                  currencyFormat: e.target.value as '完整新台幣 (NT$)' | '萬元簡稱',
                })
              }
              className="rounded-sm border border-ink-border bg-light-surface-container-low font-body text-body-md py-1.5 px-2.5"
            >
              <option value="完整新台幣 (NT$)">完整新台幣 (NT$)</option>
              <option value="萬元簡稱">萬元簡稱</option>
            </select>
          </div>
        </div>
      </section>

      {/* Storage & Legal */}
      <section
        aria-label="儲存空間與條款"
        className="bg-light-surface-container-lowest rounded-md border-2 border-ink-border p-4 flex flex-col divide-y divide-light-outline-variant"
      >
        <button
          type="button"
          onClick={clearAppCache}
          className="pb-2.5 flex items-center justify-between gap-2 text-left hover:bg-light-surface-container-low cursor-pointer"
        >
          <div>
            <p className="font-label text-label-lg">清除暫存資料</p>
            <p className="font-label text-label-sm text-light-on-surface-variant">
              {profile.cacheSizeMb === 0
                ? '已清理完成（0 MB）'
                : `目前佔用 ${profile.cacheSizeMb} MB`}
            </p>
          </div>
          <span className="font-label text-label-sm text-mondrian-blue">立即清理</span>
        </button>

        <button
          type="button"
          onClick={() => navigate('privacy-policy')}
          className="py-2.5 flex items-center justify-between gap-2 text-left hover:bg-light-surface-container-low cursor-pointer"
        >
          <span className="font-label text-label-lg">隱私權政策與服務條款</span>
          <span className="material-symbols-outlined text-[18px] text-light-on-surface-variant" aria-hidden="true">
            chevron_right
          </span>
        </button>

        <div className="pt-2.5 flex items-center justify-between gap-2">
          <span className="font-label text-label-lg">政府資料來源更新</span>
          <span className="font-mono text-mono-md text-light-on-surface-variant tabular-nums">
            2026/12/14
          </span>
        </div>
      </section>

      {/* Sign Out */}
      <section aria-label="帳號登出" className="flex flex-col gap-gutter-sm">
        <button
          type="button"
          onClick={() => {
            updateProfile({ loggedIn: false });
            navigate('auth-login');
          }}
          className="w-full py-2.5 px-4 rounded bg-light-surface-container-lowest text-mondrian-red border-2 border-ink-border hover:bg-mondrian-red-tint transition-colors duration-100 text-center cursor-pointer"
        >
          <span className="font-label text-label-lg">登出目前帳號</span>
        </button>
      </section>
    </AppShell>
  );
}

export function InAppPrivacyPolicyScreen() {
  const { goBack } = useApp();

  return (
    <AppShell
      activeTab="profile"
      header={
        <ContextualHeader
          title="隱私權政策與條款"
          subtitle="版本 2026.12 · 繁體中文版"
          backAriaLabel="返回系統設定"
          onBack={goBack}
          rightSlot={
            <span className="font-label text-label-sm bg-success-tint text-on-success-tint px-2 py-0.5 rounded-sm border border-ink-border shrink-0">
              已同意
            </span>
          }
        />
      }
    >
      {/* Summary Banner */}
      <article className="bg-mondrian-blue text-on-mondrian-blue rounded-md border-2 border-ink-border mondrian-shadow p-4 flex flex-col gap-2">
        <div className="flex items-center justify-between gap-2">
          <span className="font-label text-label-md opacity-90">伴侶資料安全承諾</span>
          <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
            verified_user
          </span>
        </div>
        <p className="font-headline text-headline-md">最小化蒐集與端對端加密</p>
        <p className="font-body text-body-md opacity-90">
          藍圖賬僅於試算補助資格時使用您的設籍與所得區間，不會販售或提供第三方行銷使用。
        </p>
      </article>

      {/* Clause 1 */}
      <section
        aria-label="資料蒐集與伴侶共享"
        className="bg-light-surface-container-lowest rounded-md border-2 border-ink-border p-4 flex flex-col gap-2"
      >
        <h2 className="font-title text-title-md text-light-on-surface">1. 資料蒐集與伴侶共享</h2>
        <ul className="list-disc pl-5 flex flex-col gap-1.5 font-body text-body-md text-light-on-surface-variant">
          <li>僅儲存試算所需之戶籍縣市、設籍月數與所得級距。</li>
          <li>伴侶共同賬本與申請進度僅於雙方授權綁定後同步。</li>
          <li>您可隨時於設定頁面解除綁定或清除本機暫存。</li>
        </ul>
      </section>

      {/* Clause 2 */}
      <section
        aria-label="文件匣加密儲存"
        className="bg-light-surface-container-lowest rounded-md border-2 border-ink-border p-4 flex flex-col gap-2"
      >
        <h2 className="font-title text-title-md text-light-on-surface">2. 證件與文件匣保護</h2>
        <ul className="list-disc pl-5 flex flex-col gap-1.5 font-body text-body-md text-light-on-surface-variant">
          <li>上傳之身分證、戶口名簿與租約影像皆採 AES-256 加密儲存。</li>
          <li>文件僅供您於補助申辦時自行調閱或整理，系統不會自動代為送件。</li>
        </ul>
      </section>

      {/* Clause 3 */}
      <section
        aria-label="補助試算免責聲明"
        className="bg-light-surface-container-lowest rounded-md border-2 border-ink-border p-4 flex flex-col gap-2"
      >
        <h2 className="font-title text-title-md text-light-on-surface">3. 政策試算免責聲明</h2>
        <p className="font-body text-body-md text-light-on-surface-variant">
          本服務彙整內政部、衛福部及各縣市政府公開資料進行試算，實際補助金額與核定結果仍以各受理機關最新公告與審核為準。
        </p>
      </section>
    </AppShell>
  );
}
