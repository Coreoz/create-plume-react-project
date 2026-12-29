import FormContainer from '@theme/form/FormContainer';
import { ReactNode, useEffect } from 'react';
import { useForm, UseFormReturn } from 'react-hook-form';

type FormStoryWrapperProps = {
  children: ReactNode,
  errorField?: string,
};

export default function FormStoryWrapper(
  {
    children,
    errorField,
  }: Readonly<FormStoryWrapperProps>,
) {
  const formContext: UseFormReturn = useForm();

  useEffect(() => {
    if (errorField) {
      formContext.setError(errorField, { type: 'required' });
    }
  }, [errorField]);

  return (
    <div style={{ width: '400px' }}>
      <FormContainer formContext={formContext}>
        {children}
      </FormContainer>
    </div>
  );
}
