import { FormControlLabel, Radio, RadioProps } from '@mui/material';

export type RadioFilterComponentProps = {
  label: string,
  value: string,
  disabled?: boolean,
  className?: string,
  selected: boolean,
  onValueClicked: (check: boolean) => void,
  RadioProps?: RadioProps,
};

function RadioFilter(
  {
    label,
    value,
    disabled,
    selected,
    className,
    onValueClicked,
    RadioProps,
  }: Readonly<RadioFilterComponentProps>,
) {
  return (
    <FormControlLabel
      disabled={disabled ?? false}
      className={className}
      label={label}
      control={
        <Radio
          {...(RadioProps ?? {})}
          value={value}
          checked={selected}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
            onValueClicked(e.target.checked);
          }}
          disabled={disabled ?? false}
        />
      }
    />
  );
}

export default RadioFilter;
