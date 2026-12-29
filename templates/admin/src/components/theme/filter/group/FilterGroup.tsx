import CheckBoxIcon from '@mui/icons-material/CheckBox';
import CheckBoxOutlineBlankIcon from '@mui/icons-material/CheckBoxOutlineBlank';
import RadioButtonCheckedIcon from '@mui/icons-material/RadioButtonChecked';
import RadioButtonUncheckedIcon from '@mui/icons-material/RadioButtonUnchecked';
import RadioFilter, { RadioFilterComponentProps } from '@theme/filter/group/RadioFilter.tsx';
import CheckboxFilter, { CheckboxFilterComponentProps } from './CheckboxFilter';
import Filter from '@theme/filter/Filter';

import scss from './filter-group.module.scss';

export type FilterGroupOption = Omit<
  CheckboxFilterComponentProps | RadioFilterComponentProps,
  'selected' | 'onValueClicked'
>;

export type FilterGroupComponentProps = {
  title: string,
  info?: string,
  onChange: (value: string[]) => void,
  possibleValues: FilterGroupOption[],
  selectedValues: string[] | undefined,
  type: 'multiple' | 'single',
  disabled?: boolean,
};

/**
 * Creates a multi or single select filter group, displaying possible values
 *
 * @param title title of the filter group
 * @param info optional tooltip to display
 * @param onChange callback when selecting a filter value
 * @param disabled disables the filter group
 * @param selectedValues current selected values
 * @param type 'multiple' | 'single' ; displays either a checkbox or a radio button
 * @param possibleValues the possible values for the filter group
 */
function FilterGroup(
  {
    title,
    info,
    onChange,
    disabled,
    selectedValues,
    type,
    possibleValues,
  }: Readonly<FilterGroupComponentProps>,
) {
  const onValueClicked = (
    value: string,
    check: boolean,
  ) => {
    if (!check) {
      // if not checked and values remaining for the column, then we just remove the value
      onChange((selectedValues ?? []).filter((curr: string) => curr !== value));
      return;
    }
    // otherwise, adding value to the current column filter
    onChange((selectedValues ?? []).concat(value));
  };

  const onSingleValueClicked = (
    value: string,
    check: boolean,
  ) => {
    if (!check) {
      onChange([]);
      return;
    }
    onChange([value]);
  };

  return (
    <Filter title={title} info={info}>
      {
        possibleValues
          .map((value: FilterGroupOption) => {
            if (type === 'multiple') {
              const checkboxProps: CheckboxFilterComponentProps['CheckboxProps'] = (
                value as CheckboxFilterComponentProps
              ).CheckboxProps;
              return (
                <CheckboxFilter
                  key={value.value}
                  label={value.label}
                  value={value.value}
                  disabled={(value.disabled ?? false) || disabled}
                  selected={selectedValues?.includes(value.value) ?? false}
                  onValueClicked={(check: boolean) => onValueClicked(value.value, check)}
                  className={scss.filterGroupInput}
                  CheckboxProps={{
                    icon: <CheckBoxOutlineBlankIcon className={scss.filterGroupIcon} />,
                    checkedIcon: <CheckBoxIcon className={scss.filterGroupIcon} />,
                    ...checkboxProps,
                  }}
                />
              );
            }
            const radioProps: RadioFilterComponentProps['RadioProps'] = (
              value as RadioFilterComponentProps
            ).RadioProps;
            return (
              <RadioFilter
                key={value.value}
                label={value.label}
                value={value.value}
                disabled={(value.disabled ?? false) || disabled}
                selected={selectedValues?.includes(value.value) ?? false}
                onValueClicked={(check: boolean) => onSingleValueClicked(value.value, check)}
                className={scss.filterGroupInput}
                RadioProps={{
                  icon: <RadioButtonUncheckedIcon className={scss.filterGroupIcon} />,
                  checkedIcon: <RadioButtonCheckedIcon className={scss.filterGroupIcon} />,
                  ...radioProps,
                }}
              />
            );
          })
      }
    </Filter>
  );
}

export default FilterGroup;
