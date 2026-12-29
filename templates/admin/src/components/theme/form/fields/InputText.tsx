import classNames from '@lib/class-names/ClassNames';
import { InputTextProps } from '@lib/plume-admin-theme/form/FormInputProps';
import { FieldError } from 'react-hook-form';
import { TextFieldElement } from 'react-hook-form-mui';
import scss from './form-input.module.scss';

export type InputTextComponentProps = Omit<InputTextProps, 'errorMessageMapping'> & {
  parseError: (fieldError: FieldError) => string,
};

export default function InputText(
  {
    type = 'text',
    label,
    name,
    rules,
    disabled,
    autoComplete,
    multiline,
    rows,
    parseError,
    InputProps,
  }: Readonly<InputTextComponentProps>,
) {
  return (
    <TextFieldElement
      className={classNames(scss.formControl)}
      label={label}
      type={type}
      name={name}
      variant="filled"
      id={name}
      autoComplete={autoComplete}
      rules={rules}
      disabled={disabled ?? false}
      multiline={multiline}
      rows={rows}
      slotProps={{
        input: InputProps,
      }}
      parseError={parseError}
    />
  );
}
