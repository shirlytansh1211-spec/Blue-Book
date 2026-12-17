import { useState } from 'react';
import { AppShell, ContextualHeader } from '../components/SharedChrome';
import { useApp } from '../context/AppContext';

const ENTRY_CATEGORIES = [
  { label: '固定居住', icon: 'apartment', tone: 'red' as const },
  { label: '備孕醫療', icon: 'medical_services', tone: 'yellow' as const },
  { label: '育兒托育', icon: 'child_friendly', tone: 'blue' as const },
  { label: '婚禮籌備', icon: 'favorite', tone: 'red' as const },
  { label: '餐飲採買', icon: 'shopping_bag', tone: 'yellow' as const },
  { label: '交通通勤', icon: 'directions_subway', tone: 'blue' as const },
  { label: '共同儲蓄', icon: 'savings', tone: 'yellow' as const },
  { label: '雙方薪資', icon: 'payments', tone: 'success' as const },
  { label: '政府補助', icon: 'account_balance', tone: 'blue' as const },
  { label: '其他收支', icon: 'more_horiz', tone: 'blue' as const },
];

export function LedgerEntryScreen() {
  const { profile, addLedgerEntry, addSoloLedgerEntry, navigate } = useApp();
  const [entryType, setEntryType] = useState<'expense' | 'income'>('expense');
  const [amount, setAmount] = useState<string>('6000');
  const [selectedCat, setSelectedCat] = useState<string>('備孕醫療');
  const [subcat, setSubcat] = useState<string>('maternity');
  const [title, setTitle] = useState<string>('產檢與葉酸營養品');
  const [date, setDate] = useState<string>('2026-12-14');
  const [account, setAccount] = useState<string>('伴侶共同帳戶');
  const [autoOffset, setAutoOffset] = useState<boolean>(true);

  const [soloType, setSoloType] = useState<'expense' | 'income'>('expense');
  const [soloAmount, setSoloAmount] = useState<string>('16500');
  const [soloCat, setSoloCat] = useState<string>('rent');
  const [soloNote, setSoloNote] = useState<string>('大安區套房月租金');
  const [soloSaved, setSoloSaved] = useState<boolean>(false);

  if (!profile.partnerBound) {
    const soloCatMetaMap: Record<string, { tag: string; icon: string; tone: 'blue' | 'red' | 'yellow' | 'success'; isSubsidy?: boolean }> = {
      rent: { tag: '居住支出', icon: 'home', tone: 'blue' },
      utilities: { tag: '居住支出', icon: 'bolt', tone: 'blue' },
      household: { tag: '生活採買', icon: 'shopping_bag', tone: 'red' },
      moving: { tag: '居住支出', icon: 'local_shipping', tone: 'blue' },
      food: { tag: '生活採買', icon: 'restaurant', tone: 'red' },
      grocery: { tag: '生活採買', icon: 'shopping_bag', tone: 'red' },
      commute: { tag: '交通通勤', icon: 'directions_subway', tone: 'yellow' },
      vehicle: { tag: '交通通勤', icon: 'directions_car', tone: 'yellow' },
      clothing: { tag: '個人消費', icon: 'checkroom', tone: 'yellow' },
      medical: { tag: '醫療保健', icon: 'medical_services', tone: 'red' },
      insurance: { tag: '保險支出', icon: 'shield', tone: 'blue' },
      training: { tag: '進修職訓', icon: 'school', tone: 'yellow' },
      savings: { tag: '儲蓄目標', icon: 'savings', tone: 'yellow' },
      leisure: { tag: '娛樂訂閱', icon: 'movie', tone: 'yellow' },
      family: { tag: '家庭社交', icon: 'diversity_3', tone: 'yellow' },
      tax: { tag: '稅務規費', icon: 'receipt_long', tone: 'red' },
      'other-expense': { tag: '其他支出', icon: 'more_horiz', tone: 'blue' },
      subsidy: { tag: '政府補助入帳', icon: 'account_balance', tone: 'success', isSubsidy: true },
      'local-subsidy': { tag: '政府補助入帳', icon: 'account_balance', tone: 'success', isSubsidy: true },
      'training-grant': { tag: '政府補助入帳', icon: 'school', tone: 'success', isSubsidy: true },
      'tax-refund': { tag: '稅務退稅', icon: 'receipt', tone: 'success' },
      salary: { tag: '薪資收入', icon: 'payments', tone: 'success' },
      bonus: { tag: '獎金分紅', icon: 'payments', tone: 'success' },
      freelance: { tag: '副業收入', icon: 'work', tone: 'success' },
      invest: { tag: '理財股息', icon: 'trending_up', tone: 'success' },
      reimburse: { tag: '報帳理賠', icon: 'assignment_return', tone: 'success' },
      'other-income': { tag: '其他收入', icon: 'more_horiz', tone: 'success' },
    };

    const handleSoloSave = () => {
      const parsed = Math.max(1, Number(soloAmount) || 0);
      const meta = soloCatMetaMap[soloCat] ?? { tag: '居住支出', icon: 'home', tone: 'blue' as const };
      const isSubsidy = soloType === 'income' && Boolean(meta.isSubsidy);
      addSoloLedgerEntry({
        type: soloType,
        isSubsidy,
        isCoreBlueprint: soloCat === 'rent' || soloCat === 'savings' || soloType === 'income',
        categoryIcon: meta.icon,
        categoryTag: meta.tag,
        tagTone: meta.tone,
        title: soloNote.trim() || meta.tag,
        subtitle: '12/14 · 國泰世華個人帳戶',
        date: '2026-12-14',
        account: '國泰世華個人帳戶',
        amount: parsed,
        autoOffset: isSubsidy || soloCat === 'rent',
      });
      setSoloSaved(true);
    };

    return (
      <AppShell
        activeTab="ledger"
        header={
          <ContextualHeader
            title="個人記一筆"
            subtitle="僅記錄於個人賬本，不同步伴侶"
            backAriaLabel="返回個人賬本"
            onBack={() => navigate('ledger')}
            rightSlot={
              <span className="font-label text-label-sm bg-mondrian-blue-tint text-on-mondrian-blue-tint px-2 py-0.5 rounded-sm border border-ink-border shrink-0">
                個人模式
              </span>
            }
          />
        }
      >
        {soloSaved && (
          <div
            role="status"
            className="bg-success-tint text-on-success-tint rounded-md border-2 border-ink-border px-3.5 py-2.5 flex items-center justify-between gap-2"
          >
            <span className="font-label text-label-md">已儲存至個人賬本</span>
            <button
              type="button"
              onClick={() => navigate('ledger-book')}
              className="font-label text-label-sm underline cursor-pointer"
            >
              查看收支記賬本
            </button>
          </div>
        )}

        <section
          aria-label="個人收支表單"
          className="bg-light-surface-container-lowest rounded-md border-2 border-ink-border mondrian-shadow p-4 flex flex-col gap-4"
        >
          {/* Type Switcher */}
          <div className="grid grid-cols-2 border-2 border-ink-border rounded-sm overflow-hidden">
            <button
              type="button"
              aria-pressed={soloType === 'expense'}
              onClick={() => {
                setSoloType('expense');
                setSoloCat('rent');
              }}
              className={`py-2 px-3 border-r-2 border-ink-border text-center cursor-pointer transition-colors duration-100 ${
                soloType === 'expense'
                  ? 'bg-mondrian-blue text-on-mondrian-blue'
                  : 'bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low'
              }`}
            >
              <span className="font-label text-label-md">個人支出</span>
            </button>
            <button
              type="button"
              aria-pressed={soloType === 'income'}
              onClick={() => {
                setSoloType('income');
                setSoloCat('subsidy');
              }}
              className={`py-2 px-3 text-center cursor-pointer transition-colors duration-100 ${
                soloType === 'income'
                  ? 'bg-mondrian-blue text-on-mondrian-blue'
                  : 'bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low'
              }`}
            >
              <span className="font-label text-label-md">補助 / 收入</span>
            </button>
          </div>

          {/* Amount */}
          <div className="flex flex-col gap-1">
            <label htmlFor="solo-amount" className="font-label text-label-md">
              金額（NT$）
            </label>
            <input
              id="solo-amount"
              type="number"
              min="1"
              value={soloAmount}
              onChange={(e) => setSoloAmount(e.target.value)}
              className="w-full rounded-sm border-2 border-ink-border bg-light-surface-container-low font-mono text-mono-lg px-3 py-2 tabular-nums"
            />
          </div>

          {/* Category */}
          <div className="flex flex-col gap-1">
            <label htmlFor="solo-cat" className="font-label text-label-md">
              分類項目
            </label>
            <select
              id="solo-cat"
              value={soloCat}
              onChange={(e) => setSoloCat(e.target.value)}
              className="w-full rounded-sm border-2 border-ink-border bg-light-surface-container-low font-body text-body-md px-3 py-2"
            >
              <optgroup label="【支出】居住與固定帳單">
                <option value="rent">房租與管理費</option>
                <option value="utilities">水電、瓦斯與網路電信費</option>
                <option value="household">居家日用品與家電家具</option>
                <option value="moving">搬家費與租屋押金</option>
              </optgroup>
              <optgroup label="【支出】飲食、交通與日常">
                <option value="food">三餐外食、便當與飲料咖啡</option>
                <option value="grocery">超市生鮮與食材採買</option>
                <option value="commute">大眾運輸（TPASS / 高鐵 / 台鐵）</option>
                <option value="vehicle">汽機車加油、停車與保養</option>
                <option value="clothing">服飾鞋包與個人儀容</option>
              </optgroup>
              <optgroup label="【支出】醫療、進修與儲蓄">
                <option value="medical">門診掛號、牙醫與藥品保健</option>
                <option value="insurance">商業保險與健保／勞保自付額</option>
                <option value="training">職訓課程、證照考試與書籍</option>
                <option value="savings">首購頭期款專戶與定期定額</option>
              </optgroup>
              <optgroup label="【支出】娛樂、社交與其他">
                <option value="leisure">電影旅遊、健身房與數位訂閱</option>
                <option value="family">孝親費、紅白包與親友聚餐</option>
                <option value="tax">所得稅、規費與信用卡年費</option>
                <option value="other-expense">其他個人雜項支出</option>
              </optgroup>
              <optgroup label="【收入】政府補助與獎助金">
                <option value="subsidy">300 億元中央租金補貼入帳</option>
                <option value="local-subsidy">地方青年租屋／就業加碼補助</option>
                <option value="training-grant">產業新尖兵／職訓學習獎勵金</option>
                <option value="tax-refund">綜合所得稅退稅與發票中獎</option>
              </optgroup>
              <optgroup label="【收入】薪資、兼職與理財">
                <option value="salary">本業月薪與加班費</option>
                <option value="bonus">年終獎金、三節與績效分紅</option>
                <option value="freelance">接案設計、外包與副業收入</option>
                <option value="invest">ETF 股息、定存利息與債息</option>
                <option value="reimburse">公司代墊報帳與保險理賠</option>
                <option value="other-income">其他個人收入</option>
              </optgroup>
            </select>
          </div>

          {/* Note */}
          <div className="flex flex-col gap-1">
            <label htmlFor="solo-note" className="font-label text-label-md">
              項目說明
            </label>
            <input
              id="solo-note"
              type="text"
              value={soloNote}
              onChange={(e) => setSoloNote(e.target.value)}
              className="w-full rounded-sm border-2 border-ink-border bg-light-surface-container-low font-body text-body-md px-3 py-2"
            />
          </div>

          <button
            type="button"
            onClick={handleSoloSave}
            className="w-full py-3 px-4 rounded bg-mondrian-blue text-on-mondrian-blue border-2 border-ink-border mondrian-shadow flex items-center justify-center gap-2 hover:bg-light-primary transition-colors duration-100 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              check
            </span>
            <span className="font-label text-label-lg">儲存個人紀錄</span>
          </button>
        </section>
      </AppShell>
    );
  }

  const handleSave = () => {
    const parsedAmount = Math.max(1, Number(amount) || 0);
    const catMeta = ENTRY_CATEGORIES.find((c) => c.label === selectedCat) ?? ENTRY_CATEGORIES[0];
    const isSubsidy = entryType === 'income' && (selectedCat === '政府補助' || subcat.startsWith('subsidy'));

    addLedgerEntry({
      type: entryType,
      isSubsidy,
      isCoreBlueprint: autoOffset || isSubsidy,
      categoryIcon: catMeta.icon,
      categoryTag: selectedCat,
      tagTone: entryType === 'income' ? (isSubsidy ? 'blue' : 'success') : catMeta.tone,
      title: title.trim() || selectedCat,
      subtitle: `${date.slice(5).replace('-', '/')} · ${account}`,
      date,
      account,
      amount: parsedAmount,
      autoOffset,
    });
    navigate('ledger');
  };

  return (
    <AppShell
      activeTab="ledger"
      header={
        <ContextualHeader
          title="記一筆"
          subtitle="記錄伴侶收支或補助入帳"
          backAriaLabel="返回藍圖賬本"
          onBack={() => navigate('ledger')}
          rightSlot={
            <span className="font-label text-label-sm bg-mondrian-yellow text-on-mondrian-yellow px-2.5 py-1 rounded-sm border border-ink-border shrink-0">
              共同賬本
            </span>
          }
        />
      }
    >
      {/* Entry Type Segmented Control */}
      <div
        role="tablist"
        aria-label="收支類型"
        className="grid grid-cols-2 border-2 border-ink-border rounded bg-light-surface-container-lowest overflow-hidden"
      >
        <button
          type="button"
          role="tab"
          aria-selected={entryType === 'expense'}
          onClick={() => setEntryType('expense')}
          className={`py-2.5 px-3 border-r-2 border-ink-border inline-flex items-center justify-center gap-1.5 transition-colors duration-100 cursor-pointer ${
            entryType === 'expense'
              ? 'bg-mondrian-red text-on-mondrian-red'
              : 'bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low'
          }`}
        >
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
            north_east
          </span>
          <span className="font-label text-label-lg">婚育支出</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={entryType === 'income'}
          onClick={() => {
            setEntryType('income');
            if (selectedCat === '固定居住' || selectedCat === '備孕醫療') {
              setSelectedCat('政府補助');
            }
          }}
          className={`py-2.5 px-3 inline-flex items-center justify-center gap-1.5 transition-colors duration-100 cursor-pointer ${
            entryType === 'income'
              ? 'bg-mondrian-blue text-on-mondrian-blue'
              : 'bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low'
          }`}
        >
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
            south_west
          </span>
          <span className="font-label text-label-lg">補助入帳</span>
        </button>
      </div>

      {/* Amount Card */}
      <section
        aria-label="輸入金額"
        className="bg-light-surface-container-lowest rounded-md border-2 border-ink-border mondrian-shadow p-4 flex flex-col gap-3"
      >
        <div className="flex items-center justify-between gap-2">
          <label htmlFor="amount-input" className="font-label text-label-md text-light-on-surface-variant">
            金額（新台幣）
          </label>
          <span
            className={`font-label text-label-sm px-2 py-0.5 rounded-sm ${
              entryType === 'expense'
                ? 'bg-mondrian-red-tint text-on-mondrian-red-tint border border-mondrian-red'
                : 'bg-mondrian-blue-tint text-on-mondrian-blue-tint border border-ink-border'
            }`}
          >
            {entryType === 'expense' ? '支出項目' : '補助入帳'}
          </span>
        </div>

        <div className="flex items-baseline gap-2 border-b-2 border-ink-border pb-2">
          <span className="font-headline text-headline-md text-light-on-surface">NT$</span>
          <input
            id="amount-input"
            type="number"
            min="1"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="w-full border-0 p-0 bg-transparent font-display text-display-lg-mobile text-light-on-surface tabular-nums focus:outline-none focus:ring-0"
          />
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          {[1500, 3000, 6500, 24000].map((val) => (
            <button
              key={val}
              type="button"
              onClick={() => setAmount(String(val))}
              className="px-2.5 py-1 rounded-sm bg-light-surface-container-low text-light-on-surface border border-ink-border hover:bg-mondrian-yellow-tint transition-colors duration-100 cursor-pointer"
            >
              <span className="font-mono text-mono-md tabular-nums">${val.toLocaleString()}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Category Picker */}
      <section aria-label="選擇分類" className="flex flex-col gap-2">
        <span className="font-title text-title-md text-light-on-surface">選擇分類</span>
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-gutter-sm">
          {ENTRY_CATEGORIES.map((cat) => {
            const active = selectedCat === cat.label;
            return (
              <button
                key={cat.label}
                type="button"
                onClick={() => setSelectedCat(cat.label)}
                className={`py-2.5 px-3 rounded-sm flex items-center gap-2 transition-colors duration-100 cursor-pointer ${
                  active
                    ? 'bg-mondrian-blue text-on-mondrian-blue border-2 border-ink-border'
                    : 'bg-light-surface-container-lowest text-light-on-surface border border-ink-border hover:bg-light-surface-container-low'
                }`}
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  {cat.icon}
                </span>
                <span className="font-label text-label-md whitespace-nowrap">{cat.label}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Entry Details Form */}
      <section
        aria-label="明細資訊"
        className="bg-light-surface-container-lowest rounded-md border-2 border-ink-border p-4 flex flex-col gap-3"
      >
        <div className="flex flex-col gap-1">
          <label htmlFor="partner-subcat" className="font-label text-label-md text-light-on-surface">
            細項分類
          </label>
          <select
            id="partner-subcat"
            value={subcat}
            onChange={(e) => setSubcat(e.target.value)}
            className="w-full rounded-sm border border-ink-border bg-light-surface-container-low font-body text-body-md py-2 px-2.5"
          >
            <optgroup label="【支出】居住與家庭固定">
              <option value="rent">共同房租、房貸與管理費</option>
              <option value="utilities">水電、瓦斯、網路與第四台</option>
              <option value="furniture">家具家電添購與居家修繕</option>
              <option value="moving">搬家費用與租屋押金</option>
            </optgroup>
            <optgroup label="【支出】婚禮、備孕與育兒">
              <option value="maternity">產檢自費、葉酸與孕期營養品</option>
              <option value="fertility">備孕檢查、試管／人工生殖醫療</option>
              <option value="wedding">婚紗攝影、喜餅與宴客訂金</option>
              <option value="childcare">準公托／保母月費與托育用品</option>
              <option value="baby-gear">嬰兒推車、汽座、奶粉與尿布</option>
            </optgroup>
            <optgroup label="【支出】飲食、交通與生活">
              <option value="food">共同三餐外食與家庭聚餐</option>
              <option value="grocery">超市生鮮、量販日用品採買</option>
              <option value="commute">雙人交通通勤（TPASS / 油資停車）</option>
              <option value="leisure">雙人旅遊、約會與影音訂閱</option>
              <option value="family">雙方孝親費、紅白包與禮金</option>
            </optgroup>
            <optgroup label="【支出】儲蓄、保險與稅費">
              <option value="savings">共同購屋頭期款／育兒基金儲蓄</option>
              <option value="insurance">夫妻與新生兒商業保險保費</option>
              <option value="tax">綜合所得稅、房屋稅與規費</option>
              <option value="other-expense">其他伴侶共同支出</option>
            </optgroup>
            <optgroup label="【收入】政府婚育與租屋補助">
              <option value="subsidy-rent">300 億元中央租金補貼入帳</option>
              <option value="subsidy-birth">地方政府生育獎勵金入帳</option>
              <option value="subsidy-labor">勞保／國保生育給付入帳</option>
              <option value="subsidy-care">育兒津貼／托育補助入帳</option>
              <option value="subsidy-fertility">衛福部試管嬰兒／凍卵補助</option>
              <option value="subsidy-taxi">好孕專車／孕婦產檢乘車補助</option>
            </optgroup>
            <optgroup label="【收入】雙方薪資與理財">
              <option value="salary-both">雙方本業月薪與加班費</option>
              <option value="bonus-both">年終獎金、績效分紅與津貼</option>
              <option value="invest-both">共同投資股息、定存利息</option>
              <option value="gift-income">結婚禮金與親友祝賀紅包</option>
              <option value="other-income">其他共同收入</option>
            </optgroup>
          </select>
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="item-title" className="font-label text-label-md text-light-on-surface">
            項目名稱
          </label>
          <input
            id="item-title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full rounded-sm border border-ink-border bg-light-surface-container-low font-body text-body-md py-2 px-3"
          />
        </div>

        <div className="grid grid-cols-2 gap-gutter-sm">
          <div className="flex flex-col gap-1">
            <label htmlFor="item-date" className="font-label text-label-md text-light-on-surface">
              日期
            </label>
            <input
              id="item-date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full rounded-sm border border-ink-border bg-light-surface-container-low font-body text-body-md py-2 px-2.5"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="item-account" className="font-label text-label-md text-light-on-surface">
              賬戶
            </label>
            <select
              id="item-account"
              value={account}
              onChange={(e) => setAccount(e.target.value)}
              className="w-full rounded-sm border border-ink-border bg-light-surface-container-low font-body text-body-md py-2 px-2.5"
            >
              <option value="伴侶共同帳戶">伴侶共同帳戶</option>
              <option value="陳先生帳戶">陳先生帳戶</option>
              <option value="林小姐帳戶">林小姐帳戶</option>
              <option value="政府補助專戶">政府補助專戶</option>
            </select>
          </div>
        </div>

        <label className="flex items-center justify-between gap-3 pt-2 border-t border-light-outline-variant cursor-pointer">
          <div>
            <p className="font-label text-label-lg">自動扣抵本月對應補助</p>
            <p className="font-label text-label-sm text-light-on-surface-variant">
              同步計入「實質淨負擔」減壓比例
            </p>
          </div>
          <input
            type="checkbox"
            checked={autoOffset}
            onChange={(e) => setAutoOffset(e.target.checked)}
            className="w-5 h-5 rounded-sm border-2 border-ink-border text-mondrian-blue focus:ring-mondrian-blue"
          />
        </label>
      </section>

      {/* Save CTA */}
      <div className="flex flex-col gap-2.5">
        <button
          type="button"
          onClick={handleSave}
          className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded bg-mondrian-blue text-on-mondrian-blue border-2 border-ink-border mondrian-shadow hover:bg-light-primary transition-colors duration-100 cursor-pointer"
        >
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
            check
          </span>
          <span className="font-label text-label-lg">儲存並加入藍圖賬本</span>
        </button>

        <button
          type="button"
          onClick={() => navigate('ledger-book')}
          className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded bg-light-surface-container-lowest text-light-on-surface border-2 border-ink-border hover:bg-light-surface-container-low transition-colors duration-100 cursor-pointer"
        >
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
            receipt_long
          </span>
          <span className="font-label text-label-lg">查看伴侶收支記賬本</span>
        </button>
      </div>
    </AppShell>
  );
}
