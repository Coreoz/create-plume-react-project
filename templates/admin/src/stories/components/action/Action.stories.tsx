import Button from '@theme/action/button/Button';
import { ActionsContainer } from '@theme/action/container/ActionContainer';
import Link from '@theme/action/link/Link';
import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  ComponentPropsWithoutRef,
  ForwardedRef,
  forwardRef,
  ForwardRefExoticComponent,
  ReactNode,
  RefAttributes,
} from 'react';

type CustomLinkProps = ComponentPropsWithoutRef<'a'> & {
  children?: ReactNode,
};

const CustomLink: ForwardRefExoticComponent<CustomLinkProps & RefAttributes<HTMLAnchorElement>> = forwardRef<
  HTMLAnchorElement,
  CustomLinkProps
>(
  function CustomLink(
    { children, ...props }: CustomLinkProps,
    ref: ForwardedRef<HTMLAnchorElement>,
  ) {
    return (
      <a {...props} ref={ref} data-custom-link="true">
        {children}
      </a>
    );
  },
);

const meta: Meta<typeof Button> = {
  title: 'Components/Action',
  component: Button,
  subcomponents: { Link, ActionsContainer },
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    color: {
      control: 'select',
      options: ['primary', 'secondary', 'tertiary', 'danger', 'success', 'muted', 'dark', 'white'],
    },
    style: {
      control: 'select',
      options: ['filled', 'outlined', 'outlined-transparent', 'no-border', 'transparent'],
    },
    shape: {
      control: 'select',
      options: ['roundish', 'squarish', 'square', 'circle'],
    },
    font: {
      control: 'select',
      options: ['main-font', 'secondary-font'],
    },
    order: {
      control: 'select',
      options: ['normal', 'inverted'],
    },
  },
};

export default meta;

type Story = StoryObj<typeof meta>;

export const PrimaryButton: Story = {
  render: () => (
    <ActionsContainer>
      <Button label="Primary Button" />
    </ActionsContainer>
  ),
};

export const SecondaryButton: Story = {
  render: () => (
    <ActionsContainer>
      <Button color="secondary" label="Secondary Button" />
    </ActionsContainer>
  ),
};

export const TertiaryButton: Story = {
  render: () => (
    <ActionsContainer>
      <Button color="tertiary" label="Tertiary Button" />
    </ActionsContainer>
  ),
};

export const DangerButton: Story = {
  render: () => (
    <ActionsContainer>
      <Button color="danger" label="Danger Button" />
    </ActionsContainer>
  ),
};

export const SuccessButton: Story = {
  render: () => (
    <ActionsContainer>
      <Button color="success" label="Success Button" />
    </ActionsContainer>
  ),
};

export const MutedButton: Story = {
  render: () => (
    <ActionsContainer>
      <Button color="muted" label="Muted Button" />
    </ActionsContainer>
  ),
};

export const DarkButton: Story = {
  render: () => (
    <ActionsContainer>
      <Button color="dark" label="Dark Button" />
    </ActionsContainer>
  ),
};

export const WhiteButton: Story = {
  render: () => (
    <div style={{ backgroundColor: '#444444', padding: '16px' }}>
      <ActionsContainer>
        <Button color="white" label="White Button" />
      </ActionsContainer>
    </div>
  ),
};

export const AllColors: Story = {
  render: () => (
    <ActionsContainer orientation="column" alignment="align-stretch">
      <Button color="primary" label="Primary" />
      <Button color="secondary" label="Secondary" />
      <Button color="tertiary" label="Tertiary" />
      <Button color="danger" label="Danger" />
      <Button color="success" label="Success" />
      <Button color="muted" label="Muted" />
      <Button color="dark" label="Dark" />
      <Button color="white" label="White" />
    </ActionsContainer>
  ),
};

export const FilledButton: Story = {
  render: () => (
    <ActionsContainer>
      <Button style="filled" label="Filled Button" />
    </ActionsContainer>
  ),
};

export const OutlinedButton: Story = {
  render: () => (
    <ActionsContainer>
      <Button style="outlined" label="Outlined Button" />
    </ActionsContainer>
  ),
};

export const OutlinedTransparentButton: Story = {
  render: () => (
    <ActionsContainer>
      <Button style="outlined-transparent" label="Outlined Transparent Button" />
    </ActionsContainer>
  ),
};

export const NoBorderButton: Story = {
  render: () => (
    <ActionsContainer>
      <Button style="no-border" label="No Border Button" />
    </ActionsContainer>
  ),
};

export const TransparentButton: Story = {
  render: () => (
    <ActionsContainer>
      <Button style="transparent" label="Transparent Button" />
    </ActionsContainer>
  ),
};

export const AllStyles: Story = {
  render: () => (
    <ActionsContainer orientation="column" alignment="align-stretch">
      <Button style="filled" label="Filled" />
      <Button style="outlined" label="Outlined" />
      <Button style="outlined-transparent" label="Outlined transparent" />
      <Button style="no-border" label="No border" />
      <Button style="transparent" label="Transparent" />
    </ActionsContainer>
  ),
};

export const RoundishButton: Story = {
  render: () => (
    <ActionsContainer>
      <Button shape="roundish" label="Roundish Button" />
    </ActionsContainer>
  ),
};

export const SquarishButton: Story = {
  render: () => (
    <ActionsContainer>
      <Button shape="squarish" label="Squarish Button" />
    </ActionsContainer>
  ),
};

export const SquareButton: Story = {
  render: () => (
    <ActionsContainer>
      <Button shape="square" icon="star" label="S" />
    </ActionsContainer>
  ),
};

export const CircleButton: Story = {
  render: () => (
    <ActionsContainer>
      <Button shape="circle" icon="star" label="C" />
    </ActionsContainer>
  ),
};

export const AllShapes: Story = {
  render: () => (
    <ActionsContainer>
      <Button shape="roundish" label="Roundish" />
      <Button shape="squarish" label="Squarish" />
      <Button shape="square" icon="star" label="S" />
      <Button shape="circle" icon="star" label="C" />
    </ActionsContainer>
  ),
};

export const IconButton: Story = {
  render: () => (
    <ActionsContainer>
      <Button icon="star" label="Button with Icon" />
    </ActionsContainer>
  ),
};

export const IconOnlyButton: Story = {
  render: () => (
    <ActionsContainer>
      <Button style="no-border" icon="star" tooltip="Add" />
    </ActionsContainer>
  ),
};

export const LoadingButton: Story = {
  render: () => (
    <ActionsContainer>
      <Button isLoading label="Loading Button" />
    </ActionsContainer>
  ),
};

export const DisabledButton: Story = {
  render: () => (
    <ActionsContainer>
      <Button disabled label="Disabled Button" />
    </ActionsContainer>
  ),
};

export const TooltipButton: Story = {
  render: () => (
    <ActionsContainer>
      <Button tooltip="Tooltip content" label="Button with Tooltip" />
    </ActionsContainer>
  ),
};

export const DecorationsButton: Story = {
  render: () => (
    <ActionsContainer>
      <Button style="no-border" decorations={['underlined']} label="Underlined" />
      <Button style="no-border" decorations={['italic']} label="Italic" />
    </ActionsContainer>
  ),
};

export const InvertedOrderButton: Story = {
  render: () => (
    <ActionsContainer>
      <Button icon="star" order="inverted" label="Inverted Order" />
    </ActionsContainer>
  ),
};

export const LinkSimple: Story = {
  render: () => (
    <ActionsContainer>
      <Link href="#" icon="add" label="Simple Link" />
    </ActionsContainer>
  ),
};

export const LinkCustomComponent: Story = {
  render: () => (
    <ActionsContainer>
      <Link component={CustomLink} href="#" color="secondary" style="outlined" label="Custom Link" />
    </ActionsContainer>
  ),
};

export const ActionsContainerPositions: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', width: '480px' }}>
      <ActionsContainer position="start">
        <Button label="Start" />
      </ActionsContainer>
      <ActionsContainer position="center">
        <Button label="Center" />
      </ActionsContainer>
      <ActionsContainer position="end">
        <Button label="End" />
      </ActionsContainer>
    </div>
  ),
};

export const ActionsContainerOrientations: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '32px' }}>
      <ActionsContainer orientation="row">
        <Button label="Row 1" />
        <Button label="Row 2" />
      </ActionsContainer>
      <ActionsContainer orientation="column">
        <Button label="Column 1" />
        <Button label="Column 2" />
      </ActionsContainer>
    </div>
  ),
};

export const ActionsContainerSizing: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', width: '480px' }}>
      <div style={{ border: '1px dashed #cdcdcd' }}>
        <ActionsContainer sizing="default">
          <Button label="Default sizing" />
        </ActionsContainer>
      </div>
      <div style={{ border: '1px dashed #cdcdcd' }}>
        <ActionsContainer sizing="fit-content">
          <Button label="Fit content sizing" />
        </ActionsContainer>
      </div>
    </div>
  ),
};
