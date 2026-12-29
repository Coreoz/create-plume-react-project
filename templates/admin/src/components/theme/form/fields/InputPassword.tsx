import { InputPasswordProps } from '@lib/plume-admin-theme/form/FormInputProps';
import useToggle from '@lib/react-hook-toggle/ReactHookToggle';
import { Icon, IconButton, InputAdornment } from '@mui/material';
import { FieldError } from 'react-hook-form';
import InputText from './InputText';

export type InputPasswordComponentProps = Omit<InputPasswordProps, 'errorMessageMapping'> & {
  parseError: (fieldError: FieldError) => string,
};

function InputPassword(
  {
    label,
    name,
    rules,
    autoComplete,
    parseError,
    InputProps,
  }: Readonly<InputPasswordComponentProps>,
) {
  const [showPassword, toggleShowPassword] = useToggle(false);
  return (
    <InputText
      label={label}
      type={showPassword ? 'text' : 'password'}
      name={name}
      autoComplete={autoComplete}
      rules={rules}
      parseError={parseError}
      InputProps={
        {
          ...InputProps,
          endAdornment: (
            <InputAdornment position="end">
              <IconButton
                aria-label="toggle password visibility"
                onClick={toggleShowPassword}
                onTouchStart={toggleShowPassword}
                onTouchEnd={toggleShowPassword}
                onMouseDown={toggleShowPassword}
              >
                {
                  showPassword
                    ? <Icon>visibility_off</Icon>
                    : <Icon>visibility</Icon>
                }
              </IconButton>
            </InputAdornment>
          ),
        }
      }
    />
  );
}

export default InputPassword;
