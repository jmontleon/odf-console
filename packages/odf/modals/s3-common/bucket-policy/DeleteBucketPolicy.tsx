import * as React from 'react';
import { ButtonBar } from '@odf/shared/generic/ButtonBar';
import { CommonModalProps } from '@odf/shared/modals';
import { useCustomTranslation } from '@odf/shared/useCustomTranslationHook';

import { TFunction, Trans } from 'react-i18next';
import {
  Button,
  ButtonVariant,
  TextInput,
  TextInputTypes,
  FormGroup,
  Modal,
  ModalBody,
  ModalFooter,
  ModalHeader,
  ModalVariant,
} from '@patternfly/react-core';

const DELETE = 'delete';

export type DeleteBucketPolicyModalProps = {
  triggerRefresh: () => void;
  deletePolicy: () => Promise<void>;
  title: string;
};

const getTextInputLabel = (t: TFunction) => (
  <Trans t={t as any}>
    <b>
      confirm this action, type <i>{{ delete: DELETE }}</i> in the text input
      field.
    </b>
  </Trans>
);

const DeleteBucketPolicyModal: React.FC<
  CommonModalProps<DeleteBucketPolicyModalProps>
> = ({
  closeModal,
  isOpen,
  extraProps: { triggerRefresh, deletePolicy, title },
}) => {
  const { t } = useCustomTranslation();

  const [deleteText, setDeleteText] = React.useState<string>('');
  const [inProgress, setInProgress] = React.useState<boolean>(false);
  const [error, setError] = React.useState<Error>();

  const onDelete = async (event) => {
    event.preventDefault();
    setInProgress(true);

    try {
      await deletePolicy();

      setInProgress(false);
      closeModal();
      triggerRefresh();
    } catch (err) {
      setInProgress(false);
      setError(err);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={closeModal}
      variant={ModalVariant.medium}
    >
      <ModalHeader
        title={title}
        titleIconVariant="warning"
        description={
          <div className="text-muted">
            {t(
              'This action will remove all associated access permissions, and any users or applications relying on this policy may lose access. This change cannot be undone.'
            )}
          </div>
        }
      />
      <ModalBody>
        <FormGroup
          label={getTextInputLabel(t)}
          fieldId="delete-bucket-policy-confirm"
          className="pf-v6-u-mt-lg pf-v6-u-mb-sm"
        >
          <TextInput
            value={deleteText}
            id="delete-bucket-policy-confirm-input"
            onChange={(_event, value) => setDeleteText(value)}
            type={TextInputTypes.text}
            placeholder={DELETE}
          />
        </FormGroup>
      </ModalBody>
      <ModalFooter>
        <ButtonBar
          inProgress={inProgress}
          errorMessage={error?.message || JSON.stringify(error)}
        >
          <span>
            <Button
              variant={ButtonVariant.danger}
              onClick={onDelete}
              isDisabled={deleteText !== DELETE || !!error}
              className="pf-v6-u-mr-xs"
            >
              {t('Confirm delete')}
            </Button>
            <Button
              variant={ButtonVariant.link}
              onClick={closeModal}
              className="pf-v6-u-ml-xs"
            >
              {t('Cancel')}
            </Button>
          </span>
        </ButtonBar>
      </ModalFooter>
    </Modal>
  );
};

export default DeleteBucketPolicyModal;
