import { SortOption } from '@lib/plume-search/sorts/SortTypes';
import SortSelect from '@theme/sort/SortSelect';
import type { Meta, StoryObj } from '@storybook/react-vite';

type UserSort = 'USER_NAME' | 'CREATION_DATE';

const sortOptions: SortOption<UserSort>[] = [
  { id: 'USER_NAME', desc: false },
  { id: 'USER_NAME', desc: true },
  { id: 'CREATION_DATE', desc: false },
  { id: 'CREATION_DATE', desc: true },
];

const getSortLabel = (sortOption: SortOption<UserSort>): string => {
  if (sortOption.id === 'USER_NAME') {
    return sortOption.desc ? 'Sort username (Z to A)' : 'Sort username (A to Z)';
  }
  return sortOption.desc ? 'Sort creation date (most recent first)' : 'Sort creation date (oldest first)';
};

const meta: Meta<typeof SortSelect> = {
  title: 'Components/Sort/SortSelect',
  component: SortSelect,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <div style={{ width: '400px' }}>
      <SortSelect<UserSort>
        sortOptions={sortOptions}
        sort={{ id: 'CREATION_DATE', desc: true }}
        onSort={() => undefined}
        getSortLabel={getSortLabel}
      />
    </div>
  ),
};

export const AscendingSort: Story = {
  render: () => (
    <div style={{ width: '400px' }}>
      <SortSelect<UserSort>
        sortOptions={sortOptions}
        sort={{ id: 'USER_NAME', desc: false }}
        onSort={() => undefined}
        getSortLabel={getSortLabel}
      />
    </div>
  ),
};
