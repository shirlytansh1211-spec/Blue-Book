import { useState } from 'react';
import { AppShell, ContextualHeader } from '../components/SharedChrome';
import { useApp } from '../context/AppContext';

export function CustomerSupportScreen() {
  const { profile, supportMessages, sendSupportMessage, goBack, navigate } = useApp();
  const [draft, setDraft] = useState('');

  const quickQuestions = [
    { label: '無房東同意書可申請租補？', full: '租屋補貼沒有房東同意書也能申請嗎？' },
    { label: '生育給付與獎勵金可併領？', full: '勞保生育給付跟地方生育獎勵金可以同時領嗎？' },
    { label: '遷戶籍與托育補助', full: '遷戶籍後多久會影響托育補助？' },
  ];

  const handleSend = () => {
    if (!draft.trim()) return;
    sendSupportMessage(draft);
    setDraft('');
  };

  return (
    <AppShell
      activeTab="profile"
      header={
        <ContextualHeader
          title="線上客服與補助諮詢"
          subtitle="藍圖賬專員 · 平均 3 分鐘回覆"
          backAriaLabel="返回我的頁面"
          onBack={goBack}
          rightSlot={
            <span className="font-label text-label-sm bg-success-tint text-on-success-tint px-2 py-0.5 rounded-sm border border-ink-border shrink-0">
              服務中
            </span>
          }
        />
      }
    >
      {/* Quick FAQ Chips */}
      <section aria-label="常見補助問題快選" className="flex flex-col gap-2">
        <span className="font-label text-label-md text-light-on-surface-variant">常見問題快選</span>
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {quickQuestions.map((q) => (
            <button
              key={q.label}
              type="button"
              onClick={() => sendSupportMessage(q.full)}
              className="shrink-0 px-3 py-1.5 rounded-sm bg-light-surface-container-lowest text-light-on-surface border border-ink-border hover:bg-mondrian-yellow-tint cursor-pointer"
            >
              <span className="font-label text-label-sm">{q.label}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Chat Thread */}
      <section aria-label="客服對話紀錄" className="flex flex-col gap-gutter-md flex-1">
        {supportMessages.map((msg, idx) => {
          if (msg.sender === 'user') {
            return (
              <div key={msg.id} className="flex justify-end">
                <div className="max-w-[85%] bg-mondrian-blue text-on-mondrian-blue rounded-md border-2 border-ink-border mondrian-shadow p-3">
                  <p className="font-body text-body-md">{msg.text}</p>
                </div>
              </div>
            );
          }

          const displayGreeting =
            idx === 0 && !profile.partnerBound
              ? '您好，陳先生！請問今天想了解哪一項婚育補助資格、文件補件，或跨縣市搬遷條件呢？'
              : msg.text;

          return (
            <div key={msg.id} className="flex items-start gap-2.5 max-w-[92%]">
              <div className="w-8 h-8 rounded-sm bg-mondrian-yellow text-on-mondrian-yellow border-2 border-ink-border flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  support_agent
                </span>
              </div>
              <div className="bg-light-surface-container-lowest rounded-md border-2 border-ink-border p-3 flex flex-col gap-2">
                <span className="font-label text-label-sm text-mondrian-blue">藍圖賬補助專員</span>
                {displayGreeting && (
                  <p className="font-body text-body-md text-light-on-surface">{displayGreeting}</p>
                )}
                {msg.bullets && (
                  <ul className="font-body text-body-md text-light-on-surface list-disc pl-4 space-y-1">
                    {msg.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                )}
                {msg.actionLabel && msg.actionRoute && (
                  <button
                    type="button"
                    onClick={() => navigate(msg.actionRoute!)}
                    className="self-start inline-flex items-center gap-1 px-3 py-1.5 rounded-sm bg-mondrian-yellow text-on-mondrian-yellow border border-ink-border hover:bg-mondrian-yellow-tint cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                      calculate
                    </span>
                    <span className="font-label text-label-sm">{msg.actionLabel}</span>
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </section>

      {/* Message Composer */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSend();
        }}
        aria-label="發送諮詢訊息"
        className="bg-light-surface-container-lowest rounded-md border-2 border-ink-border p-2.5 flex items-center gap-2"
      >
        <input
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="輸入您的補助或申請問題..."
          className="flex-1 border-0 bg-transparent font-body text-body-md text-light-on-surface focus:ring-0 p-1"
        />
        <button
          type="submit"
          aria-label="傳送訊息"
          className="inline-flex items-center justify-center w-9 h-9 rounded bg-mondrian-blue text-on-mondrian-blue border-2 border-ink-border hover:bg-light-primary transition-colors duration-100 cursor-pointer"
        >
          <span className="material-symbols-outlined text-[18px]">send</span>
        </button>
      </form>
    </AppShell>
  );
}
