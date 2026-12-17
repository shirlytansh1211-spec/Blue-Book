import { useState } from 'react';
import { AppShell, ContextualHeader } from '../components/SharedChrome';
import { useApp } from '../context/AppContext';

export function DocumentUploadScreen() {
  const { addOrUpdateDocument, navigate, showToast } = useApp();
  const [docType, setDocType] = useState('房屋租賃契約書影本（含簽章頁）');
  const [selectedFile, setSelectedFile] = useState<string | null>(null);
  const [note, setNote] = useState('租期 2026/01 – 2027/12 · 台北市大安區');
  const [saved, setSaved] = useState(false);

  const docOptions = [
    '房屋租賃契約書影本（含簽章頁）',
    '新式戶口名簿（詳細記事）',
    '夫妻雙方身分證正反面',
    '孕婦健康手冊封面與內頁',
    '其他補助申請佐證文件',
  ];

  const handleSelectFile = () => {
    setSelectedFile('房屋租賃契約書_2026.pdf（2.4 MB）');
  };

  const handleSave = () => {
    const fileLabel = selectedFile ?? '房屋租賃契約書_2026.pdf（2.4 MB）';
    addOrUpdateDocument({
      docType,
      fileName: fileLabel,
      note,
    });
    setSaved(true);
    showToast('已完成 AES-256 加密建檔，可於文件匣取用');
  };

  return (
    <AppShell
      activeTab="profile"
      header={
        <ContextualHeader
          title="新增證件與文件"
          subtitle="AES-256 加密建檔"
          backAriaLabel="返回文件匣"
          onBack={() => navigate('document-vault')}
          rightSlot={
            <span className="font-label text-label-sm bg-mondrian-blue-tint text-on-mondrian-blue-tint px-2 py-0.5 rounded-sm border border-ink-border shrink-0">
              PDF / JPG
            </span>
          }
        />
      }
    >
      {saved && (
        <div
          role="status"
          className="bg-success-tint text-on-success-tint rounded-md border-2 border-ink-border px-3.5 py-2.5 flex items-center justify-between gap-2"
        >
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[18px] shrink-0" aria-hidden="true">
              check_circle
            </span>
            <span className="font-label text-label-md">已完成加密建檔，可於文件匣取用</span>
          </div>
          <button
            type="button"
            onClick={() => navigate('document-vault')}
            className="font-label text-label-sm underline shrink-0 cursor-pointer"
          >
            返回查看
          </button>
        </div>
      )}

      {/* Document Form Card */}
      <section
        aria-label="文件上傳表單"
        className="bg-light-surface-container-lowest rounded-md border-2 border-ink-border mondrian-shadow p-4 flex flex-col gap-4"
      >
        <div className="flex flex-col gap-1.5">
          <label htmlFor="doc-type" className="font-label text-label-md text-light-on-surface">
            文件類型
          </label>
          <select
            id="doc-type"
            value={docType}
            onChange={(e) => setDocType(e.target.value)}
            className="w-full rounded-sm border-2 border-ink-border bg-light-surface-container-low font-body text-body-md text-light-on-surface px-3 py-2 focus:ring-mondrian-blue focus:border-mondrian-blue"
          >
            {docOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-1.5">
          <span className="font-label text-label-md text-light-on-surface">選擇檔案或拍照</span>
          <button
            type="button"
            onClick={handleSelectFile}
            className="w-full py-6 px-4 rounded-md border-2 border-dashed border-ink-border bg-light-surface-container-low hover:bg-mondrian-blue-tint transition-colors duration-100 flex flex-col items-center justify-center gap-2 text-center cursor-pointer"
          >
            <div className="w-10 h-10 rounded-sm bg-mondrian-blue text-on-mondrian-blue border-2 border-ink-border flex items-center justify-center">
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                add_a_photo
              </span>
            </div>
            <span className="font-label text-label-lg text-light-on-surface">
              {selectedFile ? `已選取：${selectedFile}` : '點擊拍照或選取 PDF 掃描檔'}
            </span>
            <span className="font-label text-label-sm text-light-on-surface-variant">
              單檔上限 15 MB · 支援清晰自動裁切
            </span>
          </button>
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="doc-note" className="font-label text-label-md text-light-on-surface">
            備註（選填）
          </label>
          <input
            id="doc-note"
            type="text"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            className="w-full rounded-sm border-2 border-ink-border bg-light-surface-container-low font-body text-body-md text-light-on-surface px-3 py-2 focus:ring-mondrian-blue focus:border-mondrian-blue"
          />
        </div>

        <button
          type="button"
          onClick={handleSave}
          className="w-full py-3 px-4 rounded bg-mondrian-blue text-on-mondrian-blue border-2 border-ink-border mondrian-shadow flex items-center justify-center gap-2 hover:bg-light-primary transition-colors duration-100 cursor-pointer"
        >
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
            lock
          </span>
          <span className="font-label text-label-lg">儲存並加密建檔</span>
        </button>
      </section>
    </AppShell>
  );
}
