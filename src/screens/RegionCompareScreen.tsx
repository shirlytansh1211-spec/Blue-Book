import { useState } from 'react';
import { AppShell, ContextualHeader } from '../components/SharedChrome';
import { useApp } from '../context/AppContext';
import { CITY_COMPARE_DATA } from '../data/mockData';

type MapRegionKey = 'all' | 'north' | 'central' | 'south' | 'east';

interface MapCityInfo {
  key: string;
  name: string;
  region: Exclude<MapRegionKey, 'all'>;
  total: string;
  shortTotal: string;
  birth: string;
  rent: string;
  note: string;
}

const MAP_CITIES: Record<string, MapCityInfo> = {
  桃園市: {
    key: 'taoyuan',
    name: '桃園市',
    region: 'north',
    total: 'NT$ 168,000',
    shortTotal: '$16.8萬',
    birth: '$30,000',
    rent: '$5,200/月',
    note: '設籍門檻：設籍滿 6 個月 · 含好孕專車 $9,000',
  },
  新竹市: {
    key: 'hsinchu',
    name: '新竹市',
    region: 'north',
    total: 'NT$ 152,000',
    shortTotal: '$15.2萬',
    birth: '$30,000',
    rent: '$5,000/月',
    note: '設籍門檻：設籍滿 1 年 · 凍卵補助最高 $31,000',
  },
  台北市: {
    key: 'taipei',
    name: '台北市',
    region: 'north',
    total: 'NT$ 146,000',
    shortTotal: '$14.6萬',
    birth: '$40,000',
    rent: '$6,500/月',
    note: '設籍門檻：設籍滿 10 個月 · 送托北市準公托加碼',
  },
  新北市: {
    key: 'newtaipei',
    name: '新北市',
    region: 'north',
    total: 'NT$ 138,000',
    shortTotal: '$13.8萬',
    birth: '$30,000',
    rent: '$5,000/月',
    note: '設籍門檻：設籍滿 10 個月 · 好孕專車 28 趟',
  },
  台中市: {
    key: 'taichung',
    name: '台中市',
    region: 'central',
    total: 'NT$ 134,000',
    shortTotal: '$13.4萬',
    birth: '$20,000',
    rent: '$4,000/月',
    note: '設籍門檻：設籍滿 6 個月 · 托育加碼',
  },
  台南市: {
    key: 'tainan',
    name: '台南市',
    region: 'south',
    total: 'NT$ 126,000',
    shortTotal: '$12.6萬',
    birth: '$20,000',
    rent: '$3,600/月',
    note: '設籍門檻：設籍滿 6 個月 · 育兒指導到宅服務',
  },
  高雄市: {
    key: 'kaohsiung',
    name: '高雄市',
    region: 'south',
    total: 'NT$ 144,000',
    shortTotal: '$14.4萬',
    birth: '$30,000',
    rent: '$4,000/月',
    note: '設籍門檻：設籍滿 1 年 · 可折抵到宅坐月子',
  },
  花蓮縣: {
    key: 'hualien',
    name: '花蓮縣',
    region: 'east',
    total: 'NT$ 122,000',
    shortTotal: '$12.2萬',
    birth: '$20,000',
    rent: '$3,000/月',
    note: '設籍門檻：設籍滿 6 個月 · 婦幼照護加碼',
  },
  台東縣: {
    key: 'taitung',
    name: '台東縣',
    region: 'east',
    total: 'NT$ 136,000',
    shortTotal: '$13.6萬',
    birth: '$40,000',
    rent: '$3,000/月',
    note: '設籍門檻：設籍滿 6 個月 · 第一胎補助 $40,000',
  },
};

const SOLO_MAP_CITIES = [
  {
    key: 'taipei',
    name: '台北市',
    label: '台北市（個人模式）',
    monthly: '$3,600/月',
    yearly: 'NT$ 53,200 / 年',
    detail: '單身租金補貼 $3,600/月 + 青年職訓補助 $10,000',
  },
  {
    key: 'newtaipei',
    name: '新北市',
    label: '新北市（個人模式）',
    monthly: '$4,000/月',
    yearly: 'NT$ 58,000 / 年',
    detail: '單身租金補貼 $4,000/月 + 青年職訓補助 $10,000',
  },
  {
    key: 'taoyuan',
    name: '桃園市',
    label: '桃園市（個人模式）',
    monthly: '$3,600/月',
    yearly: 'NT$ 55,200 / 年',
    detail: '單身租金補貼 $3,600/月 + 桃園青年安薪讚 $12,000',
  },
  {
    key: 'taichung',
    name: '台中市',
    label: '台中市（個人模式）',
    monthly: '$3,200/月',
    yearly: 'NT$ 48,400 / 年',
    detail: '單身租金補貼 $3,200/月 + 青年就業獎勵 $10,000',
  },
];

export function RegionCompareScreen() {
  const { profile, setCity, setRelocationPair, navigate } = useApp();
  const [regionFilter, setRegionFilter] = useState<MapRegionKey>('all');
  const [selectedCityName, setSelectedCityName] = useState<string>('桃園市');
  const [soloSelectedKey, setSoloSelectedKey] = useState<string>(
    SOLO_MAP_CITIES.some((c) => c.key === profile.cityKey) ? profile.cityKey : 'taipei'
  );

  if (!profile.partnerBound) {
    const activeSoloCity =
      SOLO_MAP_CITIES.find((c) => c.key === soloSelectedKey) ?? SOLO_MAP_CITIES[0];

    return (
      <AppShell
        activeTab="home"
        header={
          <ContextualHeader
            title="個人補助縣市分布"
            subtitle="單身租屋 · 青年就業加碼"
            backAriaLabel="返回個人首頁"
            onBack={() => navigate('home')}
            rightSlot={
              <button
                type="button"
                onClick={() => navigate('city-comparison')}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded bg-mondrian-blue text-on-mondrian-blue border-2 border-ink-border shrink-0 cursor-pointer whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                  compare_arrows
                </span>
                <span className="font-label text-label-sm">兩市比較</span>
              </button>
            }
          />
        }
      >
        <article className="bg-mondrian-blue text-on-mondrian-blue rounded-md border-2 border-ink-border mondrian-shadow p-4 flex flex-col gap-2">
          <div className="flex items-center justify-between gap-2">
            <span className="font-title text-title-lg">{activeSoloCity.label}</span>
            <span className="font-label text-label-sm bg-mondrian-yellow text-on-mondrian-yellow px-2 py-0.5 rounded-sm border border-ink-border shrink-0">
              單身 1.2 倍
            </span>
          </div>
          <p className="font-display text-display-lg-mobile tabular-nums">{activeSoloCity.yearly}</p>
          <p className="font-body text-body-md opacity-90">{activeSoloCity.detail}</p>
        </article>

        <section
          aria-label="台灣分區個人補助切換"
          className="bg-light-surface-container-lowest rounded-md border-2 border-ink-border p-4 flex flex-col gap-3"
        >
          <h2 className="font-title text-title-md text-light-on-surface">點選縣市查看個人可領額度</h2>

          <div className="grid grid-cols-2 gap-gutter-sm">
            {SOLO_MAP_CITIES.map((city) => {
              const isSelected = city.key === activeSoloCity.key;
              return (
                <button
                  key={city.key}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setSoloSelectedKey(city.key)}
                  className={`p-3 rounded-sm border-2 border-ink-border text-left transition-colors duration-100 cursor-pointer ${
                    isSelected
                      ? 'bg-mondrian-blue text-on-mondrian-blue'
                      : 'bg-light-surface-container-lowest text-light-on-surface hover:bg-mondrian-yellow-tint'
                  }`}
                >
                  <p className="font-title text-title-md">{city.name}</p>
                  <p
                    className={`font-mono text-mono-md tabular-nums mt-0.5 ${
                      isSelected ? '' : 'text-mondrian-blue'
                    }`}
                  >
                    {city.monthly}
                  </p>
                </button>
              );
            })}
          </div>
        </section>

        <button
          type="button"
          onClick={() => {
            setRelocationPair('taipei', activeSoloCity.key);
            navigate('relocation-calc');
          }}
          className="w-full py-3 px-4 rounded bg-mondrian-yellow text-on-mondrian-yellow border-2 border-ink-border mondrian-shadow flex items-center justify-center gap-2 hover:bg-mondrian-yellow-tint transition-colors duration-100 cursor-pointer"
        >
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
            calculate
          </span>
          <span className="font-label text-label-lg">前往個人搬遷與所得試算</span>
        </button>
      </AppShell>
    );
  }

  const selectedCity = MAP_CITIES[selectedCityName] ?? MAP_CITIES['桃園市'];
  const regionOpacity = (region: Exclude<MapRegionKey, 'all'>) =>
    regionFilter === 'all' || regionFilter === region ? 1 : 0.35;

  const toggleRegion = (key: Exclude<MapRegionKey, 'all'>) => {
    setRegionFilter((prev) => (prev === key ? 'all' : key));
  };

  const handleSelectCity = (name: string) => {
    if (MAP_CITIES[name]) {
      setSelectedCityName(name);
    }
  };

  const canSetAsCurrent = CITY_COMPARE_DATA.some((c) => c.key === selectedCity.key);

  return (
    <AppShell
      activeTab="home"
      header={
        <ContextualHeader
          title="縣市補助地圖比較"
          subtitle="點擊縣市區塊比較婚育與租補金額"
          backAriaLabel="返回首頁"
          onBack={() => navigate('home')}
          rightSlot={
            <button
              type="button"
              onClick={() => navigate('relocation-calc')}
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
      {/* View Switch Tabs */}
      <div
        role="tablist"
        aria-label="檢視模式"
        className="grid grid-cols-2 border-2 border-ink-border rounded bg-light-surface-container-lowest overflow-hidden"
      >
        <button
          type="button"
          role="tab"
          aria-selected="true"
          className="py-2.5 px-3 bg-mondrian-blue text-on-mondrian-blue border-r-2 border-ink-border inline-flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
            map
          </span>
          <span className="font-label text-label-lg">全台地圖</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected="false"
          onClick={() => navigate('city-comparison')}
          className="py-2.5 px-3 bg-light-surface-container-lowest text-light-on-surface inline-flex items-center justify-center gap-1.5 hover:bg-light-surface-container-low cursor-pointer"
        >
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
            compare_arrows
          </span>
          <span className="font-label text-label-lg">縣市比較</span>
        </button>
      </div>

      {/* Region Filter Chips */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {(
          [
            { key: 'north', label: '北北基桃竹' },
            { key: 'central', label: '苗中彰投' },
            { key: 'south', label: '雲嘉南高屏' },
            { key: 'east', label: '宜花東離島' },
          ] as { key: Exclude<MapRegionKey, 'all'>; label: string }[]
        ).map((chip) => {
          const isPressed = regionFilter === chip.key;
          return (
            <button
              key={chip.key}
              type="button"
              aria-pressed={isPressed}
              onClick={() => toggleRegion(chip.key)}
              className={`shrink-0 px-3 py-1.5 rounded-sm transition-colors duration-100 cursor-pointer ${
                isPressed
                  ? 'bg-mondrian-blue text-on-mondrian-blue border-2 border-ink-border'
                  : 'bg-light-surface-container-lowest text-light-on-surface border border-ink-border hover:bg-mondrian-yellow-tint'
              }`}
            >
              <span className="font-label text-label-md">{chip.label}</span>
            </button>
          );
        })}
      </div>

      {/* Mondrian Interactive Taiwan SVG Map */}
      <section aria-label="全台首年婚育補助地圖" className="flex flex-col gap-gutter-md">
        <div className="bg-light-surface-container-lowest rounded-md border-2 border-ink-border mondrian-shadow p-4 flex flex-col gap-3">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-title text-title-md text-light-on-surface">全台首年婚育補助地圖</h2>
            <span className="font-label text-label-sm text-light-on-surface-variant">點擊縣市查看</span>
          </div>

          <div className="relative border-2 border-ink-border bg-mondrian-blue-tint rounded-sm p-2 overflow-hidden">
            <svg viewBox="0 0 340 395" className="w-full h-auto block" role="img" aria-label="台灣各縣市婚育補助地圖">
              <line x1="170" y1="0" x2="170" y2="395" stroke="#D5DFEE" strokeWidth="1" />
              <line x1="0" y1="198" x2="340" y2="198" stroke="#D5DFEE" strokeWidth="1" />

              {/* 新北市 */}
              <path
                style={{ opacity: regionOpacity('north') }}
                onClick={() => handleSelectCity('新北市')}
                d="M188,45 L203,35 L226,48 L256,64 L233,80 L205,78 L184,74 L178,56 Z"
                fill="#FFFFFF"
                stroke="#181C22"
                strokeWidth="2"
                strokeLinejoin="round"
                className="cursor-pointer hover:opacity-85 transition-opacity"
              />
              {/* 台北市 */}
              <path
                style={{ opacity: regionOpacity('north') }}
                onClick={() => handleSelectCity('台北市')}
                d="M196,46 L213,44 L217,58 L200,62 L193,54 Z"
                fill="#0B4F9C"
                stroke="#181C22"
                strokeWidth="2"
                strokeLinejoin="round"
                className="cursor-pointer hover:opacity-90 transition-opacity"
              />
              {/* 桃園市 */}
              <path
                style={{ opacity: regionOpacity('north') }}
                onClick={() => handleSelectCity('桃園市')}
                d="M166,59 L188,45 L178,56 L184,74 L196,88 L175,96 L154,75 Z"
                fill="#F2B705"
                stroke="#181C22"
                strokeWidth="2"
                strokeLinejoin="round"
                className="cursor-pointer hover:opacity-90 transition-opacity"
              />
              {/* 新竹縣市 */}
              <path
                style={{ opacity: regionOpacity('north') }}
                onClick={() => handleSelectCity('新竹市')}
                d="M149,80 L154,75 L175,96 L196,88 L192,108 L164,116 L138,100 Z"
                fill="#FFFFFF"
                stroke="#181C22"
                strokeWidth="2"
                strokeLinejoin="round"
                className="cursor-pointer hover:opacity-85 transition-opacity"
              />
              {/* 苗栗縣 */}
              <path
                style={{ opacity: regionOpacity('central') }}
                d="M131,105 L138,100 L164,116 L192,108 L184,126 L152,135 L118,132 Z"
                fill="#F4F5FA"
                stroke="#181C22"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
              {/* 台中市 */}
              <path
                style={{ opacity: regionOpacity('central') }}
                onClick={() => handleSelectCity('台中市')}
                d="M115,137 L118,132 L152,135 L184,126 L204,132 L192,152 L145,160 L106,154 Z"
                fill="#FFFFFF"
                stroke="#181C22"
                strokeWidth="2"
                strokeLinejoin="round"
                className="cursor-pointer hover:opacity-85 transition-opacity"
              />
              {/* 彰化縣 */}
              <path
                style={{ opacity: regionOpacity('central') }}
                d="M103,160 L106,154 L140,159 L134,192 L92,188 L89,185 Z"
                fill="#F4F5FA"
                stroke="#181C22"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
              {/* 南投縣 */}
              <path
                style={{ opacity: regionOpacity('central') }}
                d="M140,159 L192,152 L198,186 L184,218 L142,214 L134,192 Z"
                fill="#F4F5FA"
                stroke="#181C22"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
              {/* 雲林嘉義 */}
              <path
                style={{ opacity: regionOpacity('south') }}
                d="M89,185 L134,192 L142,214 L152,232 L92,236 L86,214 Z"
                fill="#F4F5FA"
                stroke="#181C22"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
              {/* 台南市 */}
              <path
                style={{ opacity: regionOpacity('south') }}
                onClick={() => handleSelectCity('台南市')}
                d="M92,236 L146,232 L144,264 L112,274 L98,253 Z"
                fill="#FFFFFF"
                stroke="#181C22"
                strokeWidth="2"
                strokeLinejoin="round"
                className="cursor-pointer hover:opacity-85 transition-opacity"
              />
              {/* 高雄市 */}
              <path
                style={{ opacity: regionOpacity('south') }}
                onClick={() => handleSelectCity('高雄市')}
                d="M112,274 L144,264 L152,232 L175,232 L174,258 L148,292 L134,302 L119,285 Z"
                fill="#C81E1E"
                stroke="#181C22"
                strokeWidth="2"
                strokeLinejoin="round"
                className="cursor-pointer hover:opacity-90 transition-opacity"
              />
              {/* 屏東縣 */}
              <path
                style={{ opacity: regionOpacity('south') }}
                d="M134,302 L148,292 L166,294 L168,325 L159,355 L149,342 L142,307 Z"
                fill="#F4F5FA"
                stroke="#181C22"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
              {/* 宜蘭縣 */}
              <path
                style={{ opacity: regionOpacity('east') }}
                d="M205,78 L233,80 L237,102 L228,118 L192,108 L196,88 Z"
                fill="#F4F5FA"
                stroke="#181C22"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
              {/* 花蓮縣 */}
              <path
                style={{ opacity: regionOpacity('east') }}
                onClick={() => handleSelectCity('花蓮縣')}
                d="M192,108 L228,118 L228,134 L216,189 L208,218 L184,218 L198,186 L192,152 L204,132 L184,126 Z"
                fill="#FFFFFF"
                stroke="#181C22"
                strokeWidth="2"
                strokeLinejoin="round"
                className="cursor-pointer hover:opacity-85 transition-opacity"
              />
              {/* 台東縣 */}
              <path
                style={{ opacity: regionOpacity('east') }}
                onClick={() => handleSelectCity('台東縣')}
                d="M184,218 L208,218 L202,243 L179,285 L168,325 L166,294 L148,292 L174,258 L175,232 Z"
                fill="#FFFFFF"
                stroke="#181C22"
                strokeWidth="2"
                strokeLinejoin="round"
                className="cursor-pointer hover:opacity-85 transition-opacity"
              />

              {/* Offshore Islands */}
              <g style={{ opacity: regionOpacity('south') }}>
                <circle cx="58" cy="212" r="4" fill="#FFFFFF" stroke="#181C22" strokeWidth="1.5" />
                <circle cx="65" cy="219" r="2.5" fill="#FFFFFF" stroke="#181C22" strokeWidth="1.5" />
              </g>
              <g style={{ opacity: regionOpacity('east') }}>
                <circle cx="212" cy="296" r="2.5" fill="#FFFFFF" stroke="#181C22" strokeWidth="1.5" />
                <circle cx="218" cy="336" r="3.5" fill="#FFFFFF" stroke="#181C22" strokeWidth="1.5" />
              </g>

              {/* Leader Lines & Pin Dots */}
              <line x1="78" y1="62" x2="170" y2="70" stroke="#181C22" strokeWidth="1.3" strokeDasharray="2.5 2" />
              <circle cx="170" cy="70" r="3" fill="#181C22" />

              <line x1="78" y1="112" x2="158" y2="98" stroke="#181C22" strokeWidth="1.3" strokeDasharray="2.5 2" />
              <circle cx="158" cy="98" r="3" fill="#181C22" />

              <line x1="78" y1="162" x2="144" y2="144" stroke="#181C22" strokeWidth="1.3" strokeDasharray="2.5 2" />
              <circle cx="144" cy="144" r="3" fill="#181C22" />

              <line x1="78" y1="262" x2="118" y2="252" stroke="#181C22" strokeWidth="1.3" strokeDasharray="2.5 2" />
              <circle cx="118" cy="252" r="3" fill="#181C22" />

              <line x1="78" y1="334" x2="142" y2="276" stroke="#181C22" strokeWidth="1.3" strokeDasharray="2.5 2" />
              <circle cx="142" cy="276" r="3" fill="#FFFFFF" stroke="#181C22" strokeWidth="1.5" />

              <line x1="258" y1="32" x2="205" y2="52" stroke="#181C22" strokeWidth="1.3" strokeDasharray="2.5 2" />
              <circle cx="205" cy="52" r="3" fill="#FFFFFF" stroke="#181C22" strokeWidth="1.5" />

              <line x1="258" y1="84" x2="230" y2="62" stroke="#181C22" strokeWidth="1.3" strokeDasharray="2.5 2" />
              <circle cx="230" cy="62" r="3" fill="#181C22" />

              <line x1="258" y1="170" x2="206" y2="170" stroke="#181C22" strokeWidth="1.3" strokeDasharray="2.5 2" />
              <circle cx="206" cy="170" r="3" fill="#181C22" />

              <line x1="258" y1="264" x2="180" y2="262" stroke="#181C22" strokeWidth="1.3" strokeDasharray="2.5 2" />
              <circle cx="180" cy="262" r="3" fill="#181C22" />
            </svg>

            {/* Left Callout Badges */}
            <button
              type="button"
              style={{ opacity: regionOpacity('north') }}
              onClick={() => handleSelectCity('桃園市')}
              className={`absolute left-2 top-8 bg-mondrian-yellow text-on-mondrian-yellow border-2 border-ink-border rounded-sm px-2 py-1 text-left cursor-pointer transition-all ${
                selectedCityName === '桃園市' ? 'ring-2 ring-ink-border mondrian-shadow' : ''
              }`}
            >
              <div className="flex items-center gap-1">
                <span className="font-label text-label-sm">桃園市</span>
                <span className="material-symbols-outlined text-[12px]" aria-hidden="true">
                  star
                </span>
              </div>
              <span className="font-mono text-mono-md tabular-nums block leading-tight">$16.8萬</span>
            </button>

            <button
              type="button"
              style={{ opacity: regionOpacity('north') }}
              onClick={() => handleSelectCity('新竹市')}
              className={`absolute left-2 top-24 bg-light-surface-container-lowest text-light-on-surface border border-ink-border rounded-sm px-2 py-1 text-left hover:bg-mondrian-blue-tint cursor-pointer ${
                selectedCityName === '新竹市' ? 'ring-2 ring-ink-border mondrian-shadow' : ''
              }`}
            >
              <span className="font-label text-label-sm block">新竹市</span>
              <span className="font-mono text-mono-md text-mondrian-blue tabular-nums block leading-tight">
                $15.2萬
              </span>
            </button>

            <button
              type="button"
              style={{ opacity: regionOpacity('central') }}
              onClick={() => handleSelectCity('台中市')}
              className={`absolute left-2 top-40 bg-light-surface-container-lowest text-light-on-surface border border-ink-border rounded-sm px-2 py-1 text-left hover:bg-mondrian-blue-tint cursor-pointer ${
                selectedCityName === '台中市' ? 'ring-2 ring-ink-border mondrian-shadow' : ''
              }`}
            >
              <span className="font-label text-label-sm block">台中市</span>
              <span className="font-mono text-mono-md text-mondrian-blue tabular-nums block leading-tight">
                $13.4萬
              </span>
            </button>

            <button
              type="button"
              style={{ opacity: regionOpacity('south') }}
              onClick={() => handleSelectCity('台南市')}
              className={`absolute left-2 bottom-20 bg-light-surface-container-lowest text-light-on-surface border border-ink-border rounded-sm px-2 py-1 text-left hover:bg-mondrian-blue-tint cursor-pointer ${
                selectedCityName === '台南市' ? 'ring-2 ring-ink-border mondrian-shadow' : ''
              }`}
            >
              <span className="font-label text-label-sm block">台南市</span>
              <span className="font-mono text-mono-md text-mondrian-blue tabular-nums block leading-tight">
                $12.6萬
              </span>
            </button>

            <button
              type="button"
              style={{ opacity: regionOpacity('south') }}
              onClick={() => handleSelectCity('高雄市')}
              className={`absolute left-2 bottom-3 bg-mondrian-red text-on-mondrian-red border-2 border-ink-border rounded-sm px-2 py-1 text-left cursor-pointer ${
                selectedCityName === '高雄市' ? 'ring-2 ring-ink-border mondrian-shadow' : ''
              }`}
            >
              <span className="font-label text-label-sm block">高雄市</span>
              <span className="font-mono text-mono-md tabular-nums block leading-tight">$14.4萬</span>
            </button>

            {/* Right Callout Badges */}
            <button
              type="button"
              style={{ opacity: regionOpacity('north') }}
              onClick={() => handleSelectCity('台北市')}
              className={`absolute right-2 top-3 bg-mondrian-blue text-on-mondrian-blue border-2 border-ink-border rounded-sm px-2 py-1 text-left cursor-pointer ${
                selectedCityName === '台北市' ? 'ring-2 ring-ink-border mondrian-shadow' : ''
              }`}
            >
              <span className="font-label text-label-sm block">台北市</span>
              <span className="font-mono text-mono-md tabular-nums block leading-tight">$14.6萬</span>
            </button>

            <button
              type="button"
              style={{ opacity: regionOpacity('north') }}
              onClick={() => handleSelectCity('新北市')}
              className={`absolute right-2 top-16 bg-light-surface-container-lowest text-light-on-surface border border-ink-border rounded-sm px-2 py-1 text-left hover:bg-mondrian-blue-tint cursor-pointer ${
                selectedCityName === '新北市' ? 'ring-2 ring-ink-border mondrian-shadow' : ''
              }`}
            >
              <span className="font-label text-label-sm block">新北市</span>
              <span className="font-mono text-mono-md text-mondrian-blue tabular-nums block leading-tight">
                $13.8萬
              </span>
            </button>

            <button
              type="button"
              style={{ opacity: regionOpacity('east') }}
              onClick={() => handleSelectCity('花蓮縣')}
              className={`absolute right-2 top-40 bg-light-surface-container-lowest text-light-on-surface border border-ink-border rounded-sm px-2 py-1 text-left hover:bg-mondrian-blue-tint cursor-pointer ${
                selectedCityName === '花蓮縣' ? 'ring-2 ring-ink-border mondrian-shadow' : ''
              }`}
            >
              <span className="font-label text-label-sm block">花蓮縣</span>
              <span className="font-mono text-mono-md text-mondrian-blue tabular-nums block leading-tight">
                $12.2萬
              </span>
            </button>

            <button
              type="button"
              style={{ opacity: regionOpacity('east') }}
              onClick={() => handleSelectCity('台東縣')}
              className={`absolute right-2 bottom-20 bg-light-surface-container-lowest text-light-on-surface border border-ink-border rounded-sm px-2 py-1 text-left hover:bg-mondrian-blue-tint cursor-pointer ${
                selectedCityName === '台東縣' ? 'ring-2 ring-ink-border mondrian-shadow' : ''
              }`}
            >
              <span className="font-label text-label-sm block">台東縣</span>
              <span className="font-mono text-mono-md text-mondrian-blue tabular-nums block leading-tight">
                $13.6萬
              </span>
            </button>
          </div>

          {/* Legend */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-3 bg-mondrian-blue border border-ink-border inline-block" />
              <span className="font-label text-label-sm text-light-on-surface-variant">目前所在地</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-3 bg-mondrian-yellow border border-ink-border inline-block" />
              <span className="font-label text-label-sm text-light-on-surface-variant">總額最高推薦</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-3 bg-mondrian-red border border-ink-border inline-block" />
              <span className="font-label text-label-sm text-light-on-surface-variant">特色育兒福利</span>
            </span>
          </div>
        </div>

        {/* Selected City Detail Card */}
        <article className="bg-light-surface-container-lowest rounded-md border-2 border-ink-border p-4 flex flex-col gap-3">
          <header className="flex items-center justify-between gap-2">
            <div>
              <span className="font-label text-label-sm text-light-on-surface-variant">已選取縣市</span>
              <h3 className="font-headline text-headline-md text-light-on-surface">{selectedCity.name}</h3>
            </div>
            <div className="text-right">
              <span className="font-label text-label-sm text-light-on-surface-variant">首年預估可領</span>
              <p className="font-mono text-mono-lg text-mondrian-blue tabular-nums">{selectedCity.total}</p>
            </div>
          </header>

          <div className="grid grid-cols-2 gap-2 bg-light-surface-container-low p-3 rounded-sm border border-light-outline-variant">
            <div>
              <span className="font-label text-label-sm text-light-on-surface-variant">第一胎生育獎勵</span>
              <p className="font-mono text-mono-md text-light-on-surface tabular-nums">
                {selectedCity.birth}
              </p>
            </div>
            <div>
              <span className="font-label text-label-sm text-light-on-surface-variant">新婚租屋補貼</span>
              <p className="font-mono text-mono-md text-light-on-surface tabular-nums">{selectedCity.rent}</p>
            </div>
          </div>

          <p className="font-body text-body-md text-light-on-surface-variant">{selectedCity.note}</p>

          <footer className="flex items-center gap-2 pt-1 flex-wrap">
            <button
              type="button"
              onClick={() => {
                setRelocationPair(profile.cityKey, selectedCity.key);
                navigate('relocation-calc');
              }}
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded bg-mondrian-blue text-on-mondrian-blue border-2 border-ink-border mondrian-shadow hover:bg-light-primary transition-colors duration-100 cursor-pointer whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                calculate
              </span>
              <span className="font-label text-label-lg">帶入搬遷條件試算</span>
            </button>
            {canSetAsCurrent && (
              <button
                type="button"
                disabled={profile.cityKey === selectedCity.key}
                onClick={() => setCity(selectedCity.key, selectedCity.name)}
                className={`px-3 py-2.5 rounded border-2 border-ink-border font-label text-label-md whitespace-nowrap transition-colors duration-100 ${
                  profile.cityKey === selectedCity.key
                    ? 'bg-success-tint text-on-success-tint cursor-default'
                    : 'bg-mondrian-yellow text-on-mondrian-yellow hover:bg-mondrian-yellow-tint cursor-pointer'
                }`}
              >
                {profile.cityKey === selectedCity.key ? '已為目前戶籍' : '設為目前戶籍'}
              </button>
            )}
          </footer>
        </article>
      </section>
    </AppShell>
  );
}
