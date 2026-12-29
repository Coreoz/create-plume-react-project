import { Locale } from '@lib/locale-resolver/LocaleResolver';
import LocaleSelector from '@theme/locale-selector/LocaleSelector';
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
    currentLocale: { control: 'object' },
  },
};

export default meta;

type Story = StoryObj<typeof meta>;

const LOCALE_FR: Locale = { code: 'fr', name: 'Français' };
const LOCALE_EN: Locale = { code: 'en', name: 'English' };

export const Default: Story = {
  args: {
    availableLocales: [LOCALE_FR, LOCALE_EN],
    currentLocale: LOCALE_FR,
    onLocaleSelected: () => undefined,
  },
};

export const EnglishSelected: Story = {
  args: {
    availableLocales: [LOCALE_FR, LOCALE_EN],
    currentLocale: LOCALE_EN,
    onLocaleSelected: () => undefined,
  },
};
