import useFormErrorParser, {
  FormErrorParserHookType,
} from '@components/features/form/hooks/useFormErrorParser';
import { InputPasswordProps } from '@lib/plume-admin-theme/form/FormInputProps';
import InputPassword from '@theme/form/fields/InputPassword';

export default function DefaultInputPassword(
  {
    errorMessageMapping,
    ...inputPasswordProps
  }: Readonly<InputPasswordProps>,
) {
  const { parseError }: FormErrorParserHookType = useFormErrorParser({ errorMapping: errorMessageMapping });

  return (
    <InputPassword
      {...inputPasswordProps}
      parseError={parseError}
    />
  );
}
