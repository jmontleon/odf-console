import * as React from 'react';
import {
  CommonModalProps,
  ModalBody,
} from '@odf/shared/modals/Modal';
import { useCustomTranslation } from '@odf/shared/useCustomTranslationHook';
import { Modal, ModalVariant, ModalHeader } from '@patternfly/react-core';
import CreateBackingStoreForm from './create-bs';
import '../mcg-endpoints/noobaa-provider-endpoints.scss';

const CreateBackingStoreFormModal: React.FC<
  CreateBackingStoreFormModalProps
> = (props) => {
  const { t } = useCustomTranslation();
  const { isOpen, closeModal } = props;

  return (
    <Modal
      isOpen={isOpen}
      variant={ModalVariant.small}
      onClose={closeModal}
    >
      <ModalHeader title={t('Create new BackingStore')} />
      <div className="nb-endpoints__modal">
        <ModalBody>
          <p>
            {t(
              'BackingStore represents a storage target to be used as the underlying storage for the data in Multicloud Object Gateway buckets.'
            )}
          </p>
          <CreateBackingStoreForm onClose={closeModal} onCancel={closeModal} />
        </ModalBody>
      </div>
    </Modal>
  );
};

type CreateBackingStoreFormModalProps = CommonModalProps & {
  namespace?: string;
};

export default CreateBackingStoreFormModal;
