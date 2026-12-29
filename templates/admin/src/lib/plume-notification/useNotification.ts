import useMessages from '@i18n/hooks/messagesHook';
import { toast } from 'react-toastify';
import { HttpError } from 'simple-http-rest-client';

export type PlumeNotification = {
  notifyHttpError: (error: HttpError) => void,
  notifyError: (text: string) => void,
  notifySuccess: (text: string) => void,
  notify: (text: string) => void,
  notifyWarning: (text: string) => void,
};

function useNotification(): PlumeNotification {
  const { httpError } = useMessages();

  const notifyHttpError = (error: HttpError): void => {
    toast.error(httpError(error));
  };

  const notifyError = (text: string): void => {
    toast.error(text);
  };

  const notifySuccess = (text: string): void => {
    toast.success(text);
  };

  const notify = (text: string): void => {
    toast.info(text);
  };

  const notifyWarning = (text: string): void => {
    toast.warning(text);
  };

  return {
    notifyHttpError,
    notifyError,
    notifySuccess,
    notify,
    notifyWarning,
  };
}

export default useNotification;
