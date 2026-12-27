import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  INITIAL_DOCUMENTS,
  INITIAL_LEDGER_ENTRIES,
  INITIAL_NOTIFICATIONS,
  INITIAL_PRE_RELOCATION_CHECKLIST,
  INITIAL_SOLO_CHECKLIST,
  INITIAL_SOLO_LEDGER_ENTRIES,
  INITIAL_SOLO_TRACKED_SUBSIDIES,
  INITIAL_SUPPORT_MESSAGES,
  INITIAL_TRACKED_SUBSIDIES,
  INITIAL_USER_PROFILE,
  REGIONAL_SUBSIDIES,
  STAGE_CONFIG,
} from '../data/mockData';
import {
  LedgerEntryItem,
  LifeStage,
  NotificationItem,
  PreRelocationCheckItem,
  RegionSubsidyDetailItem,
  RouteId,
  SupportMessage,
  TrackedSubsidy,
  UserProfile,
  VaultDocument,
} from '../types';

interface AppState {
  route: RouteId;
  profile: UserProfile;
  ledgerEntries: LedgerEntryItem[];
  trackedSubsidies: TrackedSubsidy[];
  notifications: NotificationItem[];
  documents: VaultDocument[];
  bookedHospitals: string[];
  supportMessages: SupportMessage[];
  preRelocationChecklist: PreRelocationCheckItem[];
  soloLedgerEntries: LedgerEntryItem[];
  soloTrackedSubsidies: TrackedSubsidy[];
  soloChecklist: PreRelocationCheckItem[];
  relocationPair: { fromKey: string; toKey: string };
  toastMessage: string | null;
}

interface AppContextValue extends AppState {
  selectedRegionKey: string;
  openRegionDetail: (cityKey: string) => void;
  hospitalCityFilter: string;
  setHospitalCityFilter: (cityKey: string) => void;
  openPartnerHospitals: (cityKey?: string) => void;
  navigate: (route: RouteId) => void;
  goBack: () => void;
  setStage: (stage: LifeStage) => void;
  setCity: (cityKey: string, cityName: string) => void;
  updateProfile: (patch: Partial<UserProfile>) => void;
  addLedgerEntry: (entry: Omit<LedgerEntryItem, 'id' | 'dateGroupLabel'>) => void;
  deleteLedgerEntry: (id: string) => void;
  addSoloLedgerEntry: (entry: Omit<LedgerEntryItem, 'id' | 'dateGroupLabel'>) => void;
  toggleChecklistDoc: (subsidyId: string, docId: string) => void;
  addTrackedFromOverview: (overviewId: string) => void;
  addTrackedItemFromRegion: (regionName: string, item: RegionSubsidyDetailItem) => void;
  markSubsidySubmitted: (subsidyId: string) => void;
  markSoloSubsidySubmitted: (subsidyId: string) => void;
  markAllNotificationsRead: () => void;
  markNotificationRead: (id: string) => void;
  toggleDocumentReady: (id: string) => void;
  addOrUpdateDocument: (payload: {
    docType: string;
    fileName: string;
    note: string;
  }) => void;
  bookHospital: (hospitalName: string) => void;
  sendSupportMessage: (text: string) => void;
  togglePreRelocationCheck: (id: string) => void;
  toggleSoloChecklist: (id: string) => void;
  setRelocationPair: (fromKey: string, toKey: string) => void;
  bindPartner: (partnerCode: string) => void;
  unbindPartner: () => void;
  clearAppCache: () => void;
  showToast: (msg: string) => void;
  resetDemoData: () => void;
}

const STORAGE_KEY = 'blueprint_ledger_state_v2';

const DEFAULT_STATE: Omit<AppState, 'route' | 'toastMessage'> = {
  profile: INITIAL_USER_PROFILE,
  ledgerEntries: INITIAL_LEDGER_ENTRIES,
  trackedSubsidies: INITIAL_TRACKED_SUBSIDIES,
  notifications: INITIAL_NOTIFICATIONS,
  documents: INITIAL_DOCUMENTS,
  bookedHospitals: [],
  supportMessages: INITIAL_SUPPORT_MESSAGES,
  preRelocationChecklist: INITIAL_PRE_RELOCATION_CHECKLIST,
  soloLedgerEntries: INITIAL_SOLO_LEDGER_ENTRIES,
  soloTrackedSubsidies: INITIAL_SOLO_TRACKED_SUBSIDIES,
  soloChecklist: INITIAL_SOLO_CHECKLIST,
  relocationPair: { fromKey: 'taipei', toKey: 'taoyuan' },
};

const AppContext = createContext<AppContextValue | null>(null);

function formatDateGroup(dateStr: string): string {
  if (dateStr === '2026-12-14') return '12/14（今日）';
  if (dateStr === '2026-12-10') return '12/10';
  if (dateStr >= '2026-12-01' && dateStr <= '2026-12-05') return '12/01 – 12/05';
  const parts = dateStr.split('-');
  if (parts.length === 3) {
    return `${parts[1]}/${parts[2]}`;
  }
  return dateStr;
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [persisted, setPersisted] = useState<Omit<AppState, 'route' | 'toastMessage'>>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          profile: { ...INITIAL_USER_PROFILE, ...parsed.profile },
          ledgerEntries: Array.isArray(parsed.ledgerEntries)
            ? parsed.ledgerEntries
            : INITIAL_LEDGER_ENTRIES,
          trackedSubsidies: Array.isArray(parsed.trackedSubsidies)
            ? parsed.trackedSubsidies
            : INITIAL_TRACKED_SUBSIDIES,
          notifications: Array.isArray(parsed.notifications)
            ? parsed.notifications
            : INITIAL_NOTIFICATIONS,
          documents: Array.isArray(parsed.documents) ? parsed.documents : INITIAL_DOCUMENTS,
          bookedHospitals: Array.isArray(parsed.bookedHospitals) ? parsed.bookedHospitals : [],
          supportMessages: Array.isArray(parsed.supportMessages)
            ? parsed.supportMessages
            : INITIAL_SUPPORT_MESSAGES,
          preRelocationChecklist: Array.isArray(parsed.preRelocationChecklist)
            ? parsed.preRelocationChecklist
            : INITIAL_PRE_RELOCATION_CHECKLIST,
          soloLedgerEntries: Array.isArray(parsed.soloLedgerEntries)
            ? parsed.soloLedgerEntries
            : INITIAL_SOLO_LEDGER_ENTRIES,
          soloTrackedSubsidies: Array.isArray(parsed.soloTrackedSubsidies)
            ? parsed.soloTrackedSubsidies
            : INITIAL_SOLO_TRACKED_SUBSIDIES,
          soloChecklist: Array.isArray(parsed.soloChecklist)
            ? parsed.soloChecklist
            : INITIAL_SOLO_CHECKLIST,
          relocationPair:
            parsed.relocationPair?.fromKey && parsed.relocationPair?.toKey
              ? parsed.relocationPair
              : { fromKey: 'taipei', toKey: 'taoyuan' },
        };
      }
    } catch {
      // Ignore corrupted localStorage
    }
    return DEFAULT_STATE;
  });

  const [routeHistory, setRouteHistory] = useState<RouteId[]>(['home']);
  const [selectedRegionKey, setSelectedRegionKey] = useState<string>('taoyuan');
  const [hospitalCityFilter, setHospitalCityFilter] = useState<string>('all');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const route = routeHistory[routeHistory.length - 1] ?? 'home';

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(persisted));
    } catch {
      // Ignore storage quota errors
    }
  }, [persisted]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [route]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3200);
  };

  const navigate = (nextRoute: RouteId) => {
    setRouteHistory((prev) => {
      if (prev[prev.length - 1] === nextRoute) return prev;
      return [...prev.slice(-15), nextRoute];
    });
  };

  const goBack = () => {
    setRouteHistory((prev) => {
      if (prev.length <= 1) return ['home'];
      return prev.slice(0, -1);
    });
  };

  const openRegionDetail = (cityKey: string) => {
    setSelectedRegionKey(cityKey);
    navigate('region-detail');
  };

  const openPartnerHospitals = (cityKey?: string) => {
    setHospitalCityFilter(cityKey ?? 'all');
    navigate('partner-hospitals');
  };

  const setStage = (stage: LifeStage) => {
    setPersisted((prev) => ({
      ...prev,
      profile: { ...prev.profile, stage },
    }));
  };

  const setCity = (cityKey: string, cityName: string) => {
    setPersisted((prev) => ({
      ...prev,
      profile: { ...prev.profile, cityKey, cityName },
    }));
    showToast(`已切換目前戶籍地為「${cityName}」`);
  };

  const updateProfile = (patch: Partial<UserProfile>) => {
    setPersisted((prev) => ({
      ...prev,
      profile: { ...prev.profile, ...patch },
    }));
  };

  const addLedgerEntry = (entry: Omit<LedgerEntryItem, 'id' | 'dateGroupLabel'>) => {
    const newItem: LedgerEntryItem = {
      ...entry,
      id: `led-${Date.now()}`,
      dateGroupLabel: formatDateGroup(entry.date),
    };
    setPersisted((prev) => ({
      ...prev,
      ledgerEntries: [newItem, ...prev.ledgerEntries],
    }));
    showToast(`已記錄「${entry.title}」NT$ ${entry.amount.toLocaleString()}`);
  };

  const deleteLedgerEntry = (id: string) => {
    setPersisted((prev) => ({
      ...prev,
      ledgerEntries: prev.ledgerEntries.filter((e) => e.id !== id),
    }));
  };

  const addSoloLedgerEntry = (entry: Omit<LedgerEntryItem, 'id' | 'dateGroupLabel'>) => {
    const newItem: LedgerEntryItem = {
      ...entry,
      id: `sled-${Date.now()}`,
      dateGroupLabel: formatDateGroup(entry.date),
    };
    setPersisted((prev) => ({
      ...prev,
      soloLedgerEntries: [newItem, ...prev.soloLedgerEntries],
    }));
    showToast(`已儲存個人紀錄「${entry.title}」NT$ ${entry.amount.toLocaleString()}`);
  };

  const toggleChecklistDoc = (subsidyId: string, docId: string) => {
    setPersisted((prev) => ({
      ...prev,
      trackedSubsidies: prev.trackedSubsidies.map((sub) => {
        if (sub.id !== subsidyId || !sub.checklist) return sub;
        return {
          ...sub,
          checklist: sub.checklist.map((doc) =>
            doc.id === docId ? { ...doc, checked: !doc.checked } : doc
          ),
        };
      }),
    }));
  };

  const addTrackedFromOverview = (overviewId: string) => {
    const existing = persisted.trackedSubsidies.find((s) => s.overviewId === overviewId);
    if (existing) {
      showToast(`「${existing.title}」已在您的申請清單中`);
      return;
    }
    const regional = REGIONAL_SUBSIDIES.find((r) => r.id === overviewId);
    if (!regional) return;

    const newTracked: TrackedSubsidy = {
      id: `trk-${Date.now()}`,
      overviewId: regional.id,
      status: 'todo',
      badgeText: `${regional.regionLabel} · ${regional.conditionLabel}`,
      badgeTone: 'yellow',
      title: regional.title,
      amountLabel: regional.amountLabel,
      amountValue: regional.amountValue,
      description: regional.bullets.join('；'),
      checklist: [
        { id: `chk-${Date.now()}-1`, label: '戶口名簿或戶籍謄本', checked: true },
        { id: `chk-${Date.now()}-2`, label: '申請人身分證與存摺封面', checked: false },
      ],
      footerNote: `${regional.regionLabel}政府受理`,
      actionLabel: '前往線上申請',
      actionRoute: 'subsidy-apply',
    };

    setPersisted((prev) => ({
      ...prev,
      trackedSubsidies: [newTracked, ...prev.trackedSubsidies],
    }));
    showToast(`已將「${regional.title}」加入待申請清單`);
  };

  const addTrackedItemFromRegion = (regionName: string, item: RegionSubsidyDetailItem) => {
    if (!persisted.profile.partnerBound) {
      const existingSolo = persisted.soloTrackedSubsidies.find((s) => s.overviewId === item.id);
      if (existingSolo) {
        showToast(`「${item.title}」已在您的個人申請清單中`);
        return;
      }
      const newSolo: TrackedSubsidy = {
        id: `strk-${Date.now()}`,
        overviewId: item.id,
        status: 'todo',
        badgeText: `${regionName} · ${item.categoryTag}`,
        badgeTone: item.tone,
        title: item.title,
        amountLabel: item.amountLabel,
        amountValue: item.amountValue,
        description: item.conditions.join('；'),
        checklist: [
          { id: `schk-${Date.now()}-1`, label: '申請人身分證與存摺封面', checked: true },
          { id: `schk-${Date.now()}-2`, label: '設籍或租賃證明文件', checked: false },
        ],
        footerNote: `${item.authority}受理`,
        actionLabel: '前往線上申請',
        actionRoute: 'subsidy-apply',
      };
      setPersisted((prev) => ({
        ...prev,
        soloTrackedSubsidies: [newSolo, ...prev.soloTrackedSubsidies],
      }));
      showToast(`已將「${item.title}」加入個人補助清單`);
      return;
    }

    const existing = persisted.trackedSubsidies.find((s) => s.overviewId === item.id);
    if (existing) {
      showToast(`「${item.title}」已在您的申請清單中`);
      return;
    }
    const newTracked: TrackedSubsidy = {
      id: `trk-${Date.now()}`,
      overviewId: item.id,
      status: 'todo',
      badgeText: `${regionName} · ${item.categoryTag}`,
      badgeTone: item.tone,
      title: item.title,
      amountLabel: item.amountLabel,
      amountValue: item.amountValue,
      description: item.conditions.join('；'),
      checklist: [
        { id: `chk-${Date.now()}-1`, label: '戶口名簿或戶籍謄本', checked: true },
        { id: `chk-${Date.now()}-2`, label: '申請人身分證與存摺封面', checked: false },
      ],
      footerNote: `${item.authority}受理`,
      actionLabel: '前往線上申請',
      actionRoute: 'subsidy-apply',
    };
    setPersisted((prev) => ({
      ...prev,
      trackedSubsidies: [newTracked, ...prev.trackedSubsidies],
    }));
    showToast(`已將「${item.title}」加入待申請清單`);
  };

  const markSubsidySubmitted = (subsidyId: string) => {
    setPersisted((prev) => ({
      ...prev,
      trackedSubsidies: prev.trackedSubsidies.map((sub) =>
        sub.id === subsidyId
          ? {
              ...sub,
              status: 'review',
              badgeText: '審核中 · 預計 14 個工作天',
              badgeTone: 'blue',
            }
          : sub
      ),
    }));
  };

  const markSoloSubsidySubmitted = (subsidyId: string) => {
    setPersisted((prev) => ({
      ...prev,
      soloTrackedSubsidies: prev.soloTrackedSubsidies.map((sub) =>
        sub.id === subsidyId
          ? {
              ...sub,
              status: 'review',
              badgeText: '審核中 · 將追蹤個人入帳進度',
              badgeTone: 'blue',
            }
          : sub
      ),
    }));
  };

  const markAllNotificationsRead = () => {
    setPersisted((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => ({ ...n, unread: false })),
    }));
    showToast('已將全部提醒標記為已讀');
  };

  const markNotificationRead = (id: string) => {
    setPersisted((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => (n.id === id ? { ...n, unread: false } : n)),
    }));
  };

  const toggleDocumentReady = (id: string) => {
    setPersisted((prev) => ({
      ...prev,
      documents: prev.documents.map((d) =>
        d.id === id
          ? {
              ...d,
              ready: !d.ready,
              updatedAt: !d.ready ? '2026/12/16' : '待補件',
              description: !d.ready ? '已於 2026/12/16 拍照上傳完成' : '需含出租人與承租人簽章頁',
            }
          : d
      ),
    }));
    showToast('已更新文件備齊狀態');
  };

  const addOrUpdateDocument = (payload: { docType: string; fileName: string; note: string }) => {
    setPersisted((prev) => {
      const matched = prev.documents.find((d) => payload.docType.includes(d.title.slice(0, 5)));
      if (matched) {
        return {
          ...prev,
          documents: prev.documents.map((d) =>
            d.id === matched.id
              ? {
                  ...d,
                  ready: true,
                  updatedAt: '2026/12/16',
                  description: `${payload.fileName} · ${payload.note || 'AES-256 加密建檔'}`,
                }
              : d
          ),
        };
      }
      const newDoc: VaultDocument = {
        id: `doc-${Date.now()}`,
        title: payload.docType,
        category: '補助佐證文件',
        applicableText: '適用：伴侶婚育與租屋補助申辦',
        icon: 'description',
        iconTone: 'blue',
        description: `${payload.fileName} · ${payload.note || '已於 2026/12/16 加密建檔'}`,
        ready: true,
        updatedAt: '2026/12/16',
        requiredFor: ['其他補助申請佐證'],
      };
      return {
        ...prev,
        documents: [newDoc, ...prev.documents],
      };
    });
  };

  const bookHospital = (hospitalName: string) => {
    setPersisted((prev) => ({
      ...prev,
      bookedHospitals: prev.bookedHospitals.includes(hospitalName)
        ? prev.bookedHospitals
        : [...prev.bookedHospitals, hospitalName],
    }));
  };

  const sendSupportMessage = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const isQuickFaq =
      trimmed.includes('同意書') || trimmed.includes('同時領') || trimmed.includes('托育');
    const replyText = isQuickFaq
      ? '已為您調閱對應補助規定：多數中央給付（如勞保生育給付）與地方生育獎勵金可同時請領，且 300 億租金補貼無須檢附房東同意書即可申辦。'
      : '已收到您的問題！專員正在為您核對最新各縣市補助細則，並可先使用下方「搬遷條件試算」檢視跨縣市差額。';

    setPersisted((prev) => ({
      ...prev,
      supportMessages: [
        ...prev.supportMessages,
        { id: `sup-u-${Date.now()}`, sender: 'user', text: trimmed },
        {
          id: `sup-a-${Date.now() + 1}`,
          sender: 'agent',
          text: replyText,
          actionLabel: isQuickFaq ? undefined : '前往搬遷條件試算',
          actionRoute: isQuickFaq ? undefined : 'relocation-calc',
        },
      ],
    }));
  };

  const togglePreRelocationCheck = (id: string) => {
    setPersisted((prev) => ({
      ...prev,
      preRelocationChecklist: prev.preRelocationChecklist.map((item) =>
        item.id === id ? { ...item, checked: !item.checked } : item
      ),
    }));
  };

  const toggleSoloChecklist = (id: string) => {
    setPersisted((prev) => ({
      ...prev,
      soloChecklist: prev.soloChecklist.map((item) =>
        item.id === id ? { ...item, checked: !item.checked } : item
      ),
    }));
  };

  const setRelocationPair = (fromKey: string, toKey: string) => {
    setPersisted((prev) => ({
      ...prev,
      relocationPair: { fromKey, toKey },
    }));
  };

  const bindPartner = (partnerCode: string) => {
    const cleaned = partnerCode.trim().toUpperCase() || 'BP-2026-LN';
    setPersisted((prev) => ({
      ...prev,
      profile: {
        ...prev.profile,
        partnerBound: true,
        partnerName: '林小姐',
        inviteCode: cleaned,
      },
    }));
    showToast(`已完成伴侶共享綁定（${cleaned}）`);
  };

  const unbindPartner = () => {
    setPersisted((prev) => ({
      ...prev,
      profile: {
        ...prev.profile,
        partnerBound: false,
      },
    }));
    showToast('已解除伴侶共享綁定，切換為個人模式');
  };

  const clearAppCache = () => {
    setPersisted((prev) => ({
      ...prev,
      profile: { ...prev.profile, cacheSizeMb: 0 },
    }));
    showToast('已清理暫存資料完成（0 MB）');
  };

  const resetDemoData = () => {
    setPersisted(DEFAULT_STATE);
    localStorage.removeItem(STORAGE_KEY);
    showToast('已重置為預設範例資料');
  };

  return (
    <AppContext.Provider
      value={{
        route,
        ...persisted,
        selectedRegionKey,
        openRegionDetail,
        hospitalCityFilter,
        setHospitalCityFilter,
        openPartnerHospitals,
        toastMessage,
        navigate,
        goBack,
        setStage,
        setCity,
        updateProfile,
        addLedgerEntry,
        deleteLedgerEntry,
        addSoloLedgerEntry,
        toggleChecklistDoc,
        addTrackedFromOverview,
        addTrackedItemFromRegion,
        markSubsidySubmitted,
        markSoloSubsidySubmitted,
        markAllNotificationsRead,
        markNotificationRead,
        toggleDocumentReady,
        addOrUpdateDocument,
        bookHospital,
        sendSupportMessage,
        togglePreRelocationCheck,
        toggleSoloChecklist,
        setRelocationPair,
        bindPartner,
        unbindPartner,
        clearAppCache,
        showToast,
        resetDemoData,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}

export function useEstimatedStageTotal(): number {
  const { profile } = useApp();
  const base = STAGE_CONFIG[profile.stage].baseTotal;
  const cityDeltaMap: Record<string, number> = {
    taipei: 0,
    newtaipei: -12400,
    'new-taipei': -12400,
    taoyuan: -9000,
    hsinchu: 12000,
    taichung: -22000,
    tainan: -26000,
    kaohsiung: -12960,
  };
  return base + (cityDeltaMap[profile.cityKey] ?? -15000);
}
