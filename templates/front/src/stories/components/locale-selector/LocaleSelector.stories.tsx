import LocaleSelector from '@theme/locale-selector/LocaleSelector';
import { Locale } from '@lib/locale-resolver/LocaleResolver';
import type { Meta, StoryObj } from '@storybook/react-vite';

const meta: Meta<typeof LocaleSelector> = {
  title: 'Components/LocaleSelector',
  component: LocaleSelector,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    availableLocales: { control: 'object' },
    onLocaleSelected: { action: 'onLocaleSelected' },
    currentLocale: { control: 'object' },
  },
} satisfies Meta<typeof LocaleSelector>;

type Story = StoryObj<typeof meta>;

const LOCAL_FR: Locale = { code: 'fr', name: 'Français' };
const LOCAL_EN: Locale = { code: 'en', name: 'English' };

export const Default: Story = {
  args: {
    availableLocales: [LOCAL_FR, LOCAL_EN],
    currentLocale: LOCAL_FR,
  },
};

export default meta;
