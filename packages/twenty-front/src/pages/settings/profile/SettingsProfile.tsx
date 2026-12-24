import { useIsSsoEnabled } from '@/auth/hooks/useIsSsoEnabled';
import { currentWorkspaceMemberState } from '@/auth/states/currentWorkspaceMemberState';
import { SettingsPageContainer } from '@/settings/components/SettingsPageContainer';
import { SettingsSectionAnchor } from '@/settings/components/SettingsSectionAnchor';
import { SettingsPageLayout } from '@/settings/components/layout/SettingsPageLayout';
import { DeleteAccount } from '@/settings/profile/components/DeleteAccount';
import { EmailField } from '@/settings/profile/components/EmailField';
import { NameFields } from '@/settings/profile/components/NameFields';
import { ProfileTwoFactorAuthenticationSection } from '@/settings/profile/components/ProfileTwoFactorAuthenticationSection';
import { SetOrChangePassword } from '@/settings/profile/components/SetOrChangePassword';
import { SettingsProfileConnectedAppsSection } from '@/settings/profile/connected-apps/components/SettingsProfileConnectedAppsSection';
import { SETTINGS_PROFILE_PAGE } from '@/settings/profile/constants/SettingsProfilePage';
import { SETTINGS_PROFILE_SECTION_IDS } from '@/settings/profile/constants/SettingsProfileSectionIds';
import { SETTINGS_PROFILE_TAB_ID } from '@/settings/profile/constants/SettingsProfileTabId';
import { SettingsProfileDevicesSection } from '@/settings/profile/devices/components/SettingsProfileDevicesSection';
import { useCanChangePassword } from '@/settings/profile/hooks/useCanChangePassword';
import { WorkspaceMemberPictureUploader } from '@/settings/workspace-member/components/WorkspaceMemberPictureUploader';
import { useAtomStateValue } from '@/ui/utilities/state/jotai/hooks/useAtomStateValue';
import { Trans, useLingui } from '@lingui/react/macro';
import { SettingsPath } from 'twenty-shared/types';
import { getSettingsPath } from 'twenty-shared/utils';
import { Section } from 'twenty-ui/components/layout';

const PROFILE_SECTIONS =
  SETTINGS_PROFILE_PAGE.tabs[SETTINGS_PROFILE_TAB_ID].sections;

export const SettingsProfile = () => {
  const { t } = useLingui();
  const currentWorkspaceMember = useAtomStateValue(currentWorkspaceMemberState);
  const isSsoEnabled = useIsSsoEnabled();

  const { canChangePassword } = useCanChangePassword();

  if (!currentWorkspaceMember?.id) {
    return null;
  }

  const pageLabel = t(SETTINGS_PROFILE_PAGE.label);

  return (
    <SettingsPageLayout
      title={pageLabel}
      links={[
        {
          children: <Trans>User</Trans>,
          href: getSettingsPath(SettingsPath.ProfilePage),
        },
        { children: pageLabel },
      ]}
    >
      <SettingsPageContainer>
        <SettingsSectionAnchor sectionId={SETTINGS_PROFILE_SECTION_IDS.PICTURE}>
          <Section.Root>
            <Section.Header
              title={t(
                PROFILE_SECTIONS[SETTINGS_PROFILE_SECTION_IDS.PICTURE].label,
              )}
            />
            <WorkspaceMemberPictureUploader
              workspaceMemberId={currentWorkspaceMember.id}
            />
          </Section.Root>
        </SettingsSectionAnchor>
        <SettingsSectionAnchor sectionId={SETTINGS_PROFILE_SECTION_IDS.NAME}>
          <Section.Root>
            <Section.Header
              title={t(
                PROFILE_SECTIONS[SETTINGS_PROFILE_SECTION_IDS.NAME].label,
              )}
              description={t`Your name as it will be displayed`}
            />
            <NameFields key={currentWorkspaceMember.id} />
          </Section.Root>
        </SettingsSectionAnchor>
        <SettingsSectionAnchor sectionId={SETTINGS_PROFILE_SECTION_IDS.EMAIL}>
          <Section.Root>
            <Section.Header
              title={t(
                PROFILE_SECTIONS[SETTINGS_PROFILE_SECTION_IDS.EMAIL].label,
              )}
              description={t`The email associated to your account`}
            />
            <EmailField />
          </Section.Root>
        </SettingsSectionAnchor>
        <ProfileTwoFactorAuthenticationSection />
        {canChangePassword && (
          <Section.Root>
            <SetOrChangePassword />
          </Section.Root>
        )}
        <SettingsProfileDevicesSection />
        <SettingsProfileConnectedAppsSection />
        {!isSsoEnabled && (
          <SettingsSectionAnchor
            sectionId={SETTINGS_PROFILE_SECTION_IDS.DANGER_ZONE}
          >
            <Section.Root>
              <DeleteAccount />
            </Section.Root>
          </SettingsSectionAnchor>
        )}
      </SettingsPageContainer>
    </SettingsPageLayout>
  );
};
