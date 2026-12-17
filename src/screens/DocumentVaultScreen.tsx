import { useState } from 'react';
import { AppShell, ContextualHeader } from '../components/SharedChrome';
import { useApp } from '../context/AppContext';

export function DocumentVaultScreen() {
  const { documents, toggleDocumentReady, goBack, navigate } = useApp();
  const [filter, setFilter] = useState<'all' | 'ready' | 'missing'>('all');

  const readyCount = documents.filter((d) => d.ready).length;
  const missingCount = documents.length - readyCount;
  const pct = Math.round((readyCount / documents.length) * 100);

  const filteredDocs = documents.filter((doc) => {
    if (filter === 'ready') return doc.ready;
    if (filter === 'missing') return !doc.ready;
    return true;
  });

  const iconContainerClass = (ready: boolean, tone?: 'red' | 'blue' | 'yellow') => {
    if (!ready || tone === 'red') {
      return 'bg-mondrian-red text-on-mondrian-red border-2 border-ink-border';
    }
    if (tone === 'yellow') {
      return 'bg-mondrian-yellow-tint text-on-mondrian-yellow-tint border border-ink-border';
    }
    return 'bg-mondrian-blue-tint text-on-mondrian-blue-tint border border-ink-border';
  };

  return (
    <AppShell
      activeTab="profile"
      header={
        <ContextualHeader
          title="常用證件與文件匣"
          subtitle="已加密儲存 · 申請一鍵取用"
          backAriaLabel="返回我的頁面"
          onBack={goBack}
          rightSlot={
            <button
              type="button"
              onClick={() => navigate('document-upload')}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded bg-mondrian-blue text-on-mondrian-blue border-2 border-ink-border mondrian-shadow hover:bg-light-primary transition-colors duration-100 cursor-pointer shrink-0"
            >
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                upload_file
              </span>
              <span className="font-label text-label-sm">新增</span>
            </button>
          }
        />
      }
    >
      {/* Document Readiness Hero */}
      <article className="bg-mondrian-blue text-on-mondrian-blue rounded-md border-2 border-ink-border mondrian-shadow p-4 flex flex-col gap-2.5">
        <div className="flex items-center justify-between gap-2">
          <span className="font-label text-label-md opacity-90">申請文件備齊進度</span>
          <span className="font-label text-label-sm bg-mondrian-yellow text-on-mondrian-yellow px-2 py-0.5 rounded-sm border border-ink-border tabular-nums">
            {pct}% 完成
          </span>
        </div>
        <p className="font-headline text-headline-md tabular-nums">
          {readyCount} / {documents.length} 項證件已就緒
        </p>
        <div className="w-full h-3 bg-light-surface-container-lowest border border-ink-border rounded-sm overflow-hidden flex">
          <div
            className="h-full bg-mondrian-yellow border-r border-ink-border transition-all duration-200"
            style={{ width: `${pct}%` }}
          />
        </div>
        <p className="font-body text-body-md opacity-90">
          {missingCount > 0
            ? '補齊「房屋租賃契約書」即可一鍵送出租金補貼'
            : '所有證件已備齊，可前往線上申請一鍵送件'}
        </p>
      </article>

      {/* Filter Chips */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {(
          [
            { key: 'all', label: `全部 (${documents.length})` },
            { key: 'ready', label: `已備齊 (${readyCount})` },
            { key: 'missing', label: `待補件 (${missingCount})` },
          ] as const
        ).map((chip) => {
          const active = filter === chip.key;
          return (
            <button
              key={chip.key}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(chip.key)}
              className={`shrink-0 px-3 py-1.5 rounded-sm transition-colors duration-100 cursor-pointer ${
                active
                  ? 'bg-mondrian-blue text-on-mondrian-blue border-2 border-ink-border'
                  : 'bg-light-surface-container-lowest text-light-on-surface border border-ink-border hover:bg-light-surface-container-low'
              }`}
            >
              <span className="font-label text-label-md">{chip.label}</span>
            </button>
          );
        })}
      </div>

      {/* Document List */}
      <section aria-label="證件與文件清單" className="flex flex-col gap-gutter-md">
        {filteredDocs.map((doc) => (
          <article
            key={doc.id}
            className="bg-light-surface-container-lowest rounded-md border-2 border-ink-border p-4 flex flex-col gap-2.5"
          >
            <header className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div
                  className={`w-9 h-9 rounded-sm flex items-center justify-center shrink-0 ${iconContainerClass(
                    doc.ready,
                    doc.iconTone
                  )}`}
                >
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    {doc.icon ?? 'description'}
                  </span>
                </div>
                <div>
                  <h2 className="font-title text-title-md text-light-on-surface">{doc.title}</h2>
                  <p className="font-label text-label-sm text-light-on-surface-variant">
                    {doc.applicableText ?? `適用：${doc.requiredFor.join('、')}`}
                  </p>
                </div>
              </div>
              <span
                className={`font-label text-label-sm px-2 py-0.5 rounded-sm shrink-0 ${
                  doc.ready
                    ? 'bg-success-tint text-on-success-tint'
                    : 'bg-mondrian-red-tint text-on-mondrian-red-tint border border-mondrian-red'
                }`}
              >
                {doc.ready ? '已備齊' : '待補件'}
              </span>
            </header>

            {!doc.ready ? (
              <footer className="pt-2 border-t border-light-outline-variant flex items-center justify-between gap-2">
                <span className="font-label text-label-sm text-mondrian-red">{doc.description}</span>
                <button
                  type="button"
                  onClick={() => toggleDocumentReady(doc.id)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded bg-mondrian-blue text-on-mondrian-blue border border-ink-border hover:bg-light-primary transition-colors duration-100 cursor-pointer shrink-0"
                >
                  <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                    photo_camera
                  </span>
                  <span className="font-label text-label-sm">拍照上傳</span>
                </button>
              </footer>
            ) : (
              <p className="font-label text-label-sm text-light-on-surface-variant">
                {doc.description}
              </p>
            )}
          </article>
        ))}
      </section>
    </AppShell>
  );
}
