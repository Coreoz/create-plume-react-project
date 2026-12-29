import useFormErrorParser, {
  FormErrorParserHookType,
} from '@components/features/form/hooks/useFormErrorParser';
import { InputTextProps } from '@lib/plume-admin-theme/form/FormInputProps';
import InputText from '@theme/form/fields/InputText';

export default function DefaultInputText(
  {
    errorMessageMapping,
    ...inputTextProps
  }: Readonly<InputTextProps>,
) {
  const { parseError }: FormErrorParserHookType = useFormErrorParser({ errorMapping: errorMessageMapping });

  return (
    <InputText
      {...inputTextProps}
      parseError={parseError}
    />
  );
}
