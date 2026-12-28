import Icon, { IconColor, IconSize, IconStyle, IconWeight } from '@theme/icons/Icon';
import type { Meta, StoryObj } from '@storybook/react-vite';

const meta: Meta<typeof Icon> = {
  title: 'Components/Icon',
  component: Icon,
  args: {
    icon: 'notification_add',
    size: 'medium',
    color: 'primary',
    style: 'outlined',
    weight: 'normal',
  },
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    icon: {
      control: 'text',
      description: 'Material icon name (string)',
    },
    size: {
      control: 'select',
      options: [
        'xxsmall',
        'xsmall',
        'small',
        'medium',
        'large',
        'xlarge',
        'xxlarge',
        'huge',
      ] satisfies Readonly<IconSize[]>,
      description: 'The visual size of the icon',
    },
    color: {
      control: 'select',
      options: [
        'primary',
        'secondary',
        'tertiary',
        'danger',
        'success',
        'muted',
        'dark',
        'white',
        'inherit',
      ] satisfies Readonly<IconColor[]>,
      description: 'The theme color of the icon',
    },
    style: {
      control: 'select',
      options: ['outlined', 'filled'] satisfies Readonly<IconStyle[]>,
      description: 'The visual style of the icon',
    },
    weight: {
      control: 'select',
      options: ['normal', 'semi-bold', 'bold'] satisfies Readonly<IconWeight[]>,
      description: 'The visual weight of the icon',
    },
  },
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Sizes: Story = {
  render: () => (
    <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
      <Icon icon="star" size="xxsmall" />
      <Icon icon="star" size="xsmall" />
      <Icon icon="star" size="small" />
      <Icon icon="star" size="medium" />
      <Icon icon="star" size="large" />
      <Icon icon="star" size="xlarge" />
      <Icon icon="star" size="xxlarge" />
      <Icon icon="star" size="huge" />
    </div>
  ),
};

export const Colors: Story = {
  render: () => (
    <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
      <Icon icon="star" color="primary" />
      <Icon icon="star" color="secondary" />
      <Icon icon="star" color="tertiary" />
      <Icon icon="star" color="danger" />
      <Icon icon="star" color="success" />
      <Icon icon="star" color="muted" />
      <Icon icon="star" color="dark" />
      <Icon icon="star" color="white" />
    </div>
  ),
};

export const StylesAndWeights: Story = {
  render: () => (
    <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
      <Icon icon="star" style="outlined" weight="normal" />
      <Icon icon="star" style="outlined" weight="semi-bold" />
      <Icon icon="star" style="outlined" weight="bold" />
      <Icon icon="star" style="filled" weight="normal" />
      <Icon icon="star" style="filled" weight="semi-bold" />
      <Icon icon="star" style="filled" weight="bold" />
    </div>
  ),
};
