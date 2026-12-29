import Filter from '@theme/filter/Filter';
import CheckboxFilter from '@theme/filter/group/CheckboxFilter.tsx';
import RadioFilter from '@theme/filter/group/RadioFilter.tsx';
import FilterInputSearchOptions from '@theme/filter/input-search/FilterInputSearchOptions';
import type { Meta, StoryObj } from '@storybook/react-vite';
import FilterGroup from '@components/theme/filter/group/FilterGroup';
import FilterInputSearch from '@theme/filter/input-search/FilterInputSearch';
import FilterMenu from '@theme/filter/menu/FilterMenu.tsx';

const meta: Meta<typeof Filter> = {
  title: 'Components/Filter',
  component: Filter,
  subcomponents: {
    FilterGroup,
    FilterMenu,
    FilterInputSearch,
    FilterInputSearchOptions,
    CheckboxFilter,
    RadioFilter,
  },
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<typeof meta>;

export const FilterBasic: Story = {
  render: () => (
    <div style={{ width: '320px' }}>
      <Filter title="Status" info="Filter elements by status">
        <CheckboxFilter
          label="Active"
          value="active"
          selected
          onValueClicked={() => undefined}
        />
        <CheckboxFilter
          label="Archived"
          value="archived"
          selected={false}
          onValueClicked={() => undefined}
        />
      </Filter>
    </div>
  ),
};

export const FilterGroupMultiple: Story = {
  render: () => (
    <div style={{ width: '320px' }}>
      <FilterGroup
        title="Role"
        type="multiple"
        selectedValues={['admin']}
        onChange={() => undefined}
        possibleValues={[
          { label: 'Admin', value: 'admin' },
          { label: 'Manager', value: 'manager' },
          { label: 'User', value: 'user', disabled: true },
        ]}
      />
    </div>
  ),
};

export const FilterGroupSingle: Story = {
  render: () => (
    <div style={{ width: '320px' }}>
      <FilterGroup
        title="Creation date"
        info="Filter elements by creation date"
        type="single"
        selectedValues={['less_than_15_days']}
        onChange={() => undefined}
        possibleValues={[
          { label: 'Less than 15 days', value: 'less_than_15_days' },
          { label: 'Between 15 and 45 days', value: 'between_15_45_days' },
          { label: 'More than 45 days', value: 'more_than_45_days' },
        ]}
      />
    </div>
  ),
};

export const CheckboxAndRadioFilters: Story = {
  render: () => (
    <div style={{ width: '320px' }}>
      <Filter title="Standalone inputs">
        <CheckboxFilter
          label="Checkbox selected"
          value="checkbox-selected"
          selected
          onValueClicked={() => undefined}
        />
        <CheckboxFilter
          label="Checkbox unselected"
          value="checkbox-unselected"
          selected={false}
          onValueClicked={() => undefined}
        />
        <RadioFilter
          label="Radio selected"
          value="radio-selected"
          selected
          onValueClicked={() => undefined}
        />
        <RadioFilter
          label="Radio unselected"
          value="radio-unselected"
          selected={false}
          onValueClicked={() => undefined}
        />
      </Filter>
    </div>
  ),
};

export const FilterMenuWithReset: Story = {
  render: () => (
    <div style={{ width: '320px', height: '420px' }}>
      <FilterMenu
        title="Filters"
        resetLabel="Reset filters"
        onResetFilters={() => undefined}
      >
        <FilterGroup
          title="Creation date"
          type="single"
          selectedValues={['between_15_45_days']}
          onChange={() => undefined}
          possibleValues={[
            { label: 'Less than 15 days', value: 'less_than_15_days' },
            { label: 'Between 15 and 45 days', value: 'between_15_45_days' },
            { label: 'More than 45 days', value: 'more_than_45_days' },
          ]}
        />
        <FilterGroup
          title="Role"
          type="multiple"
          selectedValues={['admin', 'user']}
          onChange={() => undefined}
          possibleValues={[
            { label: 'Admin', value: 'admin' },
            { label: 'Manager', value: 'manager' },
            { label: 'User', value: 'user' },
          ]}
        />
      </FilterMenu>
    </div>
  ),
};

export const FilterInputSearchDefault: Story = {
  render: () => (
    <div style={{ width: '480px' }}>
      <FilterInputSearch
        value=""
        onChange={() => undefined}
        searchPlaceholder="Search"
        moreOptionsLabel="More options"
      />
    </div>
  ),
};

export const FilterInputSearchWithOptions: Story = {
  render: () => (
    <div style={{ width: '480px' }}>
      <FilterInputSearch
        value="john"
        onChange={() => undefined}
        onClear={() => undefined}
        searchPlaceholder="Search"
        moreOptionsLabel="More options"
      >
        <div style={{ padding: '16px' }}>Additional search options</div>
      </FilterInputSearch>
    </div>
  ),
};

export const FilterInputSearchOptionsOnly: Story = {
  render: () => (
    <FilterInputSearchOptions>
      <div style={{ padding: '16px' }}>Additional search options</div>
    </FilterInputSearchOptions>
  ),
};
