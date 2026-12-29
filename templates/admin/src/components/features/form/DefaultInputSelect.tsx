import useFormErrorParser, {
  FormErrorParserHookType,
} from '@components/features/form/hooks/useFormErrorParser';
import { InputSelectProps } from '@lib/plume-admin-theme/form/FormInputProps';
import InputSelect from '@theme/form/fields/InputSelect';

export default function DefaultInputSelect(
  {
    errorMessageMapping,
    ...inputSelectProps
  }: Readonly<InputSelectProps>,
) {
  const { parseError }: FormErrorParserHookType = useFormErrorParser({ errorMapping: errorMessageMapping });

  return (
    <InputSelect
      {...inputSelectProps}
      parseError={parseError}
    />
  );
}
