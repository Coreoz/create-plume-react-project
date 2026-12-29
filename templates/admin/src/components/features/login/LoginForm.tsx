import { SessionCredentials } from '@api/session/SessionApi';
import DefaultInputPassword from '@components/features/form/DefaultInputPassword';
import DefaultInputText from '@components/features/form/DefaultInputText';
import useMessages from '@i18n/hooks/messagesHook';
import Button from '@theme/action/button/Button';
import { ActionsContainer } from '@theme/action/container/ActionContainer';
import FormContainer from '@theme/form/FormContainer';
import { FormHTMLAttributes } from 'react';

export type LoginFormProps = {
  isLoading: boolean,
  tryAuthenticate: (credentials: SessionCredentials) => void,
};

export default function LoginForm({ isLoading, tryAuthenticate }: LoginFormProps) {
  const { messages } = useMessages();

  return (
    <FormContainer
      // data-testid is not known by the library, so we need to cast it to the correct type
      FormProps={{ 'data-testid': 'login-form' } as FormHTMLAttributes<HTMLFormElement>}
      onSuccess={tryAuthenticate}
    >
      <DefaultInputText
        label={messages.users.userName}
        type="text"
        name="userName"
        rules={{ required: true }}
        InputProps={
          {
            'data-testid': 'login-form-username',
          }
        }
      />
      <DefaultInputPassword
        label={messages.users.password}
        name="password"
        autoComplete="off"
        rules={{ required: true }}
        InputProps={
          {
            'data-testid': 'login-form-password',
          }
        }
      />
      <ActionsContainer>
        <Button
          isLoading={isLoading}
          color="primary"
          style="filled"
          dataTestId="login-form-submit"
        >
          {messages.action.authenticate}
        </Button>
      </ActionsContainer>
    </FormContainer>
  );
}
