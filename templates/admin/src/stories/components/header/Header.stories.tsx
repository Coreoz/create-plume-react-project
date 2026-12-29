import { Locale } from '@lib/locale-resolver/LocaleResolver';
import DropdownMenu from '@theme/dropdown-menu/DropdownMenu';
import Header from '@theme/header/Header';
import HeaderAction from '@theme/header/HeaderAction';
import LocaleSelector from '@theme/locale-selector/LocaleSelector';
import { Divider, MenuItem } from '@mui/material';
import type { Meta, StoryObj } from '@storybook/react-vite';

const meta: Meta<typeof Header> = {
  title: 'Components/Header',
  component: Header,
  subcomponents: { HeaderAction },
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<typeof meta>;

const LOCALE_FR: Locale = { code: 'fr', name: 'Français' };
const LOCALE_EN: Locale = { code: 'en', name: 'English' };

export const Default: Story = {
  args: {
    title: 'Plume Admin',
  },
};

export const WithActions: Story = {
  render: () => (
    <Header title="Plume Admin">
      <HeaderAction>
        <LocaleSelector
          currentLocale={LOCALE_FR}
          availableLocales={[LOCALE_FR, LOCALE_EN]}
          onLocaleSelected={() => undefined}
        />
      </HeaderAction>
      <HeaderAction circle>
        <DropdownMenu label="JD" id="user-menu" hideEndIcon>
          <MenuItem disabled>John Doe</MenuItem>
          <Divider />
          <MenuItem>Disconnect</MenuItem>
        </DropdownMenu>
      </HeaderAction>
    </Header>
  ),
};
