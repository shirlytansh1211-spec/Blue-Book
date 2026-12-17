import { useEffect, useRef, useState } from 'react';
import { BrandMark } from '../components/BrandMark';
import { AuthShell, ContextualHeader } from '../components/SharedChrome';
import { useApp } from '../context/AppContext';
import { CITY_COMPARE_DATA, TAIWAN_CITIES_22 } from '../data/mockData';

export function AuthLoginScreen() {
  const { profile, updateProfile, navigate, showToast } = useApp();
  const [email, setEmail] = useState(profile.email);
  const [password, setPassword] = useState('Blueprint2026');
  const [showPw, setShowPw] = useState(false);

  const handleLogin = () => {
    updateProfile({ email: email.trim() || 'couple@blueprint.tw', loggedIn: true });
    showToast('已登入藍圖賬');
    navigate('home');
  };

  return (
    <AuthShell
      footer={
        <footer className="text-center pb-2">
          <button
            type="button"
            onClick={() => navigate('auth-privacy-policy')}
            className="inline-block font-label text-label-sm text-light-on-surface-variant hover:text-light-on-surface cursor-pointer"
          >
            繼續即代表同意{' '}
            <span className="text-mondrian-blue underline">隱私權政策與服務條款</span>
          </button>
        </footer>
      }
    >
      {/* Brand Identity Top */}
      <header className="flex flex-col items-center text-center gap-3 pt-4">
        <BrandMark size="lg" />
        <div className="flex flex-col gap-1">
          <h1 className="font-headline text-headline-lg text-light-on-surface">藍圖賬</h1>
          <p className="font-body text-body-md text-light-on-surface-variant">
            青年婚育補助試算與伴侶共同賬本
          </p>
        </div>
      </header>

      {/* Centered Auth Card */}
      <main className="my-auto py-gutter-lg flex flex-col gap-gutter-md">
        <section
          aria-label="帳號登入表單"
          className="bg-light-surface-container-lowest rounded-md border-2 border-ink-border mondrian-shadow p-4 flex flex-col gap-4"
        >
          {/* Auth Mode Switcher */}
          <div className="grid grid-cols-2 border-2 border-ink-border rounded-sm overflow-hidden">
            <button
              type="button"
              aria-pressed="true"
              className="py-2 px-3 bg-mondrian-blue text-on-mondrian-blue border-r-2 border-ink-border text-center"
            >
              <span className="font-label text-label-lg">登入帳號</span>
            </button>
            <button
              type="button"
              onClick={() => navigate('auth-signup')}
              className="py-2 px-3 bg-light-surface-container-lowest text-light-on-surface text-center hover:bg-light-surface-container-low transition-colors duration-100 cursor-pointer"
            >
              <span className="font-label text-label-lg">註冊新帳號</span>
            </button>
          </div>

          {/* Email Input */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="auth-email" className="font-label text-label-md text-light-on-surface">
              電子郵件或手機號碼
            </label>
            <input
              id="auth-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="couple@blueprint.tw"
              className="w-full rounded-sm border-2 border-ink-border bg-light-surface-container-low font-body text-body-md text-light-on-surface px-3 py-2 focus:ring-mondrian-blue focus:border-mondrian-blue"
            />
          </div>

          {/* Password Input with Reveal */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="auth-password" className="font-label text-label-md text-light-on-surface">
              密碼
            </label>
            <div className="relative flex items-center">
              <input
                id="auth-password"
                type={showPw ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="請輸入 8 位以上密碼"
                className="w-full rounded-sm border-2 border-ink-border bg-light-surface-container-low font-body text-body-md text-light-on-surface pl-3 pr-10 py-2 focus:ring-mondrian-blue focus:border-mondrian-blue"
              />
              <button
                type="button"
                onClick={() => setShowPw((p) => !p)}
                aria-label="顯示或隱藏密碼"
                className="absolute right-2.5 inline-flex items-center justify-center text-light-on-surface-variant hover:text-light-on-surface cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">
                  {showPw ? 'visibility_off' : 'visibility'}
                </span>
              </button>
            </div>
          </div>

          {/* Remember Me & Forgot Password */}
          <div className="flex items-center justify-between gap-2">
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                defaultChecked
                className="w-4 h-4 rounded-sm border-2 border-ink-border text-mondrian-blue focus:ring-mondrian-blue"
              />
              <span className="font-label text-label-sm text-light-on-surface-variant">記住登入狀態</span>
            </label>
            <button
              type="button"
              onClick={() => navigate('auth-forgot-password')}
              className="font-label text-label-sm text-mondrian-blue hover:underline cursor-pointer"
            >
              忘記密碼？
            </button>
          </div>

          {/* Primary Sign-In CTA */}
          <button
            type="button"
            onClick={handleLogin}
            className="w-full py-3 px-4 rounded bg-mondrian-blue text-on-mondrian-blue border-2 border-ink-border mondrian-shadow flex items-center justify-center gap-2 hover:bg-light-primary transition-colors duration-100 cursor-pointer"
          >
            <span className="font-label text-label-lg">登入藍圖賬</span>
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              arrow_forward
            </span>
          </button>

          {/* Divider */}
          <div className="flex items-center gap-3">
            <div className="flex-1 h-px bg-light-outline-variant" />
            <span className="font-label text-label-sm text-light-on-surface-variant">或使用快速登入</span>
            <div className="flex-1 h-px bg-light-outline-variant" />
          </div>

          {/* Social / Quick Sign-In */}
          <div className="grid grid-cols-2 gap-gutter-sm">
            <button
              type="button"
              onClick={() => navigate('auth-line-login')}
              className="py-2 px-3 rounded-sm bg-mondrian-yellow text-on-mondrian-yellow border-2 border-ink-border flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <span className="material-symbols-outlined text-[17px]" aria-hidden="true">
                chat_bubble
              </span>
              <span className="font-label text-label-md">LINE 登入</span>
            </button>
            <button
              type="button"
              onClick={() => navigate('auth-apple-login')}
              className="py-2 px-3 rounded-sm bg-light-surface-container-lowest text-light-on-surface border-2 border-ink-border flex items-center justify-center gap-1.5 hover:bg-light-surface-container-low cursor-pointer"
            >
              <span className="material-symbols-outlined text-[17px]" aria-hidden="true">
                passkey
              </span>
              <span className="font-label text-label-md">Apple 登入</span>
            </button>
          </div>
        </section>
      </main>
    </AuthShell>
  );
}

export function AuthSignupScreen() {
  const { updateProfile, navigate, showToast } = useApp();
  const [name, setName] = useState('陳先生');
  const [email, setEmail] = useState('couple@blueprint.tw');
  const [password, setPassword] = useState('Blueprint2026');
  const [showPw, setShowPw] = useState(false);
  const [city, setCity] = useState('台北市');
  const [inviteCode, setInviteCode] = useState('');

  const handleSignup = () => {
    const matchedCity = CITY_COMPARE_DATA.find((c) => c.name === city);
    updateProfile({
      name: name.trim() || '陳先生',
      email: email.trim() || 'couple@blueprint.tw',
      cityName: city,
      cityKey: matchedCity?.key ?? 'taipei',
      inviteCode: inviteCode.trim() || 'BP-2026-TW',
      loggedIn: true,
    });
    showToast(`歡迎加入藍圖賬！已設定戶籍為「${city}」`);
    navigate('home');
  };

  return (
    <AuthShell
      footer={
        <footer className="text-center pb-2">
          <p className="font-label text-label-sm text-light-on-surface-variant">
            註冊即代表同意{' '}
            <button
              type="button"
              onClick={() => navigate('auth-privacy-policy')}
              className="text-mondrian-blue underline cursor-pointer"
            >
              隱私權政策與服務條款
            </button>
          </p>
        </footer>
      }
    >
      <header className="flex flex-col items-center text-center gap-2.5 pt-2">
        <BrandMark size="md" />
        <div className="flex flex-col gap-0.5">
          <h1 className="font-headline text-headline-md text-light-on-surface">建立伴侶藍圖帳號</h1>
          <p className="font-body text-body-md text-light-on-surface-variant">
            1 分鐘完成設籍與婚育補助試算設定
          </p>
        </div>
      </header>

      <main className="my-auto py-gutter-md flex flex-col gap-gutter-md">
        <section
          aria-label="註冊帳號表單"
          className="bg-light-surface-container-lowest rounded-md border-2 border-ink-border mondrian-shadow p-4 flex flex-col gap-3.5"
        >
          <div className="grid grid-cols-2 border-2 border-ink-border rounded-sm overflow-hidden">
            <button
              type="button"
              onClick={() => navigate('auth-login')}
              className="py-2 px-3 bg-light-surface-container-lowest text-light-on-surface border-r-2 border-ink-border text-center hover:bg-light-surface-container-low cursor-pointer"
            >
              <span className="font-label text-label-lg">登入帳號</span>
            </button>
            <span className="py-2 px-3 bg-mondrian-blue text-on-mondrian-blue text-center">
              <span className="font-label text-label-lg">註冊新帳號</span>
            </span>
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="signup-name" className="font-label text-label-md text-light-on-surface">
              姓名或暱稱
            </label>
            <input
              id="signup-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="請輸入稱呼（例如：陳先生）"
              className="w-full rounded-sm border-2 border-ink-border bg-light-surface-container-low font-body text-body-md text-light-on-surface px-3 py-2 focus:ring-mondrian-blue focus:border-mondrian-blue"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="signup-email" className="font-label text-label-md text-light-on-surface">
              電子郵件或手機號碼
            </label>
            <input
              id="signup-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="couple@blueprint.tw"
              className="w-full rounded-sm border-2 border-ink-border bg-light-surface-container-low font-body text-body-md text-light-on-surface px-3 py-2 focus:ring-mondrian-blue focus:border-mondrian-blue"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="signup-password" className="font-label text-label-md text-light-on-surface">
              設定密碼
            </label>
            <div className="relative flex items-center">
              <input
                id="signup-password"
                type={showPw ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="至少 8 位英數混合密碼"
                className="w-full rounded-sm border-2 border-ink-border bg-light-surface-container-low font-body text-body-md text-light-on-surface pl-3 pr-10 py-2 focus:ring-mondrian-blue focus:border-mondrian-blue"
              />
              <button
                type="button"
                onClick={() => setShowPw((p) => !p)}
                aria-label="顯示或隱藏密碼"
                className="absolute right-2.5 inline-flex items-center justify-center text-light-on-surface-variant hover:text-light-on-surface cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">
                  {showPw ? 'visibility_off' : 'visibility'}
                </span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-gutter-sm">
            <div className="flex flex-col gap-1">
              <label htmlFor="signup-city" className="font-label text-label-md text-light-on-surface">
                目前戶籍縣市
              </label>
              <select
                id="signup-city"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full rounded-sm border-2 border-ink-border bg-light-surface-container-low font-body text-body-md text-light-on-surface px-2.5 py-2 focus:ring-mondrian-blue focus:border-mondrian-blue"
              >
                {TAIWAN_CITIES_22.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex flex-col gap-1">
              <label htmlFor="signup-code" className="font-label text-label-md text-light-on-surface">
                伴侶邀請碼
              </label>
              <input
                id="signup-code"
                type="text"
                value={inviteCode}
                onChange={(e) => setInviteCode(e.target.value)}
                placeholder="選填 BP-2026"
                className="w-full rounded-sm border-2 border-ink-border bg-light-surface-container-low font-mono text-mono-md text-light-on-surface px-2.5 py-2 focus:ring-mondrian-blue focus:border-mondrian-blue"
              />
            </div>
          </div>

          <button
            type="button"
            onClick={handleSignup}
            className="w-full py-3 px-4 rounded bg-mondrian-blue text-on-mondrian-blue border-2 border-ink-border mondrian-shadow flex items-center justify-center gap-2 hover:bg-light-primary transition-colors duration-100 cursor-pointer"
          >
            <span className="font-label text-label-lg">建立帳號並開始試算</span>
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              arrow_forward
            </span>
          </button>

          <div className="flex items-center gap-3">
            <div className="flex-1 h-px bg-light-outline-variant" />
            <span className="font-label text-label-sm text-light-on-surface-variant">或使用快速註冊</span>
            <div className="flex-1 h-px bg-light-outline-variant" />
          </div>

          <div className="grid grid-cols-2 gap-gutter-sm">
            <button
              type="button"
              onClick={() => navigate('auth-line-login')}
              className="py-2 px-3 rounded-sm bg-mondrian-yellow text-on-mondrian-yellow border-2 border-ink-border flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <span className="material-symbols-outlined text-[17px]" aria-hidden="true">
                chat_bubble
              </span>
              <span className="font-label text-label-md">LINE 註冊</span>
            </button>
            <button
              type="button"
              onClick={() => navigate('auth-apple-login')}
              className="py-2 px-3 rounded-sm bg-light-surface-container-lowest text-light-on-surface border-2 border-ink-border flex items-center justify-center gap-1.5 hover:bg-light-surface-container-low cursor-pointer"
            >
              <span className="material-symbols-outlined text-[17px]" aria-hidden="true">
                passkey
              </span>
              <span className="font-label text-label-md">Apple 註冊</span>
            </button>
          </div>
        </section>
      </main>
    </AuthShell>
  );
}

export function AuthLineLoginScreen() {
  const { profile, updateProfile, goBack, navigate, showToast } = useApp();
  const [linePush, setLinePush] = useState(profile.lineNotifyEnabled);

  const handleAuthorize = () => {
    updateProfile({ lineNotifyEnabled: linePush, loggedIn: true });
    showToast('已透過 LINE 帳號授權登入藍圖賬');
    navigate('home');
  };

  return (
    <AuthShell
      footer={
        <footer className="text-center pb-2">
          <p className="font-label text-label-sm text-light-on-surface-variant">
            授權登入即代表同意{' '}
            <button
              type="button"
              onClick={() => navigate('auth-privacy-policy')}
              className="text-mondrian-blue underline cursor-pointer"
            >
              隱私權政策與服務條款
            </button>
          </p>
        </footer>
      }
    >
      <header className="flex flex-col gap-gutter-lg pt-1">
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={goBack}
            aria-label="返回登入頁面"
            className="inline-flex items-center justify-center w-10 h-10 rounded bg-light-surface-container-lowest text-light-on-surface border-2 border-ink-border hover:bg-mondrian-yellow-tint transition-colors duration-100 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              arrow_back
            </span>
          </button>
          <span className="font-label text-label-sm px-2.5 py-1 rounded-sm bg-mondrian-yellow text-on-mondrian-yellow border border-ink-border">
            LINE 官方帳號連動
          </span>
        </div>

        <div className="flex flex-col items-center text-center gap-2.5">
          <div className="flex items-center gap-3">
            <div
              className="w-12 h-12 rounded-md border-2 border-ink-border bg-mondrian-yellow text-on-mondrian-yellow mondrian-shadow flex items-center justify-center"
              aria-hidden="true"
            >
              <span className="material-symbols-outlined text-[24px]">chat_bubble</span>
            </div>
            <span className="material-symbols-outlined text-[20px] text-light-on-surface-variant" aria-hidden="true">
              sync_alt
            </span>
            <BrandMark size="md" />
          </div>
          <div className="flex flex-col gap-1">
            <h1 className="font-headline text-headline-md text-light-on-surface">使用 LINE 帳號授權登入</h1>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              快速登入藍圖賬，並於 LINE 接收補助到期與補件提醒
            </p>
          </div>
        </div>
      </header>

      <main className="my-auto py-gutter-lg flex flex-col gap-gutter-md">
        <section
          aria-label="LINE 授權帳號資訊"
          className="bg-light-surface-container-lowest rounded-md border-2 border-ink-border mondrian-shadow p-4 flex flex-col gap-4"
        >
          <div className="p-3 rounded-sm bg-light-surface-container-low border-2 border-ink-border flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-11 h-11 rounded-sm bg-mondrian-blue text-on-mondrian-blue border-2 border-ink-border flex items-center justify-center shrink-0">
                <span className="font-title text-title-md">陳</span>
              </div>
              <div className="flex flex-col min-w-0">
                <span className="font-title text-title-md text-light-on-surface">{profile.name}</span>
                <span className="font-mono text-mono-md text-light-on-surface-variant tabular-nums">
                  LINE ID: chen_bp2026
                </span>
              </div>
            </div>
            <span className="font-label text-label-sm px-2 py-0.5 rounded-sm bg-success-tint text-on-success-tint border border-success shrink-0">
              已驗證
            </span>
          </div>

          <div className="flex flex-col gap-2.5">
            <span className="font-label text-label-md text-light-on-surface">藍圖賬將取得以下授權項目：</span>

            <div className="flex items-start gap-2.5 p-2.5 rounded-sm bg-light-surface-container-lowest border border-light-outline-variant">
              <span className="material-symbols-outlined text-[18px] text-mondrian-blue shrink-0 mt-0.5" aria-hidden="true">
                check_circle
              </span>
              <div className="flex flex-col gap-0.5">
                <span className="font-label text-label-md text-light-on-surface">基本個人資料與顯示名稱</span>
                <span className="font-body text-body-md text-light-on-surface-variant">
                  用於建立個人或伴侶共同賬本檔案
                </span>
              </div>
            </div>

            <label className="flex items-start gap-2.5 p-2.5 rounded-sm bg-light-surface-container-lowest border border-light-outline-variant cursor-pointer">
              <input
                type="checkbox"
                checked={linePush}
                onChange={(e) => setLinePush(e.target.checked)}
                className="mt-0.5 w-4 h-4 rounded-sm border-2 border-ink-border text-mondrian-blue focus:ring-mondrian-blue shrink-0"
              />
              <div className="flex flex-col gap-0.5">
                <span className="font-label text-label-md text-light-on-surface">
                  開啟 LINE 補助截止提醒推播
                </span>
                <span className="font-body text-body-md text-light-on-surface-variant">
                  於補助截止前 14 天自動發送通知（可隨時關閉）
                </span>
              </div>
            </label>
          </div>

          <button
            type="button"
            onClick={handleAuthorize}
            className="w-full py-3 px-4 rounded bg-mondrian-blue text-on-mondrian-blue border-2 border-ink-border mondrian-shadow flex items-center justify-center gap-2 hover:bg-light-primary transition-colors duration-100 cursor-pointer"
          >
            <span className="font-label text-label-lg">同意授權並登入藍圖賬</span>
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              arrow_forward
            </span>
          </button>

          <button
            type="button"
            onClick={() => navigate('auth-login')}
            className="w-full py-2.5 px-4 rounded bg-light-surface-container-lowest text-light-on-surface border-2 border-ink-border flex items-center justify-center gap-2 hover:bg-light-surface-container-low transition-colors duration-100 cursor-pointer"
          >
            <span className="font-label text-label-lg">改用其他帳號登入</span>
          </button>
        </section>
      </main>
    </AuthShell>
  );
}

export function AuthAppleLoginScreen() {
  const { profile, updateProfile, goBack, navigate, showToast } = useApp();
  const [emailMode, setEmailMode] = useState<'share' | 'hide'>('share');

  const handleFaceId = () => {
    updateProfile({ applePasskeyLinked: true, loggedIn: true });
    showToast(
      emailMode === 'share'
        ? '已透過 Face ID 驗證登入（分享 couple@blueprint.tw）'
        : '已透過 Face ID 驗證登入（啟用 Apple 私密電子郵件轉寄）'
    );
    navigate('home');
  };

  return (
    <AuthShell
      footer={
        <footer className="text-center pb-2">
          <p className="font-label text-label-sm text-light-on-surface-variant">
            使用 Apple 登入即代表同意{' '}
            <button
              type="button"
              onClick={() => navigate('auth-privacy-policy')}
              className="text-mondrian-blue underline cursor-pointer"
            >
              隱私權政策與服務條款
            </button>
          </p>
        </footer>
      }
    >
      <header className="flex flex-col gap-gutter-lg pt-1">
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={goBack}
            aria-label="返回登入頁面"
            className="inline-flex items-center justify-center w-10 h-10 rounded bg-light-surface-container-lowest text-light-on-surface border-2 border-ink-border hover:bg-mondrian-yellow-tint transition-colors duration-100 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              arrow_back
            </span>
          </button>
          <span className="font-label text-label-sm px-2.5 py-1 rounded-sm bg-mondrian-blue-tint text-on-mondrian-blue-tint border border-ink-border">
            Passkey / Face ID 安全驗證
          </span>
        </div>

        <div className="flex flex-col items-center text-center gap-2.5">
          <div
            className="w-14 h-14 rounded-md border-2 border-ink-border bg-light-inverse-surface text-light-inverse-on-surface mondrian-shadow flex items-center justify-center"
            aria-hidden="true"
          >
            <span className="material-symbols-outlined text-[28px]">passkey</span>
          </div>
          <div className="flex flex-col gap-1">
            <h1 className="font-headline text-headline-md text-light-on-surface">使用 Apple ID 登入藍圖賬</h1>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              透過 Face ID 與加密通行密鑰快速登入，無須記住密碼
            </p>
          </div>
        </div>
      </header>

      <main className="my-auto py-gutter-lg flex flex-col gap-gutter-md">
        <section
          aria-label="Apple 帳號驗證設定"
          className="bg-light-surface-container-lowest rounded-md border-2 border-ink-border mondrian-shadow p-4 flex flex-col gap-4"
        >
          <div className="p-3 rounded-sm bg-light-surface-container-low border-2 border-ink-border flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-sm bg-light-surface-container-lowest text-light-on-surface border-2 border-ink-border flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                  verified_user
                </span>
              </div>
              <div className="flex flex-col min-w-0">
                <span className="font-title text-title-md text-light-on-surface">
                  {profile.name}的 Apple ID
                </span>
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  使用「藍圖賬」與個人裝置通行密鑰
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <span className="font-label text-label-md text-light-on-surface">選擇電子郵件分享方式</span>

            <label
              className={`flex items-start gap-2.5 p-3 rounded-sm cursor-pointer ${
                emailMode === 'share'
                  ? 'bg-mondrian-blue-tint text-on-mondrian-blue-tint border-2 border-ink-border'
                  : 'bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container-low'
              }`}
            >
              <input
                type="radio"
                name="apple-email-mode"
                value="share"
                checked={emailMode === 'share'}
                onChange={() => setEmailMode('share')}
                className="mt-0.5 w-4 h-4 border-2 border-ink-border text-mondrian-blue focus:ring-mondrian-blue shrink-0"
              />
              <div className="flex flex-col gap-0.5 min-w-0">
                <span className="font-label text-label-md">分享我的電子郵件</span>
                <span className="font-mono text-mono-md">{profile.email}</span>
              </div>
            </label>

            <label
              className={`flex items-start gap-2.5 p-3 rounded-sm cursor-pointer ${
                emailMode === 'hide'
                  ? 'bg-mondrian-blue-tint text-on-mondrian-blue-tint border-2 border-ink-border'
                  : 'bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container-low'
              }`}
            >
              <input
                type="radio"
                name="apple-email-mode"
                value="hide"
                checked={emailMode === 'hide'}
                onChange={() => setEmailMode('hide')}
                className="mt-0.5 w-4 h-4 border-2 border-ink-border text-mondrian-blue focus:ring-mondrian-blue shrink-0"
              />
              <div className="flex flex-col gap-0.5 min-w-0">
                <span className="font-label text-label-md">隱藏我的電子郵件</span>
                <span className="font-body text-body-md text-light-on-surface-variant">
                  由 Apple 私密轉寄至您的真實信箱
                </span>
              </div>
            </label>
          </div>

          <div className="px-3 py-2.5 rounded-sm bg-mondrian-yellow-tint text-on-mondrian-yellow-tint border border-ink-border flex items-center gap-2.5">
            <span className="material-symbols-outlined text-[20px] shrink-0" aria-hidden="true">
              face
            </span>
            <span className="font-label text-label-md">點擊下方按鈕將立即啟動 Face ID 完成驗證</span>
          </div>

          <button
            type="button"
            onClick={handleFaceId}
            className="w-full py-3 px-4 rounded bg-mondrian-blue text-on-mondrian-blue border-2 border-ink-border mondrian-shadow flex items-center justify-center gap-2 hover:bg-light-primary transition-colors duration-100 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              face
            </span>
            <span className="font-label text-label-lg">使用 Face ID 繼續登入</span>
          </button>

          <button
            type="button"
            onClick={() => navigate('auth-login')}
            className="w-full py-2.5 px-4 rounded bg-light-surface-container-lowest text-light-on-surface border-2 border-ink-border flex items-center justify-center gap-2 hover:bg-light-surface-container-low transition-colors duration-100 cursor-pointer"
          >
            <span className="font-label text-label-lg">返回一般帳號登入</span>
          </button>
        </section>
      </main>
    </AuthShell>
  );
}

export function AuthForgotPasswordScreen() {
  const { profile, navigate } = useApp();
  const [email, setEmail] = useState(profile.email);
  const [sent, setSent] = useState(false);

  return (
    <AuthShell
      footer={
        <footer className="text-center pb-2">
          <p className="font-label text-label-sm text-light-on-surface-variant">藍圖賬 · 青年婚育補助指南</p>
        </footer>
      }
    >
      <header className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => navigate('auth-login')}
          aria-label="返回登入頁"
          className="inline-flex items-center justify-center w-9 h-9 rounded bg-light-surface-container-lowest text-light-on-surface border-2 border-ink-border hover:bg-mondrian-yellow-tint transition-colors duration-100 cursor-pointer"
        >
          <span className="material-symbols-outlined text-[18px]">arrow_back</span>
        </button>
        <h1 className="font-title text-title-lg text-light-on-surface">重設密碼</h1>
      </header>

      <main className="my-auto py-gutter-lg flex flex-col gap-gutter-md">
        {sent && (
          <div
            role="status"
            className="bg-success-tint text-on-success-tint rounded-md border-2 border-ink-border px-3.5 py-2.5 flex items-center gap-2"
          >
            <span className="material-symbols-outlined text-[18px] shrink-0" aria-hidden="true">
              mark_email_read
            </span>
            <span className="font-label text-label-md">
              重設密碼驗證信已寄出，請於 15 分鐘內查看信箱
            </span>
          </div>
        )}

        <section
          aria-label="重設密碼表單"
          className="bg-light-surface-container-lowest rounded-md border-2 border-ink-border mondrian-shadow p-4 flex flex-col gap-4"
        >
          <div className="flex flex-col gap-1">
            <h2 className="font-headline text-headline-md text-light-on-surface">忘記密碼了嗎？</h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              請輸入註冊時的電子郵件或手機號碼，我們將寄送重設連結給您。
            </p>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="reset-email" className="font-label text-label-md text-light-on-surface">
              電子郵件或手機號碼
            </label>
            <input
              id="reset-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="couple@blueprint.tw"
              className="w-full rounded-sm border-2 border-ink-border bg-light-surface-container-low font-body text-body-md text-light-on-surface px-3 py-2 focus:ring-mondrian-blue focus:border-mondrian-blue"
            />
          </div>

          <button
            type="button"
            onClick={() => {
              setSent(true);
              navigate('auth-reset-password');
            }}
            className="w-full py-3 px-4 rounded bg-mondrian-blue text-on-mondrian-blue border-2 border-ink-border mondrian-shadow flex items-center justify-center gap-2 hover:bg-light-primary transition-colors duration-100 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              send
            </span>
            <span className="font-label text-label-lg">寄送重設密碼驗證信</span>
          </button>

          <button
            type="button"
            onClick={() => navigate('auth-login')}
            className="w-full py-2.5 px-4 rounded bg-light-surface-container-lowest text-light-on-surface border-2 border-ink-border text-center hover:bg-light-surface-container-low transition-colors duration-100 cursor-pointer"
          >
            <span className="font-label text-label-lg">返回登入頁面</span>
          </button>
        </section>
      </main>
    </AuthShell>
  );
}

export function AuthResetPasswordScreen() {
  const { profile, navigate, showToast } = useApp();
  const [otp, setOtp] = useState(['8', '3', '9', '2', '1', '5']);
  const [secondsLeft, setSecondsLeft] = useState(54);
  const [resent, setResent] = useState(false);
  const [newPw, setNewPw] = useState('Blueprint2026');
  const [confirmPw, setConfirmPw] = useState('Blueprint2026');
  const [showNewPw, setShowNewPw] = useState(false);
  const [showConfirmPw, setShowConfirmPw] = useState(false);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    if (secondsLeft <= 0) return;
    const timer = setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [secondsLeft]);

  const handleOtpChange = (idx: number, val: string) => {
    const digit = val.replace(/\D/g, '').slice(-1);
    const next = [...otp];
    next[idx] = digit;
    setOtp(next);
    if (digit && idx < 5) {
      inputRefs.current[idx + 1]?.focus();
    }
  };

  const handleResend = () => {
    setResent(true);
    setSecondsLeft(60);
  };

  const handleConfirm = () => {
    if (newPw.length < 8 || newPw !== confirmPw) {
      showToast('請確認兩次輸入的新密碼相同且至少 8 個字元');
      return;
    }
    showToast('密碼已成功重設，請使用新密碼登入');
    navigate('auth-login');
  };

  return (
    <AuthShell
      footer={
        <footer className="text-center pb-2">
          <p className="font-label text-label-sm text-light-on-surface-variant">藍圖賬 · 青年婚育補助指南</p>
        </footer>
      }
    >
      <header className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => navigate('auth-forgot-password')}
          aria-label="返回忘記密碼頁"
          className="inline-flex items-center justify-center w-9 h-9 rounded bg-light-surface-container-lowest text-light-on-surface border-2 border-ink-border hover:bg-mondrian-yellow-tint transition-colors duration-100 cursor-pointer"
        >
          <span className="material-symbols-outlined text-[18px]">arrow_back</span>
        </button>
        <h1 className="font-title text-title-lg text-light-on-surface">輸入驗證碼與重設密碼</h1>
      </header>

      <main className="my-auto py-gutter-lg flex flex-col gap-gutter-md">
        <div
          role="status"
          className="bg-success-tint text-on-success-tint rounded-md border-2 border-ink-border px-3.5 py-2.5 flex items-center gap-2"
        >
          <span className="material-symbols-outlined text-[18px] shrink-0" aria-hidden="true">
            mark_email_read
          </span>
          <span className="font-label text-label-md">
            驗證碼已寄至 {profile.email}（15 分鐘內有效）
          </span>
        </div>

        <section
          aria-label="驗證碼與新密碼設定表單"
          className="bg-light-surface-container-lowest rounded-md border-2 border-ink-border mondrian-shadow p-4 flex flex-col gap-4"
        >
          <div className="flex flex-col gap-1">
            <h2 className="font-headline text-headline-md text-light-on-surface">設定新密碼</h2>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              請輸入信箱收到的 6 位數驗證碼，並設定一組新的帳號密碼。
            </p>
          </div>

          <div className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between">
              <label htmlFor="otp-0" className="font-label text-label-md text-light-on-surface">
                6 位數驗證碼
              </label>
              <button
                type="button"
                onClick={handleResend}
                className="font-label text-label-sm text-mondrian-blue hover:underline cursor-pointer"
              >
                {resent
                  ? '已重新寄出驗證碼'
                  : secondsLeft > 0
                  ? `重新寄送（${secondsLeft} 秒）`
                  : '重新寄送驗證碼'}
              </button>
            </div>
            <div className="grid grid-cols-6 gap-2">
              {otp.map((digit, idx) => (
                <input
                  key={idx}
                  id={`otp-${idx}`}
                  ref={(el) => {
                    inputRefs.current[idx] = el;
                  }}
                  type="text"
                  maxLength={1}
                  inputMode="numeric"
                  value={digit}
                  onChange={(e) => handleOtpChange(idx, e.target.value)}
                  aria-label={`驗證碼第 ${idx + 1} 碼`}
                  className="w-full py-2.5 text-center rounded-sm border-2 border-ink-border bg-light-surface-container-low font-mono text-mono-lg text-light-on-surface tabular-nums focus:ring-mondrian-blue focus:border-mondrian-blue"
                />
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="new-password" className="font-label text-label-md text-light-on-surface">
              新密碼
            </label>
            <div className="relative flex items-center">
              <input
                id="new-password"
                type={showNewPw ? 'text' : 'password'}
                value={newPw}
                onChange={(e) => setNewPw(e.target.value)}
                placeholder="請輸入 8 位以上英數混合密碼"
                className="w-full rounded-sm border-2 border-ink-border bg-light-surface-container-low font-body text-body-md text-light-on-surface pl-3 pr-10 py-2 focus:ring-mondrian-blue focus:border-mondrian-blue"
              />
              <button
                type="button"
                onClick={() => setShowNewPw((p) => !p)}
                aria-label="顯示或隱藏新密碼"
                className="absolute right-2.5 inline-flex items-center justify-center text-light-on-surface-variant hover:text-light-on-surface cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">
                  {showNewPw ? 'visibility_off' : 'visibility'}
                </span>
              </button>
            </div>
            <span className="font-label text-label-sm text-light-on-surface-variant">
              至少 8 個字元，須包含英文字母與數字
            </span>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="confirm-password" className="font-label text-label-md text-light-on-surface">
              確認新密碼
            </label>
            <div className="relative flex items-center">
              <input
                id="confirm-password"
                type={showConfirmPw ? 'text' : 'password'}
                value={confirmPw}
                onChange={(e) => setConfirmPw(e.target.value)}
                placeholder="請再次輸入新密碼"
                className="w-full rounded-sm border-2 border-ink-border bg-light-surface-container-low font-body text-body-md text-light-on-surface pl-3 pr-10 py-2 focus:ring-mondrian-blue focus:border-mondrian-blue"
              />
              <button
                type="button"
                onClick={() => setShowConfirmPw((p) => !p)}
                aria-label="顯示或隱藏確認密碼"
                className="absolute right-2.5 inline-flex items-center justify-center text-light-on-surface-variant hover:text-light-on-surface cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">
                  {showConfirmPw ? 'visibility_off' : 'visibility'}
                </span>
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={handleConfirm}
            className="w-full py-3 px-4 rounded bg-mondrian-blue text-on-mondrian-blue border-2 border-ink-border mondrian-shadow flex items-center justify-center gap-2 hover:bg-light-primary transition-colors duration-100 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              check_circle
            </span>
            <span className="font-label text-label-lg">確認重設密碼並返回登入</span>
          </button>

          <button
            type="button"
            onClick={() => navigate('auth-forgot-password')}
            className="w-full py-2.5 px-4 rounded bg-light-surface-container-lowest text-light-on-surface border-2 border-ink-border text-center hover:bg-light-surface-container-low transition-colors duration-100 cursor-pointer"
          >
            <span className="font-label text-label-lg">更換電子郵件重寄</span>
          </button>
        </section>
      </main>
    </AuthShell>
  );
}

export function AuthPrivacyPolicyScreen() {
  const { goBack, navigate } = useApp();

  return (
    <div className="min-h-screen bg-light-background text-light-on-background">
      <div className="min-h-screen max-w-md mx-auto bg-light-surface flex flex-col border-x border-light-outline-variant">
        <ContextualHeader
          title="隱私權政策與條款"
          subtitle="版本 2026.12 · 帳號登入須知"
          backAriaLabel="返回登入頁面"
          onBack={goBack}
          rightSlot={
            <span className="font-label text-label-sm bg-mondrian-yellow text-on-mondrian-yellow px-2 py-0.5 rounded-sm border border-ink-border shrink-0">
              登入前須知
            </span>
          }
        />

        <main className="flex-1 px-page-margin py-gutter-lg flex flex-col gap-gutter-md">
          <article className="bg-mondrian-blue text-on-mondrian-blue rounded-md border-2 border-ink-border mondrian-shadow p-4 flex flex-col gap-2">
            <div className="flex items-center justify-between gap-2">
              <span className="font-label text-label-md opacity-90">帳號登入與驗證安全</span>
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                shield_lock
              </span>
            </div>
            <p className="font-headline text-headline-md">只蒐集必要驗證資訊，絕不販售個資</p>
            <p className="font-body text-body-md opacity-90 text-pretty">
              在您登入或註冊藍圖賬前，我們僅請求完成身分驗證與補助試算所需的最小資料範圍。
            </p>
          </article>

          <section
            aria-label="帳號註冊與登入資料"
            className="bg-light-surface-container-lowest rounded-md border-2 border-ink-border p-4 flex flex-col gap-2"
          >
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[18px] text-mondrian-blue" aria-hidden="true">
                badge
              </span>
              <h2 className="font-title text-title-md text-light-on-surface">1. 帳號註冊與登入資料</h2>
            </div>
            <ul className="list-disc pl-5 flex flex-col gap-1.5 font-body text-body-md text-light-on-surface-variant">
              <li>電子郵件或手機號碼僅用於帳號登入、密碼重設驗證碼與重要補助到期通知。</li>
              <li>密碼採單向雜湊加密儲存，藍圖賬團隊與第三方皆無法讀取您的明文密碼。</li>
            </ul>
          </section>

          <section
            aria-label="LINE 與 Apple 快速登入授權"
            className="bg-light-surface-container-lowest rounded-md border-2 border-ink-border p-4 flex flex-col gap-2"
          >
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[18px] text-mondrian-blue" aria-hidden="true">
                passkey
              </span>
              <h2 className="font-title text-title-md text-light-on-surface">
                2. LINE 與 Apple 快速登入授權
              </h2>
            </div>
            <ul className="list-disc pl-5 flex flex-col gap-1.5 font-body text-body-md text-light-on-surface-variant">
              <li>使用 LINE 登入時，僅讀取顯示名稱與驗證識別碼，不會存取您的聊天紀錄或好友名單。</li>
              <li>
                使用 Apple ID 登入時，您可選擇「隱藏我的電子郵件」，由系統透過私密轉寄維持聯絡。
              </li>
            </ul>
          </section>

          <section
            aria-label="個人與伴侶資料隔離"
            className="bg-light-surface-container-lowest rounded-md border-2 border-ink-border p-4 flex flex-col gap-2"
          >
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[18px] text-mondrian-blue" aria-hidden="true">
                lock
              </span>
              <h2 className="font-title text-title-md text-light-on-surface">3. 個人與伴侶資料隔離</h2>
            </div>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              登入後未輸入伴侶邀請碼前，系統預設為個人獨立空間；僅在雙方主動綁定後，才會同步共同賬本與試算結果。
            </p>
          </section>

          <section aria-label="返回登入或註冊" className="pt-1 flex flex-col gap-2.5">
            <button
              type="button"
              onClick={() => navigate('auth-login')}
              className="w-full py-3 px-4 rounded bg-mondrian-blue text-on-mondrian-blue border-2 border-ink-border mondrian-shadow flex items-center justify-center gap-2 hover:bg-light-primary transition-colors duration-100 cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                check_circle
              </span>
              <span className="font-label text-label-lg">我已了解，返回登入</span>
            </button>

            <button
              type="button"
              onClick={() => navigate('auth-signup')}
              className="w-full py-2.5 px-4 rounded bg-light-surface-container-lowest text-light-on-surface border-2 border-ink-border text-center hover:bg-light-surface-container-low transition-colors duration-100 cursor-pointer"
            >
              <span className="font-label text-label-lg">前往註冊新帳號</span>
            </button>
          </section>
        </main>

        <footer className="text-center pb-5 px-page-margin">
          <p className="font-label text-label-sm text-light-on-surface-variant">
            藍圖賬 · 青年婚育與個人補助指南
          </p>
        </footer>
      </div>
    </div>
  );
}
