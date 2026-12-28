import Button from '@theme/action/button/Button';
import { ActionsContainer } from '@theme/action/container/ActionContainer';
import Popin from '@theme/popin/Popin';
import { ConfirmationPopInProps } from '@theme/popin/Popin.types';
import PopinBody from '@theme/popin/body/PopinBody';
import PopinFooter from '@theme/popin/footer/PopinFooter';
import scss from './confirmation-popin.module.scss';

/**
 * Creates a pop in with user information displaying 2 configurable actions : confirmation or cancellation
 *
 * @param title the title of the pop in
 * @param message the content of the pop in
 * @param isOpen true if the pop in must be displayed
 * @param onConfirm configuration action when confirming
 * @param onCancel configuration action when cancelling
 */
export default function ConfirmationPopIn(
  {
    isOpen,
    title,
    message,
    onConfirm,
    onCancel,
  }: Readonly<ConfirmationPopInProps>,
) {
  return (
    <Popin
      isOpen={isOpen}
      title={title}
      onClose={() => {
        onCancel.action();
      }}
    >
      <PopinBody className={scss['confirmation-popin__message']}>
        {message}
      </PopinBody>
      <PopinFooter>
        <ActionsContainer>
          <Button
            color="primary"
            style="outlined"
            {...onCancel.buttonProps}
            onClick={onCancel.action}
            label={onCancel.title}
          />
          <Button
            color="primary"
            style="filled"
            {...onConfirm.buttonProps}
            onClick={onConfirm.action}
            label={onConfirm.title}
          />
        </ActionsContainer>
      </PopinFooter>
    </Popin>
  );
}
