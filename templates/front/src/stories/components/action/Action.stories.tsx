import Button from '@theme/action/button/Button';
import { ActionsContainer } from '@theme/action/container/ActionContainer';
import Link from '@theme/action/link/Link';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { ComponentPropsWithoutRef } from 'react';

const meta: Meta<typeof Button> = {
  title: 'Components/Action',
  component: Button,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<typeof meta>;

type CustomAnchorProps = {
  to: string,
} & ComponentPropsWithoutRef<'a'>;

function CustomAnchor({ to, children, ...rest }: CustomAnchorProps) {
  return <a {...rest} href={to}>{children}</a>;
}

// Button stories
export const PrimaryButton: Story = {
  args: {
    label: 'Primary Button',
  },
};

export const SecondaryButton: Story = {
  args: {
    color: 'secondary',
    label: 'Secondary Button',
  },
};

export const DangerButton: Story = {
  args: {
    color: 'danger',
    label: 'Danger Button',
  },
};

export const OutlinedButton: Story = {
  args: {
    style: 'outlined',
    label: 'Outlined Button',
  },
};

export const TransparentButton: Story = {
  args: {
    style: 'transparent',
    label: 'Transparent Button',
  },
};

export const NoBorderButton: Story = {
  args: {
    style: 'no-border',
    label: 'No Border Button',
  },
};

export const ButtonShapes: Story = {
  render: () => (
    <ActionsContainer sizing="fit-content">
      <Button shape="roundish" label="Roundish" />
      <Button shape="squarish" label="Squarish" />
      <Button shape="square" icon="star" />
      <Button shape="circle" icon="star" />
    </ActionsContainer>
  ),
};

export const IconButton: Story = {
  args: {
    icon: 'star',
    label: 'Button with Icon',
  },
};

export const IconOnlyButton: Story = {
  args: {
    style: 'no-border',
    icon: 'star',
    tooltip: 'Icon only button',
  },
};

export const DisabledButton: Story = {
  args: {
    disabled: true,
    label: 'Disabled Button',
  },
};

// Link stories
export const SimpleLink: Story = {
  render: () => (
    <ActionsContainer sizing="fit-content">
      <Link href="#" icon="link" label="Simple link" />
    </ActionsContainer>
  ),
};

export const CustomComponentLink: Story = {
  render: () => (
    <ActionsContainer sizing="fit-content">
      <Link component={CustomAnchor} to="/custom" icon="link" label="Custom component link" />
    </ActionsContainer>
  ),
};

// ActionsContainer stories
export const ContainerPositions: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', width: '480px' }}>
      <ActionsContainer position="start" sizing="fit-content">
        <Button label="Start" />
      </ActionsContainer>
      <ActionsContainer position="center" sizing="fit-content">
        <Button label="Center" />
      </ActionsContainer>
      <ActionsContainer position="end" sizing="fit-content">
        <Button label="End" />
      </ActionsContainer>
    </div>
  ),
};

export const ContainerOrientations: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '32px' }}>
      <ActionsContainer orientation="row" sizing="fit-content">
        <Button label="Row 1" />
        <Button color="secondary" label="Row 2" />
      </ActionsContainer>
      <ActionsContainer orientation="column" sizing="fit-content">
        <Button label="Column 1" />
        <Button color="secondary" label="Column 2" />
      </ActionsContainer>
    </div>
  ),
};

export const ContainerSizing: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', width: '480px' }}>
      <ActionsContainer sizing="default">
        <Button label="Cancel" color="secondary" />
        <Button label="Validate" />
      </ActionsContainer>
      <ActionsContainer sizing="fit-content">
        <Button label="Cancel" color="secondary" />
        <Button label="Validate" />
      </ActionsContainer>
    </div>
  ),
};

export const ContainerAlignment: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', width: '480px' }}>
      <ActionsContainer orientation="column" alignment="align-stretch" sizing="fit-content">
        <Button label="Stretch 1" />
        <Button color="secondary" label="Stretch 2" />
      </ActionsContainer>
    </div>
  ),
};
