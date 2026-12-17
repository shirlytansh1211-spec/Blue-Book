import { useState } from 'react';
import { AppShell, ContextualHeader } from '../components/SharedChrome';
import { useApp } from '../context/AppContext';

export function PartnerBindScreen() {
  const { profile, bindPartner, goBack, navigate } = useApp();
  const [partnerCode, setPartnerCode] = useState('BP-2026-LN');
  const [copiedBanner, setCopiedBanner] = useState(false);

  const handleCopy = () => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(profile.inviteCode || 'BP-2026-CH').catch(() => {});
    }
    setCopiedBanner(true);
  };

  return (
    <AppShell
      activeTab="profile"
      header={
        <ContextualHeader
          title="綁定伴侶邀請碼"
          subtitle="同步共同賬本與婚育補助進度"
          backAriaLabel="返回個人頁面"
          onBack={goBack}
          rightSlot={
            <span className="font-label text-label-sm bg-mondrian-yellow-tint text-on-mondrian-yellow-tint px-2 py-0.5 rounded-sm border border-ink-border shrink-0">
              雙人共享
            </span>
          }
        />
      }
    >
      {copiedBanner && (
        <div
          role="status"
          className="bg-success-tint text-on-success-tint rounded-md border-2 border-ink-border px-3.5 py-2.5 flex items-center gap-2"
        >
          <span className="material-symbols-outlined text-[18px] shrink-0" aria-hidden="true">
            check_circle
          </span>
          <span className="font-label text-label-md">
            已複製您的專屬邀請碼 {profile.inviteCode || 'BP-2026-CH'}
          </span>
        </div>
      )}

      {/* My Invite Code Card */}
      <article className="bg-mondrian-blue text-on-mondrian-blue rounded-md border-2 border-ink-border mondrian-shadow p-4 flex flex-col gap-3">
        <div className="flex items-center justify-between gap-2">
          <span className="font-label text-label-md opacity-90">我的伴侶邀請碼</span>
          <span className="font-label text-label-sm bg-mondrian-yellow text-on-mondrian-yellow px-2 py-0.5 rounded-sm border border-ink-border shrink-0">
            24 小時有效
          </span>
        </div>

        <div className="flex items-center justify-between gap-3 bg-light-surface-container-lowest text-light-on-surface rounded-sm border-2 border-ink-border px-3.5 py-2.5">
          <span className="font-mono text-mono-lg tracking-wider tabular-nums">
            {profile.inviteCode || 'BP-2026-CH'}
          </span>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-sm bg-mondrian-blue text-on-mondrian-blue border border-ink-border shrink-0 hover:bg-light-primary transition-colors duration-100 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
              content_copy
            </span>
            <span className="font-label text-label-sm">複製</span>
          </button>
        </div>

        <p className="font-body text-body-md opacity-90">
          請伴侶於登入後的「綁定伴侶」頁面輸入此邀請碼，即可恢復共享。
        </p>
      </article>

      {/* Enter Partner Code Form */}
      <section
        aria-label="輸入對方邀請碼"
        className="bg-light-surface-container-lowest rounded-md border-2 border-ink-border p-4 flex flex-col gap-3.5"
      >
        <div className="flex flex-col gap-1">
          <h2 className="font-title text-title-md text-light-on-surface">或輸入對方的邀請碼</h2>
          <p className="font-body text-body-md text-light-on-surface-variant">
            綁定後雙方將合併計算家庭所得與共同賬本
          </p>
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="partner-invite-input" className="font-label text-label-md text-light-on-surface">
            伴侶邀請碼
          </label>
          <input
            id="partner-invite-input"
            type="text"
            value={partnerCode}
            onChange={(e) => setPartnerCode(e.target.value)}
            placeholder="例如：BP-2026-LN"
            className="w-full rounded-sm border-2 border-ink-border bg-light-surface-container-low font-mono text-mono-md text-light-on-surface px-3 py-2.5 focus:ring-mondrian-blue focus:border-mondrian-blue"
          />
        </div>

        <button
          type="button"
          onClick={() => {
            bindPartner(partnerCode);
            navigate('my-profile');
          }}
          className="w-full py-3 px-4 rounded bg-mondrian-blue text-on-mondrian-blue border-2 border-ink-border mondrian-shadow flex items-center justify-center gap-2 hover:bg-light-primary transition-colors duration-100 cursor-pointer"
        >
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
            link
          </span>
          <span className="font-label text-label-lg">確認建立伴侶共享</span>
        </button>
      </section>
    </AppShell>
  );
}

export function PartnerUnbindScreen() {
  const { profile, unbindPartner, goBack, navigate } = useApp();
  const [reason, setReason] = useState('暫時改為個人試算與記賬');
  const [confirmed, setConfirmed] = useState(false);

  return (
    <AppShell
      activeTab="profile"
      header={
        <ContextualHeader
          title="解除伴侶共享綁定"
          subtitle={`目前綁定：${profile.name} & ${profile.partnerName}`}
          backAriaLabel="返回我"
          onBack={goBack}
          rightSlot={
            <span className="font-label text-label-sm bg-mondrian-red-tint text-on-mondrian-red-tint px-2 py-0.5 rounded-sm border border-mondrian-red shrink-0">
              權限變更
            </span>
          }
        />
      }
    >
      <article className="bg-mondrian-red text-on-mondrian-red rounded-md border-2 border-ink-border mondrian-shadow p-4 flex flex-col gap-2">
        <div className="flex items-center justify-between gap-2">
          <span className="font-label text-label-md opacity-90">伴侶共享狀態變更</span>
          <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
            link_off
          </span>
        </div>
        <h2 className="font-headline text-headline-md">確認解除伴侶帳號同步？</h2>
        <p className="font-body text-body-md opacity-90">
          解除後雙方將停止同步共同賬本與申請進度，個人證件與試算條件仍會完整保留。
        </p>
      </article>

      {/* Impact Breakdown */}
      <section
        aria-label="解除綁定影響說明"
        className="bg-light-surface-container-lowest rounded-md border-2 border-ink-border p-4 flex flex-col gap-3"
      >
        <h3 className="font-title text-title-md text-light-on-surface">解除後的資料處理</h3>

        <div className="flex flex-col divide-y divide-light-outline-variant">
          <div className="py-2.5 flex items-start justify-between gap-3">
            <div className="flex flex-col">
              <span className="font-label text-label-lg text-light-on-surface">共同賬本與申請進度</span>
              <span className="font-label text-label-sm text-light-on-surface-variant">
                雙方將不再即時同步收支與補助打卡
              </span>
            </div>
            <span className="font-label text-label-sm bg-mondrian-red-tint text-on-mondrian-red-tint px-2 py-0.5 rounded-sm border border-mondrian-red shrink-0">
              停止同步
            </span>
          </div>

          <div className="py-2.5 flex items-start justify-between gap-3">
            <div className="flex flex-col">
              <span className="font-label text-label-lg text-light-on-surface">常用證件與文件匣</span>
              <span className="font-label text-label-sm text-light-on-surface-variant">
                已上傳的掃描檔案保留於各自帳號
              </span>
            </div>
            <span className="font-label text-label-sm bg-success-tint text-on-success-tint px-2 py-0.5 rounded-sm shrink-0">
              完整保留
            </span>
          </div>

          <div className="pt-2.5 flex items-start justify-between gap-3">
            <div className="flex flex-col">
              <span className="font-label text-label-lg text-light-on-surface">重新綁定權限</span>
              <span className="font-label text-label-sm text-light-on-surface-variant">
                日後可透過新的邀請碼再次建立共享
              </span>
            </div>
            <span className="font-label text-label-sm bg-mondrian-blue-tint text-on-mondrian-blue-tint px-2 py-0.5 rounded-sm border border-ink-border shrink-0">
              隨時恢復
            </span>
          </div>
        </div>
      </section>

      {/* Reason & Confirmation */}
      <section
        aria-label="解除原因與確認"
        className="bg-light-surface-container-lowest rounded-md border-2 border-ink-border p-4 flex flex-col gap-3"
      >
        <div className="flex flex-col gap-1.5">
          <label htmlFor="unbind-reason" className="font-label text-label-md text-light-on-surface">
            解除原因（選填）
          </label>
          <select
            id="unbind-reason"
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            className="w-full rounded-sm border-2 border-ink-border bg-light-surface-container-low font-body text-body-md text-light-on-surface px-3 py-2 focus:ring-mondrian-blue focus:border-mondrian-blue"
          >
            <option value="暫時改為個人試算與記賬">暫時改為個人試算與記賬</option>
            <option value="伴侶更換註冊帳號">伴侶更換註冊帳號</option>
            <option value="其他原因">其他原因</option>
          </select>
        </div>

        <label className="flex items-start gap-2.5 pt-1 cursor-pointer">
          <input
            type="checkbox"
            checked={confirmed}
            onChange={(e) => setConfirmed(e.target.checked)}
            className="mt-0.5 w-4 h-4 rounded-sm border-2 border-ink-border text-mondrian-red focus:ring-mondrian-red"
          />
          <span className="font-body text-body-md text-light-on-surface">
            我已了解解除綁定後，伴侶共同賬本將停止即時同步
          </span>
        </label>
      </section>

      {/* Action Buttons */}
      <section aria-label="確認或取消解除" className="flex flex-col gap-gutter-sm">
        <button
          type="button"
          disabled={!confirmed}
          onClick={() => {
            unbindPartner();
            navigate('partner-unbind-complete');
          }}
          className={`w-full py-3 px-4 rounded border-2 border-ink-border flex items-center justify-center gap-2 transition-colors duration-100 ${
            confirmed
              ? 'bg-mondrian-red text-on-mondrian-red mondrian-shadow hover:bg-light-secondary cursor-pointer'
              : 'bg-light-surface-container text-light-on-surface-variant cursor-not-allowed'
          }`}
        >
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
            link_off
          </span>
          <span className="font-label text-label-lg">確認解除伴侶共享綁定</span>
        </button>

        <button
          type="button"
          onClick={goBack}
          className="w-full py-2.5 px-4 rounded bg-light-surface-container-lowest text-light-on-surface border-2 border-ink-border text-center hover:bg-light-surface-container-low transition-colors duration-100 cursor-pointer"
        >
          <span className="font-label text-label-lg">保留綁定並返回</span>
        </button>
      </section>
    </AppShell>
  );
}

export function PartnerUnbindCompleteScreen() {
  const { profile, documents, navigate } = useApp();

  return (
    <AppShell
      activeTab="profile"
      header={
        <header className="sticky top-0 z-20 bg-light-surface-container-lowest border-b-2 border-ink-border px-page-margin lg:px-6 py-3 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => navigate('my-profile')}
              aria-label="前往個人頁面"
              className="inline-flex items-center justify-center w-9 h-9 rounded bg-light-surface-container-lowest text-light-on-surface border-2 border-ink-border hover:bg-mondrian-yellow-tint transition-colors duration-100 shrink-0 cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]">close</span>
            </button>
            <div className="flex flex-col">
              <h1 className="font-title text-title-md text-light-on-surface leading-none">解除綁定完成</h1>
              <p className="font-label text-label-sm text-light-on-surface-variant mt-0.5">
                已切換為個人試算模式
              </p>
            </div>
          </div>

          <span className="font-label text-label-sm bg-success-tint text-on-success-tint px-2 py-0.5 rounded-sm border border-ink-border shrink-0">
            已完成
          </span>
        </header>
      }
    >
      {/* Completion Hero */}
      <article className="bg-mondrian-blue text-on-mondrian-blue rounded-md border-2 border-ink-border mondrian-shadow p-4 flex flex-col gap-2.5">
        <div className="flex items-center justify-between gap-2">
          <span className="font-label text-label-md opacity-90">帳號狀態更新</span>
          <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
            check_circle
          </span>
        </div>
        <p className="font-headline text-headline-md">已解除伴侶共享綁定</p>
        <p className="font-body text-body-md opacity-90">
          {profile.name}，您已切換為個人試算與記賬模式，原伴侶帳號將不再同步您的最新資料。
        </p>
      </article>

      {/* Post-Unbind Status Summary */}
      <section
        aria-label="解除後帳號狀態"
        className="bg-light-surface-container-lowest rounded-md border-2 border-ink-border p-4 flex flex-col gap-3"
      >
        <h2 className="font-title text-title-md text-light-on-surface">資料與權限確認</h2>

        <div className="flex flex-col divide-y divide-light-outline-variant">
          <div className="py-2 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <span className="material-symbols-outlined text-[18px] text-success" aria-hidden="true">
                folder_shared
              </span>
              <span className="font-body text-body-md">
                個人證件與文件匣（{documents.length} 份）
              </span>
            </div>
            <span className="font-label text-label-sm bg-success-tint text-on-success-tint px-2 py-0.5 rounded-sm shrink-0">
              已保留
            </span>
          </div>

          <div className="py-2 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <span className="material-symbols-outlined text-[18px] text-success" aria-hidden="true">
                tune
              </span>
              <span className="font-body text-body-md">{profile.cityName}設籍與租屋試算條件</span>
            </div>
            <span className="font-label text-label-sm bg-success-tint text-on-success-tint px-2 py-0.5 rounded-sm shrink-0">
              已保留
            </span>
          </div>

          <div className="pt-2 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <span className="material-symbols-outlined text-[18px] text-mondrian-red" aria-hidden="true">
                sync_disabled
              </span>
              <span className="font-body text-body-md">伴侶共同賬本即時同步</span>
            </div>
            <span className="font-label text-label-sm bg-mondrian-red-tint text-on-mondrian-red-tint px-2 py-0.5 rounded-sm border border-mondrian-red shrink-0">
              已停止
            </span>
          </div>
        </div>
      </section>

      {/* Next Actions */}
      <section aria-label="下一步操作" className="flex flex-col gap-gutter-sm">
        <button
          type="button"
          onClick={() => navigate('my-profile')}
          className="w-full py-3 px-4 rounded bg-mondrian-blue text-on-mondrian-blue border-2 border-ink-border mondrian-shadow flex items-center justify-center gap-2 hover:bg-light-primary transition-colors duration-100 cursor-pointer"
        >
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
            person
          </span>
          <span className="font-label text-label-lg">進入個人版「我」頁面</span>
        </button>

        <button
          type="button"
          onClick={() => navigate('partner-bind')}
          className="w-full py-2.5 px-4 rounded bg-mondrian-yellow text-on-mondrian-yellow border-2 border-ink-border flex items-center justify-center gap-2 hover:bg-mondrian-yellow-tint transition-colors duration-100 cursor-pointer"
        >
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
            group_add
          </span>
          <span className="font-label text-label-lg">重新綁定伴侶邀請碼</span>
        </button>
      </section>
    </AppShell>
  );
}
