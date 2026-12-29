import { SortOption } from '@lib/plume-search/sorts/SortTypes';
import {
  Icon,
  ListItemText,
  MenuItem,
  Select,
  SelectChangeEvent,
} from '@mui/material';
import { useMemo } from 'react';

import scss from './sort-select.module.scss';

export type SortSelectComponentProps<S extends string> = {
  sortOptions: SortOption<S>[],
  sort: SortOption<S>,
  onSort: (sortElement: SortOption<S>) => void,
  getSortLabel: (sortOption: SortOption<S>) => string,
};

export const makeKey = <S extends string>(sortOption: SortOption<S>): string => (
  `${sortOption.id.toLowerCase()}_${sortOption.desc ? 'desc' : 'asc'}`
);

const unmakeKey = <S extends string>(sort: string): SortOption<S> => {
  const valueSplit: string[] = sort.split('_');
  const label: string = valueSplit.slice(0, valueSplit.length - 1)
    .join('_')
    .toUpperCase();
  const isDesc: boolean = valueSplit[valueSplit.length - 1] === 'desc';
  return {
    id: label as S,
    desc: isDesc,
  };
};

const IconComponent = ({ className }: { className: string }) => <Icon className={className}>expand_more</Icon>;

/**
 * Creates a Select input that displays all the sort possibilities available :
 * It creates a single key by sort possibility, combining the key and if it is desc or not with {@link makeKey} function
 *
 * @param sortOptions the sort possibilities {@link SortOption}
 * @param onSort callback when selecting a sort
 * @param sort the current sort selected
 * @param getSortLabel function returning the label of a sort option
 */
function SortSelect<S extends string>(
  {
    sortOptions,
    onSort,
    sort,
    getSortLabel,
  }: Readonly<SortSelectComponentProps<S>>,
) {
  const handleSortingBar = (event: SelectChangeEvent<string>) => {
    const sortOption: SortOption<S> = unmakeKey(event.target.value.toString());
    const sortChoice: SortOption<S> | undefined = sortOptions.find((element: SortOption<S>) => (
      element.id.localeCompare(sortOption.id) === 0
      && element.desc === sortOption.desc
    ));
    if (!sortChoice) {
      return;
    }
    onSort(sortChoice);
  };

  const sortedList: SortOption<S>[] = useMemo(
    () => [...sortOptions].sort((sortElement: SortOption<S>) => (
      sort.id === sortElement.id && sort.desc === sortElement.desc ? -1 : 0
    )),
    [sortOptions, sort],
  );

  return (
    <div className={scss.sortSelect}>
      <Icon>sort</Icon>
      <Select
        className={scss.sortSelectSelect}
        value={makeKey(sort)}
        variant="outlined"
        onChange={(event: SelectChangeEvent<string>) => handleSortingBar(event)}
        IconComponent={IconComponent}
        SelectDisplayProps={{
          className: scss.sortSelectDisplay,
        }}
        slotProps={{
          notchedOutline: {
            className: scss.sortSelectOutline,
          },
        }}
      >
        {
          sortedList
            .map((sortElement: SortOption<S>) => (
              <MenuItem
                key={makeKey(sortElement)}
                value={makeKey(sortElement)}
                className={scss.sortSelectItem}
              >
                <ListItemText
                  className={scss.sortSelectItemValue}
                  slotProps={{
                    primary: {
                      className: scss.sortSelectItemValueText,
                    },
                  }}
                >
                  {getSortLabel(sortElement)}
                </ListItemText>
              </MenuItem>
            ))
        }
      </Select>
    </div>
  );
}

export default SortSelect;
