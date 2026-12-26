import { AppProvider, useApp } from './context/AppContext';
import {
  AuthAppleLoginScreen,
  AuthForgotPasswordScreen,
  AuthLineLoginScreen,
  AuthLoginScreen,
  AuthPrivacyPolicyScreen,
  AuthResetPasswordScreen,
  AuthSignupScreen,
} from './screens/AuthScreens';
import { BlueprintLedgerScreen } from './screens/BlueprintLedgerScreen';
import { CityComparisonScreen } from './screens/CityComparisonScreen';
import { CustomerSupportScreen } from './screens/CustomerSupportScreen';
import { DocumentUploadScreen } from './screens/DocumentUploadScreen';
import { DocumentVaultScreen } from './screens/DocumentVaultScreen';
import { HomeOverviewScreen } from './screens/HomeOverviewScreen';
import { LedgerBookScreen } from './screens/LedgerBookScreen';
import { LedgerEntryScreen } from './screens/LedgerEntryScreen';
import { MyProfileScreen } from './screens/MyProfileScreen';
import { NotificationsScreen } from './screens/NotificationsScreen';
import { PartnerHospitalsScreen } from './screens/PartnerHospitalsScreen';
import {
  PartnerBindScreen,
  PartnerUnbindCompleteScreen,
  PartnerUnbindScreen,
} from './screens/PartnerScreens';
import { RegionCompareScreen } from './screens/RegionCompareScreen';
import { RegionDetailScreen } from './screens/RegionDetailScreen';
import { RelocationCalcScreen } from './screens/RelocationCalcScreen';
import { InAppPrivacyPolicyScreen, SettingsScreen } from './screens/SettingsScreen';
import { SubsidyApplyScreen } from './screens/SubsidyApplyScreen';
import { SubsidySummaryScreen } from './screens/SubsidySummaryScreen';
import { SubsidyTrackerScreen } from './screens/SubsidyTrackerScreen';

function ScreenRouter() {
  const { route } = useApp();

  switch (route) {
    case 'home':
      return <HomeOverviewScreen />;
    case 'ledger':
      return <BlueprintLedgerScreen />;
    case 'ledger-book':
      return <LedgerBookScreen />;
    case 'ledger-entry':
      return <LedgerEntryScreen />;
    case 'subsidies':
      return <SubsidyTrackerScreen key="subsidies" initialMode="my" />;
    case 'subsidy-overview':
      return <SubsidyTrackerScreen key="subsidy-overview" initialMode="overview" />;
    case 'subsidy-apply':
      return <SubsidyApplyScreen />;
    case 'partner-hospitals':
      return <PartnerHospitalsScreen />;
    case 'notifications':
      return <NotificationsScreen />;
    case 'region-compare':
      return <RegionCompareScreen />;
    case 'region-detail':
      return <RegionDetailScreen />;
    case 'city-comparison':
      return <CityComparisonScreen />;
    case 'relocation-calc':
      return <RelocationCalcScreen />;
    case 'document-vault':
      return <DocumentVaultScreen />;
    case 'document-upload':
      return <DocumentUploadScreen />;
    case 'my-profile':
      return <MyProfileScreen />;
    case 'partner-bind':
      return <PartnerBindScreen />;
    case 'partner-unbind':
      return <PartnerUnbindScreen />;
    case 'partner-unbind-complete':
      return <PartnerUnbindCompleteScreen />;
    case 'customer-support':
      return <CustomerSupportScreen />;
    case 'subsidy-summary':
      return <SubsidySummaryScreen />;
    case 'settings':
      return <SettingsScreen />;
    case 'privacy-policy':
      return <InAppPrivacyPolicyScreen />;
    case 'auth-login':
      return <AuthLoginScreen />;
    case 'auth-signup':
      return <AuthSignupScreen />;
    case 'auth-line-login':
      return <AuthLineLoginScreen />;
    case 'auth-apple-login':
      return <AuthAppleLoginScreen />;
    case 'auth-forgot-password':
      return <AuthForgotPasswordScreen />;
    case 'auth-reset-password':
      return <AuthResetPasswordScreen />;
    case 'auth-privacy-policy':
      return <AuthPrivacyPolicyScreen />;
    default:
      return <HomeOverviewScreen />;
  }
}

export default function App() {
  return (
    <AppProvider>
      <ScreenRouter />
    </AppProvider>
  );
}
