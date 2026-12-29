import {
  InputSelectProps,
} from '@lib/plume-admin-theme/form/FormInputProps';
import { FieldError } from 'react-hook-form';
import { SelectElement } from 'react-hook-form-mui';

import scss from './form-input.module.scss';

export type InputSelectComponentProps = Omit<InputSelectProps, 'errorMessageMapping'> & {
  parseError: (fieldError: FieldError) => string,
};

export default function InputSelect(
  {
    name,
    label,
    options,
    disabled,
    required,
    parseError,
  }: Readonly<InputSelectComponentProps>,
) {
  return (
    <SelectElement
      className={scss.formControl}
      label={label}
      name={name}
      variant="filled"
      id={name}
      options={options}
      valueKey="value"
      labelKey="label"
      required={required}
      disabled={disabled ?? false}
      parseError={parseError}
    />
  );
}
