import { Checkbox, CheckboxProps, FormControlLabel } from '@mui/material';

export type CheckboxFilterComponentProps = {
  label: string,
  value: string,
  disabled?: boolean,
  className?: string,
  selected: boolean,
  onValueClicked: (check: boolean) => void,
  CheckboxProps?: CheckboxProps,
};

function CheckboxFilter(
  {
    label,
    value,
    disabled = false,
    selected,
    onValueClicked,
    className,
    CheckboxProps,
  }: Readonly<CheckboxFilterComponentProps>,
) {
  return (
    <FormControlLabel
      disabled={disabled}
      label={label}
      className={className}
      control={
        <Checkbox
          {...(CheckboxProps ?? {})}
          value={value}
          checked={selected}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
            onValueClicked(e.target.checked);
          }}
          disabled={disabled}
        />
      }
    />
  );
}

export default CheckboxFilter;
