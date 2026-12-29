import classNames from '@lib/class-names/ClassNames';
import {
  Button,
  Icon,
  IconButton,
  InputAdornment,
  InputProps,
  Popover,
  TextField,
} from '@mui/material';
import { PropsWithChildren, RefObject, useRef, useState } from 'react';

import scss from './filter-input-search.module.scss';
import FilterInputSearchOptions from './FilterInputSearchOptions';

export type FilterInputSearchComponentProps = PropsWithChildren<{
  value: string,
  className?: string,
  onChange: (value: string) => void,
  onClear?: () => void,
  InputProps?: InputProps,
  searchPlaceholder: string,
  moreOptionsLabel: string,
}>;

/**
 * Create a text input used for research purposes
 *
 * @param value the value of the text input
 * @param onChange function called when the input is updated
 * @param onClear callback when the input is cleared
 * @param className the input classname
 * @param InputProps optional additional input props
 * @param searchPlaceholder placeholder of the text input
 * @param moreOptionsLabel label of the button displaying more options
 * @param children optional additional contextual search menu appearing as a button at the end of the input
 */
function FilterInputSearch({
  value,
  onChange,
  onClear,
  className,
  InputProps,
  searchPlaceholder,
  moreOptionsLabel,
  children,
}: Readonly<FilterInputSearchComponentProps>) {
  const anchorEl: RefObject<HTMLDivElement | null> = useRef<HTMLDivElement>(null);

  const [displayMoreOptions, setDisplayMoreOptions] = useState<boolean>(false);
  return (
    <div className={scss.filterInputSearch}>
      <TextField
        type="search"
        className={classNames(scss.filterInputSearchInputContainer, className)}
        value={value}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => onChange(e.target.value)}
        ref={anchorEl}
        slotProps={{
          input: {
            className: scss.filterInputSearchInput,
            placeholder: searchPlaceholder,
            startAdornment: (
              <InputAdornment position="start">
                <Icon>search</Icon>
              </InputAdornment>
            ),
            endAdornment: (
              value && (
                <InputAdornment position="end">
                  <IconButton onClick={() => onClear?.()}><Icon>close</Icon></IconButton>
                </InputAdornment>
              )
            ),
            ...(InputProps ?? {}),
          },
          htmlInput: {
            className: classNames(
              scss.filterInputSearchField,
              { [scss.filterInputSearchFieldNoOptions]: !children },
            ),
          },
        }}
      />
      {
        children
        && (
          <>
            <Button
              onClick={() => setDisplayMoreOptions(true)}
              variant="text"
              className={scss.filterInputSearchEndButton}
              disableElevation
            >
              {moreOptionsLabel}
            </Button>
            <Popover
              open={displayMoreOptions}
              anchorEl={anchorEl.current}
              anchorOrigin={{
                vertical: 'bottom',
                horizontal: 'left',
              }}
              onClose={() => setDisplayMoreOptions(false)}
            >
              <FilterInputSearchOptions>
                {children}
              </FilterInputSearchOptions>
            </Popover>
          </>
        )
      }
    </div>
  );
}

export default FilterInputSearch;
