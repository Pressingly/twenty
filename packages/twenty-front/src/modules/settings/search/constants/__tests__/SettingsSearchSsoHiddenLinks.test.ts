import { type MessageDescriptor } from '@lingui/core';

import { SETTINGS_PROFILE_PAGE } from '@/settings/profile/constants/SettingsProfilePage';
import { SETTINGS_SEARCH_SSO_HIDDEN_LINKS } from '@/settings/search/constants/SettingsSearchSsoHiddenLinks';
import { buildSettingsSearchEntries } from '@/settings/search/utils/buildSettingsSearchEntries';

const translate = (descriptor: MessageDescriptor) => descriptor.message ?? '';

describe('SETTINGS_SEARCH_SSO_HIDDEN_LINKS', () => {
  it('matches the two-factor and danger-zone profile search entries', () => {
    const profileEntries = buildSettingsSearchEntries({
      pageDefinitions: [SETTINGS_PROFILE_PAGE],
      translate,
    });

    const hiddenLabels = profileEntries
      .filter(({ link }) => SETTINGS_SEARCH_SSO_HIDDEN_LINKS.includes(link))
      .map(({ label }) => label);

    expect(hiddenLabels).toEqual(['Two Factor Authentication', 'Danger zone']);
  });
});
