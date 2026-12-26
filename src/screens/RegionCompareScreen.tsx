import { useState } from 'react';
import { AppShell, ContextualHeader } from '../components/SharedChrome';
import { useApp } from '../context/AppContext';
import { TAIWAN_COUNTY_PATHS, TAIWAN_INSET_FRAMES } from '../data/taiwanMapPaths';
import { TAIWAN_22_REGIONS, getTaiwanRegionByKey } from '../data/taiwanRegionsData';
import { TaiwanRegionProfile } from '../types';

type MapRegionKey = 'all' | 'north' | 'central' | 'south' | 'east';

interface CalloutPlacement {
  boxX: number;
  boxY: number;
  boxW: number;
  boxH: number;
  anchorX: number;
  anchorY: number;
}

const CALLOUT_PLACEMENTS: Record<string, CalloutPlacement> = {
  keelung: { boxX: 522, boxY: 22, boxW: 102, boxH: 32, anchorX: 522, anchorY: 38 },
  taipei: { boxX: 522, boxY: 64, boxW: 102, boxH: 32, anchorX: 522, anchorY: 80 },
  newtaipei: { boxX: 522, boxY: 106, boxW: 102, boxH: 32, anchorX: 522, anchorY: 122 },
  hsinchu: { boxX: 196, boxY: 94, boxW: 104, boxH: 32, anchorX: 300, anchorY: 110 },
  chiayi: { boxX: 126, boxY: 332, boxW: 102, boxH: 32, anchorX: 228, anchorY: 348 },
};

const LABEL_OFFSETS: Record<string, { dx?: number; dy?: number }> = {
  taoyuan: { dx: -2, dy: 2 },
  hsinchucounty: { dx: 4, dy: 6 },
  miaoli: { dx: -2, dy: 3 },
  yilan: { dx: 2, dy: 4 },
  taichung: { dx: 0, dy: 2 },
  changhua: { dx: -2, dy: 2 },
  nantou: { dx: 2, dy: 4 },
  hualien: { dx: 2, dy: 0 },
  yunlin: { dx: -4, dy: 2 },
  chiayicounty: { dx: 22, dy: 12 },
  tainan: { dx: 0, dy: 4 },
  kaohsiung: { dx: 2, dy: 4 },
  taitung: { dx: 2, dy: 4 },
  pingtung: { dx: 2, dy: -4 },
};

const ZONE_CHIPS: { key: Exclude<MapRegionKey, 'all'>; label: string }[] = [
  { key: 'north', label: '北北基桃竹' },
  { key: 'central', label: '苗中彰投' },
  { key: 'south', label: '雲嘉南高屏' },
  { key: 'east', label: '宜花東離島' },
];

export function RegionCompareScreen() {
  const { profile, openRegionDetail, navigate } = useApp();
  const [regionFilter, setRegionFilter] = useState<MapRegionKey>('all');
  const [hoveredKey, setHoveredKey] = useState<string | null>(null);

  const isPartner = profile.partnerBound;
  const topKey = isPartner ? 'taoyuan' : 'newtaipei';
  const featureKeys = isPartner ? new Set(['kaohsiung', 'hsinchu']) : new Set(['taoyuan', 'taipei']);

  const toggleRegion = (key: Exclude<MapRegionKey, 'all'>) => {
    setRegionFilter((prev) => (prev === key ? 'all' : key));
  };

  const getRegionOpacity = (zone: Exclude<MapRegionKey, 'all'>) =>
    regionFilter === 'all' || regionFilter === zone ? 1 : 0.25;

  const getCountyStyle = (countyKey: string, isHovered: boolean) => {
    if (profile.cityKey === countyKey) {
      return { fill: '#0B4F9C', text: '#FFFFFF', subText: '#FFDF9D', strokeWidth: 2.2 };
    }
    if (countyKey === topKey) {
      return { fill: '#F2B705', text: '#181C22', subText: '#181C22', strokeWidth: 2.2 };
    }
    if (countyKey === 'kaohsiung' && isPartner) {
      return { fill: '#C81E1E', text: '#FFFFFF', subText: '#FFEDEA', strokeWidth: 2 };
    }
    if (featureKeys.has(countyKey)) {
      return { fill: '#FFEDEA', text: '#410002', subText: '#B90E15', strokeWidth: 1.8 };
    }
    if (isHovered) {
      return { fill: '#FFEFD4', text: '#181C22', subText: '#0B4F9C', strokeWidth: 2 };
    }
    return { fill: '#FFFFFF', text: '#181C22', subText: '#0B4F9C', strokeWidth: 1.5 };
  };

  const filteredCards: TaiwanRegionProfile[] = TAIWAN_22_REGIONS.filter(
    (r) => regionFilter === 'all' || r.zone === regionFilter
  );

  const hoveredRegion = hoveredKey ? getTaiwanRegionByKey(hoveredKey) : null;

  return (
    <AppShell
      activeTab="home"
      header={
        <ContextualHeader
          title={isPartner ? '縣市補助地圖比較' : '個人補助縣市地圖'}
          subtitle={isPartner ? '點擊縣市查看相應補助清單與金額' : '點擊縣市查看個人租屋與職訓補助'}
          backAriaLabel={isPartner ? '返回首頁' : '返回個人首頁'}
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
        <button
          type="button"
          aria-pressed={regionFilter === 'all'}
          onClick={() => setRegionFilter('all')}
          className={`shrink-0 px-3 py-1.5 rounded-sm transition-colors duration-100 cursor-pointer ${
            regionFilter === 'all'
              ? 'bg-mondrian-blue text-on-mondrian-blue border-2 border-ink-border'
              : 'bg-light-surface-container-lowest text-light-on-surface border border-ink-border hover:bg-mondrian-yellow-tint'
          }`}
        >
          <span className="font-label text-label-md">全台灣 (22)</span>
        </button>
        {ZONE_CHIPS.map((chip) => {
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

      {/* Accurate Geographic Taiwan SVG Map */}
      <section aria-label="全台補助地圖" className="flex flex-col gap-gutter-md">
        <div className="bg-light-surface-container-lowest rounded-md border-2 border-ink-border mondrian-shadow p-3 sm:p-4 flex flex-col gap-3">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <div>
              <h2 className="font-title text-title-md text-light-on-surface">
                {isPartner ? '全台首年婚育補助地圖' : '全台個人年度補助地圖'}
              </h2>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                {hoveredRegion
                  ? `點擊進入「${hoveredRegion.name}」查看補助清單（${
                      isPartner ? hoveredRegion.shortTotal : hoveredRegion.soloShortTotal
                    }）`
                  : '點選任意縣市或外島，即可查看該區完整補助清單'}
              </p>
            </div>
            <span className="font-label text-label-sm bg-mondrian-yellow-tint text-on-mondrian-yellow-tint px-2 py-0.5 rounded-sm border border-ink-border shrink-0">
              點擊進入詳情頁
            </span>
          </div>

          <div className="border-2 border-ink-border bg-mondrian-blue-tint rounded-sm p-1.5 sm:p-2 overflow-hidden">
            <svg
              viewBox="0 0 638 640"
              className="w-full h-auto block select-none"
              role="img"
              aria-label="台灣 22 縣市補助金額互動地圖"
            >
              {/* Subtle Mondrian grid backdrop */}
              <line x1="145" y1="0" x2="145" y2="640" stroke="#D5DFEE" strokeWidth="1" />
              <line x1="360" y1="0" x2="360" y2="640" stroke="#D5DFEE" strokeWidth="1" />
              <line x1="0" y1="325" x2="638" y2="325" stroke="#D5DFEE" strokeWidth="1" />

              {/* Offshore Island Inset Frames */}
              {TAIWAN_INSET_FRAMES.map((frame) => {
                const region = getTaiwanRegionByKey(frame.key);
                const amountText = isPartner ? region.shortTotal : region.soloShortTotal;
                const isSelected = profile.cityKey === frame.key;
                return (
                  <g
                    key={frame.key}
                    style={{ opacity: getRegionOpacity(region.zone) }}
                    onClick={() => openRegionDetail(frame.key)}
                    onMouseEnter={() => setHoveredKey(frame.key)}
                    onMouseLeave={() => setHoveredKey(null)}
                    className="cursor-pointer"
                  >
                    <rect
                      x={frame.x}
                      y={frame.y}
                      width={frame.w}
                      height={frame.h}
                      rx="3"
                      fill={isSelected ? '#DCE8FF' : '#F8FAFF'}
                      stroke="#181C22"
                      strokeWidth="1.5"
                      strokeDasharray="3 2"
                    />
                    <rect
                      x={frame.x}
                      y={frame.y}
                      width={frame.w}
                      height="18"
                      fill={isSelected ? '#0B4F9C' : '#181C22'}
                    />
                    <text
                      x={frame.x + frame.w / 2}
                      y={frame.y + 12.5}
                      textAnchor="middle"
                      fontSize="10"
                      fontWeight="700"
                      fill="#FFFFFF"
                    >
                      {region.shortName} {amountText}
                    </text>
                  </g>
                );
              })}

              {/* 22 County / City Geographically Accurate Paths */}
              {TAIWAN_COUNTY_PATHS.map((county) => {
                const isHovered = hoveredKey === county.key;
                const style = getCountyStyle(county.key, isHovered);
                return (
                  <path
                    key={county.key}
                    d={county.d}
                    fill={style.fill}
                    stroke="#181C22"
                    strokeWidth={isHovered ? 2.6 : style.strokeWidth}
                    strokeLinejoin="round"
                    style={{ opacity: getRegionOpacity(county.zone) }}
                    onClick={() => openRegionDetail(county.key)}
                    onMouseEnter={() => setHoveredKey(county.key)}
                    onMouseLeave={() => setHoveredKey(null)}
                    className="cursor-pointer transition-colors duration-100"
                  >
                    <title>{`${county.name}｜點擊查看補助清單`}</title>
                  </path>
                );
              })}

              {/* Direct In-Polygon Labels (14 Spacious Main-Island Counties) */}
              {TAIWAN_COUNTY_PATHS.filter(
                (c) => !c.isInset && !CALLOUT_PLACEMENTS[c.key]
              ).map((county) => {
                const region = getTaiwanRegionByKey(county.key);
                const amountText = isPartner ? region.shortTotal : region.soloShortTotal;
                const style = getCountyStyle(county.key, hoveredKey === county.key);
                const off = LABEL_OFFSETS[county.key] ?? {};
                const lx = county.cx + (off.dx ?? 0);
                const ly = county.cy + (off.dy ?? 0);
                return (
                  <g
                    key={`lbl-${county.key}`}
                    style={{ opacity: getRegionOpacity(county.zone) }}
                    onClick={() => openRegionDetail(county.key)}
                    onMouseEnter={() => setHoveredKey(county.key)}
                    onMouseLeave={() => setHoveredKey(null)}
                    className="cursor-pointer pointer-events-auto"
                  >
                    <text
                      x={lx}
                      y={ly - 3}
                      textAnchor="middle"
                      fontSize="10.5"
                      fontWeight="700"
                      fill={style.text}
                    >
                      {region.shortName}
                    </text>
                    <text
                      x={lx}
                      y={ly + 10}
                      textAnchor="middle"
                      fontSize="10"
                      fontWeight="700"
                      fontFamily="monospace"
                      fill={style.subText}
                    >
                      {amountText}
                    </text>
                  </g>
                );
              })}

              {/* Callout Badges & Leader Lines for Dense Cities (Keelung, Taipei, New Taipei, Hsinchu City, Chiayi City) */}
              {TAIWAN_COUNTY_PATHS.filter((c) => Boolean(CALLOUT_PLACEMENTS[c.key])).map(
                (county) => {
                  const p = CALLOUT_PLACEMENTS[county.key];
                  const region = getTaiwanRegionByKey(county.key);
                  const amountText = isPartner ? region.shortTotal : region.soloShortTotal;
                  const style = getCountyStyle(county.key, hoveredKey === county.key);

                  return (
                    <g
                      key={`callout-${county.key}`}
                      style={{ opacity: getRegionOpacity(county.zone) }}
                      onClick={() => openRegionDetail(county.key)}
                      onMouseEnter={() => setHoveredKey(county.key)}
                      onMouseLeave={() => setHoveredKey(null)}
                      className="cursor-pointer"
                    >
                      <line
                        x1={p.anchorX}
                        y1={p.anchorY}
                        x2={county.cx}
                        y2={county.cy}
                        stroke="#181C22"
                        strokeWidth="1.4"
                        strokeDasharray="3 2"
                      />
                      <circle
                        cx={county.cx}
                        cy={county.cy}
                        r="3"
                        fill={style.fill === '#FFFFFF' ? '#181C22' : '#FFFFFF'}
                        stroke="#181C22"
                        strokeWidth="1.4"
                      />
                      <rect
                        x={p.boxX}
                        y={p.boxY}
                        width={p.boxW}
                        height={p.boxH}
                        rx="3"
                        fill={style.fill}
                        stroke="#181C22"
                        strokeWidth="1.8"
                      />
                      <text
                        x={p.boxX + 8}
                        y={p.boxY + 13}
                        fontSize="10.5"
                        fontWeight="700"
                        fill={style.text}
                      >
                        {region.shortName}
                      </text>
                      <text
                        x={p.boxX + 8}
                        y={p.boxY + 26}
                        fontSize="10.5"
                        fontWeight="700"
                        fontFamily="monospace"
                        fill={style.subText}
                      >
                        {amountText}
                      </text>
                      <text
                        x={p.boxX + p.boxW - 10}
                        y={p.boxY + 20}
                        textAnchor="middle"
                        fontSize="11"
                        fontWeight="700"
                        fill={style.text}
                      >
                        ›
                      </text>
                    </g>
                  );
                }
              )}
            </svg>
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
            {isPartner && (
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-3 bg-mondrian-red border border-ink-border inline-block" />
                <span className="font-label text-label-sm text-light-on-surface-variant">特色育兒福利</span>
              </span>
            )}
          </div>
        </div>

        {/* All Regions Amount Directory (Clickable Cards -> RegionDetailScreen) */}
        <div className="flex flex-col gap-gutter-sm">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="font-title text-title-md text-light-on-surface">
                各縣市補助金額一覽
              </h2>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                顯示 {filteredCards.length} 個區域 · 點擊任一縣市進入詳細補助清單
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-gutter-sm">
            {filteredCards.map((region) => {
              const isCurrent = profile.cityKey === region.key;
              const isTop = region.key === topKey;
              const amount = isPartner ? region.shortTotal : region.soloShortTotal;
              const listCount = isPartner ? region.subsidies.length : region.soloSubsidies.length;

              return (
                <button
                  key={region.key}
                  type="button"
                  onClick={() => openRegionDetail(region.key)}
                  className={`rounded-md border-2 border-ink-border p-3 text-left flex flex-col justify-between gap-2 transition-colors duration-100 cursor-pointer ${
                    isCurrent
                      ? 'bg-mondrian-blue text-on-mondrian-blue mondrian-shadow'
                      : isTop
                      ? 'bg-mondrian-yellow text-on-mondrian-yellow mondrian-shadow'
                      : 'bg-light-surface-container-lowest text-light-on-surface hover:bg-mondrian-yellow-tint'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className="font-title text-title-md">{region.name}</span>
                    <span
                      className={`font-label text-label-sm px-1.5 py-0.5 rounded-sm ${
                        isCurrent
                          ? 'bg-light-surface-container-lowest text-mondrian-blue'
                          : isTop
                          ? 'bg-ink-border text-white'
                          : 'bg-light-surface-container-low text-light-on-surface-variant border border-light-outline-variant'
                      }`}
                    >
                      {listCount} 項
                    </span>
                  </div>

                  <div>
                    <span
                      className={`font-mono text-mono-lg tabular-nums block ${
                        isCurrent || isTop ? '' : 'text-mondrian-blue'
                      }`}
                    >
                      {amount}
                    </span>
                    <span
                      className={`font-label text-label-sm block mt-0.5 ${
                        isCurrent ? 'opacity-90' : isTop ? 'opacity-85' : 'text-light-on-surface-variant'
                      }`}
                    >
                      {region.residencyLabel}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>
    </AppShell>
  );
}
