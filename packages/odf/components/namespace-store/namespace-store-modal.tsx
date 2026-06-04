import * as React from 'react';
import { useODFNamespaceSelector } from '@odf/core/redux';
import { CommonModalProps } from '@odf/shared/modals/common';
import { useCustomTranslation } from '@odf/shared/useCustomTranslationHook';
import { Modal, ModalBody, ModalHeader, ModalVariant } from '@patternfly/react-core';
import NamespaceStoreForm from './namespace-store-form';
import '../mcg-endpoints/noobaa-provider-endpoints.scss';

const NamespaceStoreModal: React.FC<NamespaceStoreModalProps> = (props) => {
  const { t } = useCustomTranslation();
  const { isOpen, closeModal } = props;

  const { odfNamespace } = useODFNamespaceSelector();

  return (
    <Modal
      isOpen={isOpen}
      onClose={closeModal}
      variant={ModalVariant.small}
    >
      <ModalHeader title={t('Create new NamespaceStore')} />
      <ModalBody>
        <div className="nb-endpoints__modal">
          <p>
            {t(
              'Represents an underlying storage to be used as read or write target for the data in the namespace buckets.'
            )}
          </p>
          <NamespaceStoreForm
            namespace={odfNamespace}
            onCancel={closeModal}
            redirectHandler={closeModal}
          />
        </div>
      </ModalBody>
    </Modal>
  );
};

type NamespaceStoreModalProps = CommonModalProps<{
  namespace: string;
}>;

export default NamespaceStoreModal;
