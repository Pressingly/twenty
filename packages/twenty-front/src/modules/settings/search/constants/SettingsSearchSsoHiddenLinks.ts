import { getSettingsPath } from 'twenty-shared/utils';

import { SETTINGS_PROFILE_PAGE } from '@/settings/profile/constants/SettingsProfilePage';
import { SETTINGS_PROFILE_SECTION_IDS } from '@/settings/profile/constants/SettingsProfileSectionIds';
import { SETTINGS_PROFILE_TAB_ID } from '@/settings/profile/constants/SettingsProfileTabId';

export const SETTINGS_SEARCH_SSO_HIDDEN_LINKS = [
  SETTINGS_PROFILE_SECTION_IDS.TWO_FACTOR_AUTHENTICATION,
  SETTINGS_PROFILE_SECTION_IDS.DANGER_ZONE,
].map((sectionId) =>
  getSettingsPath(
    SETTINGS_PROFILE_PAGE.path,
    undefined,
    undefined,
    `${SETTINGS_PROFILE_TAB_ID}/${sectionId}`,
  ),
);
