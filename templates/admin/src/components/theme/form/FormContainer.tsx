import classNames from '@lib/class-names/ClassNames';
import { FormContainerProps } from '@lib/plume-admin-theme/form/FormProps';
import { PropsWithChildren } from 'react';
import {
  FieldValues,
  FormContainer as MuiFormContainer,
} from 'react-hook-form-mui';

import scss from './form-container.module.scss';

function FormContainer<TFieldValues extends FieldValues = FieldValues>(
  {
    handleSubmit,
    children,
    FormProps,
    formContext,
    onSuccess,
    onError,
  }: PropsWithChildren<FormContainerProps<TFieldValues>>,
) {
  return (
    <MuiFormContainer<TFieldValues>
      formContext={formContext}
      onSuccess={onSuccess}
      onError={onError}
      FormProps={{
        ...FormProps,
        className: classNames(scss.formContainer, FormProps?.className),
      }}
      handleSubmit={handleSubmit}
    >
      {children}
    </MuiFormContainer>
  );
}

export default FormContainer;
