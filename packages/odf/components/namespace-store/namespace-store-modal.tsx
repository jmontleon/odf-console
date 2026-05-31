import * as React from 'react';
import { useODFNamespaceSelector } from '@odf/core/redux';
import { CommonModalProps } from '@odf/shared/modals/common';
import { ModalBody } from '@odf/shared/modals/Modal';
import { useCustomTranslation } from '@odf/shared/useCustomTranslationHook';
import {
  Modal,
  ModalBody as PFModalBody,
  ModalHeader,
  ModalVariant,
} from '@patternfly/react-core';
import NamespaceStoreForm from './namespace-store-form';
import '../mcg-endpoints/noobaa-provider-endpoints.scss';

const NamespaceStoreModal: React.FC<NamespaceStoreModalProps> = (props) => {
  const { t } = useCustomTranslation();
  const { isOpen, closeModal, extraProps } = props;

  const { odfNamespace } = useODFNamespaceSelector();

  return (
    <Modal
      isOpen={isOpen}
      onClose={closeModal}
      variant={ModalVariant.small}
    >
      <ModalHeader title={t('Create new NamespaceStore')} />
      <PFModalBody>
        <div className="nb-endpoints__modal">
          <ModalBody>
          <p>
            {t(
              'Represents an underlying storage to be used as read or write target for the data in the namespace buckets.'
            )}
          </p>
          <NamespaceStoreForm
            namespace={odfNamespace}
            onCancel={closeModal}
            redirectHandler={closeModal}
            isVector={extraProps?.isVector}
          />
          </ModalBody>
        </div>
      </PFModalBody>
    </Modal>
  );
};

type NamespaceStoreModalProps = CommonModalProps<{
  isVector?: boolean;
}>;

export default NamespaceStoreModal;
