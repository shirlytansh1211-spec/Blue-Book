import { useState } from 'react';
import { AppShell, ContextualHeader } from '../components/SharedChrome';
import { useApp } from '../context/AppContext';

export function SubsidyApplyScreen() {
  const { profile, documents, markSubsidySubmitted, markSoloSubsidySubmitted, navigate } = useApp();
  const [submitted, setSubmitted] = useState(false);

  const bankDoc = documents.find((d) => d.id === 'doc-bank');
  const householdDoc = documents.find((d) => d.id === 'doc-household');
  const leaseDoc = documents.find((d) => d.id === 'doc-lease');

  const docRows = [
    { label: '郵局或銀行存摺封面', ready: bankDoc?.ready ?? true },
    { label: '新式戶口名簿（結婚記事）', ready: householdDoc?.ready ?? true },
    { label: '房屋租賃契約書（含簽章頁）', ready: leaseDoc?.ready ?? false },
  ];

  const handleSubmit = () => {
    markSubsidySubmitted('trk-rent');
    setSubmitted(true);
  };

  if (!profile.partnerBound) {
    const soloDocRows = [
      { label: '個人身分證與健保卡卡號', ready: true },
      { label: '國泰世華個人存摺封面', ready: bankDoc?.ready ?? true },
      { label: '套房租賃契約書（含簽章頁）', ready: leaseDoc?.ready ?? false },
    ];

    const handleSoloSubmit = () => {
      markSoloSubsidySubmitted('solo-trk-rent');
      setSubmitted(true);
    };

    return (
      <AppShell
        activeTab="subsidies"
        header={
          <ContextualHeader
            title="個人線上申請導引"
            subtitle="300 億元單身青年租金補貼"
            backAriaLabel="返回補助清單"
            onBack={() => navigate('subsidies')}
            rightSlot={
              <span className="font-label text-label-sm bg-mondrian-red text-on-mondrian-red px-2 py-0.5 rounded-sm border border-ink-border shrink-0">
                剩餘 14 天
              </span>
            }
          />
        }
      >
        {submitted && (
          <div
            role="status"
            className="bg-success-tint text-on-success-tint rounded-md border-2 border-ink-border px-3.5 py-2.5 flex items-center gap-2"
          >
            <span className="material-symbols-outlined text-[18px] shrink-0" aria-hidden="true">
              check_circle
            </span>
            <span className="font-label text-label-md">
              已更新為「審核中」，將追蹤個人入帳進度
            </span>
          </div>
        )}

        <article className="bg-mondrian-blue text-on-mondrian-blue rounded-md border-2 border-ink-border mondrian-shadow p-4 flex flex-col gap-2">
          <div className="flex items-center justify-between gap-2">
            <span className="font-label text-label-md opacity-90">內政部國土管理署線上受理</span>
            <span className="font-label text-label-sm bg-mondrian-yellow text-on-mondrian-yellow px-2 py-0.5 rounded-sm border border-ink-border shrink-0">
              單身 1.2 倍
            </span>
          </div>
          <p className="font-display text-display-lg-mobile tabular-nums">$3,600 / 月</p>
          <p className="font-body text-body-md opacity-90">
            僅需個人身分證、存摺封面與租約影本即可送件
          </p>
        </article>

        <section
          aria-label="個人申請文件檢核"
          className="bg-light-surface-container-lowest rounded-md border-2 border-ink-border p-4 flex flex-col gap-3"
        >
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-title text-title-md text-light-on-surface">個人申請文件檢核</h2>
            <button
              type="button"
              onClick={() => navigate('document-vault')}
              className="font-label text-label-sm text-mondrian-blue hover:underline shrink-0 cursor-pointer"
            >
              開啟文件匣
            </button>
          </div>

          <div className="flex flex-col divide-y divide-light-outline-variant">
            {soloDocRows.map((row) => (
              <div key={row.label} className="py-2.5 flex items-center justify-between gap-2">
                <span className="font-body text-body-md">{row.label}</span>
                {row.ready ? (
                  <span className="font-label text-label-sm bg-success-tint text-on-success-tint px-2 py-0.5 rounded-sm shrink-0">
                    已備齊
                  </span>
                ) : (
                  <span className="font-label text-label-sm bg-mondrian-red-tint text-on-mondrian-red-tint px-2 py-0.5 rounded-sm border border-mondrian-red shrink-0">
                    待補件
                  </span>
                )}
              </div>
            ))}
          </div>
        </section>

        <section aria-label="個人申請操作" className="flex flex-col gap-gutter-sm">
          <button
            type="button"
            onClick={handleSoloSubmit}
            className="w-full py-3 px-4 rounded bg-mondrian-blue text-on-mondrian-blue border-2 border-ink-border mondrian-shadow flex items-center justify-center gap-2 hover:bg-light-primary transition-colors duration-100 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              task_alt
            </span>
            <span className="font-label text-label-lg">標記為已送出個人申請</span>
          </button>

          <button
            type="button"
            onClick={() => navigate('document-upload')}
            className="w-full py-2.5 px-4 rounded bg-mondrian-yellow text-on-mondrian-yellow border-2 border-ink-border flex items-center justify-center gap-2 hover:bg-mondrian-yellow-tint transition-colors duration-100 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              upload_file
            </span>
            <span className="font-label text-label-lg">立即補齊租賃契約書</span>
          </button>
        </section>
      </AppShell>
    );
  }

  return (
    <AppShell
      activeTab="subsidies"
      header={
        <ContextualHeader
          title="線上申請導引"
          subtitle="300 億元中央擴大租金補貼"
          backAriaLabel="返回補助清單"
          onBack={() => navigate('subsidies')}
          rightSlot={
            <span className="font-label text-label-sm bg-mondrian-red text-on-mondrian-red px-2 py-0.5 rounded-sm border border-ink-border shrink-0">
              剩餘 14 天
            </span>
          }
        />
      }
    >
      {/* Inline Submission Toast */}
      {submitted && (
        <div
          role="status"
          className="bg-success-tint text-on-success-tint rounded-md border-2 border-ink-border px-3.5 py-2.5 flex items-center gap-2"
        >
          <span className="material-symbols-outlined text-[18px] shrink-0" aria-hidden="true">
            check_circle
          </span>
          <span className="font-label text-label-md">
            已更新為「審核中」，將於 14 個工作天後提醒您
          </span>
        </div>
      )}

      {/* Subsidy Hero */}
      <article className="bg-mondrian-blue text-on-mondrian-blue rounded-md border-2 border-ink-border mondrian-shadow p-4 flex flex-col gap-2">
        <div className="flex items-center justify-between gap-2">
          <span className="font-label text-label-md opacity-90">內政部國土管理署線上受理</span>
          <span className="font-label text-label-sm bg-mondrian-yellow text-on-mondrian-yellow px-2 py-0.5 rounded-sm border border-ink-border shrink-0">
            新婚 1.3 倍加碼
          </span>
        </div>
        <p className="font-display text-display-lg-mobile tabular-nums">$6,500 / 月</p>
        <p className="font-body text-body-md opacity-90">
          線上送件約 5 分鐘，無需臨櫃排隊即可完成申請
        </p>
      </article>

      {/* Step 1: Document Check */}
      <section
        aria-label="步驟一：備妥證件"
        className="bg-light-surface-container-lowest rounded-md border-2 border-ink-border p-4 flex flex-col gap-3"
      >
        <div className="flex items-center justify-between gap-2">
          <h2 className="font-title text-title-md text-light-on-surface">步驟 1：確認必備文件</h2>
          <button
            type="button"
            onClick={() => navigate('document-vault')}
            className="font-label text-label-sm text-mondrian-blue hover:underline shrink-0 cursor-pointer"
          >
            開啟文件匣
          </button>
        </div>

        <div className="flex flex-col divide-y divide-light-outline-variant">
          {docRows.map((row) => (
            <div key={row.label} className="py-2.5 flex items-center justify-between gap-2">
              <span className="font-body text-body-md">{row.label}</span>
              {row.ready ? (
                <span className="font-label text-label-sm bg-success-tint text-on-success-tint px-2 py-0.5 rounded-sm shrink-0">
                  已備齊
                </span>
              ) : (
                <span className="font-label text-label-sm bg-mondrian-red-tint text-on-mondrian-red-tint px-2 py-0.5 rounded-sm border border-mondrian-red shrink-0">
                  待補件
                </span>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Step 2: Online Portal Info */}
      <section
        aria-label="步驟二：線上填寫資料"
        className="bg-light-surface-container-lowest rounded-md border-2 border-ink-border p-4 flex flex-col gap-2"
      >
        <h2 className="font-title text-title-md text-light-on-surface">步驟 2：填寫官方申請表單</h2>
        <ol className="list-decimal pl-5 flex flex-col gap-1.5 font-body text-body-md text-light-on-surface-variant">
          <li>進入「內政部 300 億元中央擴大租金補貼」專區。</li>
          <li>使用健保卡卡號或自然人憑證完成身分驗證。</li>
          <li>上傳租約影本與存摺封面，確認「新婚加碼」欄位已勾選。</li>
        </ol>
      </section>

      {/* Action Buttons */}
      <section aria-label="申請進度操作" className="flex flex-col gap-gutter-sm">
        <button
          type="button"
          onClick={handleSubmit}
          className="w-full py-3 px-4 rounded bg-mondrian-blue text-on-mondrian-blue border-2 border-ink-border mondrian-shadow flex items-center justify-center gap-2 hover:bg-light-primary transition-colors duration-100 cursor-pointer"
        >
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
            task_alt
          </span>
          <span className="font-label text-label-lg">標記為已送出申請</span>
        </button>

        <button
          type="button"
          onClick={() => navigate('document-vault')}
          className="w-full py-2.5 px-4 rounded bg-mondrian-yellow text-on-mondrian-yellow border-2 border-ink-border flex items-center justify-center gap-2 hover:bg-mondrian-yellow-tint transition-colors duration-100 cursor-pointer"
        >
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
            upload_file
          </span>
          <span className="font-label text-label-lg">先去補齊租賃契約書</span>
        </button>
      </section>
    </AppShell>
  );
}
