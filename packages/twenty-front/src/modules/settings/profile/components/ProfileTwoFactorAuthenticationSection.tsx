import { useIsSsoEnabled } from '@/auth/hooks/useIsSsoEnabled';
import { SettingsCard } from '@/settings/components/SettingsCard';
import { SettingsSectionAnchor } from '@/settings/components/SettingsSectionAnchor';
import { SETTINGS_PROFILE_PAGE } from '@/settings/profile/constants/SettingsProfilePage';
import { SETTINGS_PROFILE_SECTION_IDS } from '@/settings/profile/constants/SettingsProfileSectionIds';
import { SETTINGS_PROFILE_TAB_ID } from '@/settings/profile/constants/SettingsProfileTabId';
import { useCurrentUserWorkspaceTwoFactorAuthentication } from '@/settings/two-factor-authentication/hooks/useCurrentUserWorkspaceTwoFactorAuthentication';
import { useLingui } from '@lingui/react/macro';
import { SettingsPath } from 'twenty-shared/types';
import { getSettingsPath } from 'twenty-shared/utils';
import { Section } from 'twenty-ui/components/layout';
import { IconShield } from 'twenty-ui/icon';
import { Status } from 'twenty-ui/primitives/data-display';

const TWO_FACTOR_AUTHENTICATION_SECTION =
  SETTINGS_PROFILE_PAGE.tabs[SETTINGS_PROFILE_TAB_ID].sections[
    SETTINGS_PROFILE_SECTION_IDS.TWO_FACTOR_AUTHENTICATION
  ];

// Under SSO the IdP owns MFA — Twenty's local TOTP setup is a dead control.
// Outer component bails out before inner hooks run.
export const ProfileTwoFactorAuthenticationSection = () => {
  const isSsoEnabled = useIsSsoEnabled();

  if (isSsoEnabled) {
    return null;
  }

  return <ProfileTwoFactorAuthenticationSectionInner />;
};

const ProfileTwoFactorAuthenticationSectionInner = () => {
  const { t } = useLingui();

  const { currentUserWorkspaceTwoFactorAuthenticationMethods } =
    useCurrentUserWorkspaceTwoFactorAuthentication();

  const has2FAMethod =
    currentUserWorkspaceTwoFactorAuthenticationMethods['TOTP']?.status ===
    'VERIFIED';

  return (
    <SettingsSectionAnchor
      sectionId={SETTINGS_PROFILE_SECTION_IDS.TWO_FACTOR_AUTHENTICATION}
    >
      <Section.Root>
        <Section.Header
          title={t(TWO_FACTOR_AUTHENTICATION_SECTION.label)}
          description={t`Enhances security by requiring a code along with your password`}
        />
        <SettingsCard
          to={getSettingsPath(
            SettingsPath.TwoFactorAuthenticationStrategyConfig,
            { twoFactorAuthenticationStrategy: 'TOTP' },
          )}
          title={t`Authenticator App`}
          Icon={<IconShield />}
          Status={
            has2FAMethod ? (
              <Status color="turquoise">{t`Active`}</Status>
            ) : (
              <Status color="gray">{t`Deactivated`}</Status>
            )
          }
        />
      </Section.Root>
    </SettingsSectionAnchor>
  );
};
