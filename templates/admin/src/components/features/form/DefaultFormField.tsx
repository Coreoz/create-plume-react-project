import useFormErrorParser, {
  FormErrorParserHookType,
} from '@components/features/form/hooks/useFormErrorParser';
import { FormFieldProps } from '@lib/plume-admin-theme/form/FormFieldProps';
import FormField from '@theme/form/fields/FormField';

export default function DefaultFormField(
  {
    errorMessageMapping,
    ...formFieldProps
  }: Readonly<FormFieldProps>,
) {
  const { parseError }: FormErrorParserHookType = useFormErrorParser({ errorMapping: errorMessageMapping });

  return (
    <FormField
      {...formFieldProps}
      parseError={parseError}
    />
  );
}
