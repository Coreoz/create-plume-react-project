import { ConfirmationPopInProps } from '@lib/plume-admin-theme/popin/PopinProps';
import Button from '@theme/action/button/Button';
import { ActionsContainer } from '@theme/action/container/ActionContainer';
import Popin from '@theme/popin/Popin';
import PopinBody from '@theme/popin/body/PopinBody';
import PopinFooter from '@theme/popin/footer/PopinFooter';
import scss from './confirmation-popin.module.scss';

/**
 * Creates a pop in with user information displaying 2 configurable actions : confirmation or cancellation
 * Can be easily used with {@link useConfirmationPopIn} hook
 *
 * @param title the title of the pop in
 * @param message the content of the pop in
 * @param isOpen true if the pop in must be displayed
 * @param onConfirm configuration action when confirming
 * @param onCancel configuration action when cancelling
 */
export default function ConfirmationPopIn(
  {
    title,
    message,
    isOpen,
    onConfirm,
    onCancel,
  }: Readonly<ConfirmationPopInProps>,
) {
  return (
    <Popin
      title={title}
      isOpen={isOpen}
      onClose={() => {
        onCancel.action();
      }}
    >
      <PopinBody>
        <span className={scss.confirmationPopinMessage}>{message}</span>
      </PopinBody>
      <PopinFooter>
        <ActionsContainer position="end">
          <Button
            className={scss.confirmationPopinAction}
            color="danger"
            style="outlined"
            onClick={onCancel.action}
          >
            {onCancel.title}
          </Button>
          <Button
            className={scss.confirmationPopinAction}
            color="primary"
            style="filled"
            onClick={onConfirm.action}
          >
            {onConfirm.title}
          </Button>
        </ActionsContainer>
      </PopinFooter>
    </Popin>
  );
}
