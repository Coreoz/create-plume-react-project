import Panel from '@theme/panel/Panel';
import PanelContent from '@theme/panel/PanelContent';
import PanelContentElement from '@theme/panel/PanelContentElement';
import PanelContentElementColumn from '@theme/panel/PanelContentElementColumn';
import PanelSeparator from '@theme/panel/PanelSeparator';
import PanelTitle from '@theme/panel/title/PanelTitle';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Link } from 'type-route';

const meta: Meta<typeof Panel> = {
  title: 'Components/Panel',
  component: Panel,
  subcomponents: {
    PanelTitle,
    PanelContent,
    PanelContentElement,
    PanelContentElementColumn,
    PanelSeparator,
  },
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<typeof meta>;

const backRoute: Link = {
  href: '#',
  onClick: () => undefined,
};

export const Default: Story = {
  render: () => (
    <div style={{ height: '400px' }}>
      <Panel>
        <PanelTitle>Panel title</PanelTitle>
        <PanelContent>Panel content</PanelContent>
      </Panel>
    </div>
  ),
};

export const WithBackButton: Story = {
  render: () => (
    <div style={{ height: '400px' }}>
      <Panel>
        <PanelTitle backRoute={backRoute}>Panel title with back button</PanelTitle>
        <PanelContent>Panel content</PanelContent>
      </Panel>
    </div>
  ),
};

export const WithColumns: Story = {
  render: () => (
    <div style={{ height: '400px' }}>
      <Panel>
        <PanelTitle>Panel with columns</PanelTitle>
        <PanelContent>
          <PanelContentElement columns={12}>
            <PanelContentElementColumn width={4}>Column 1 (4/12)</PanelContentElementColumn>
            <PanelContentElementColumn width={8}>Column 2 (8/12)</PanelContentElementColumn>
          </PanelContentElement>
        </PanelContent>
      </Panel>
    </div>
  ),
};

export const WithSeparators: Story = {
  render: () => (
    <div style={{ height: '400px' }}>
      <Panel>
        <PanelTitle>Panel with separators</PanelTitle>
        <PanelContent>
          <PanelContentElement columns={12}>
            <PanelContentElementColumn width={12}>Section 1</PanelContentElementColumn>
          </PanelContentElement>
          <PanelSeparator />
          <PanelContentElement columns={12}>
            <PanelContentElementColumn width={6}>Section 2 - left</PanelContentElementColumn>
            <PanelContentElementColumn width={6}>Section 2 - right</PanelContentElementColumn>
          </PanelContentElement>
          <PanelSeparator />
          <PanelContentElement columns={12}>
            <PanelContentElementColumn width={12}>Section 3</PanelContentElementColumn>
          </PanelContentElement>
        </PanelContent>
      </Panel>
    </div>
  ),
};

export const CompleteComposition: Story = {
  render: () => (
    <div style={{ height: '480px' }}>
      <Panel>
        <PanelTitle backRoute={backRoute}>Complete panel</PanelTitle>
        <PanelContent>
          <PanelContentElement columns={12}>
            <PanelContentElementColumn width={6}>Left column</PanelContentElementColumn>
            <PanelContentElementColumn width={6}>Right column</PanelContentElementColumn>
          </PanelContentElement>
          <PanelSeparator />
          <PanelContentElement columns={12}>
            <PanelContentElementColumn width={12}>Full width section</PanelContentElementColumn>
          </PanelContentElement>
        </PanelContent>
      </Panel>
    </div>
  ),
};
