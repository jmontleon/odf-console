import * as React from 'react';
import { ButtonBar } from '@odf/shared/generic/ButtonBar';
import { CommonModalProps } from '@odf/shared/modals';
import { useCustomTranslation } from '@odf/shared/useCustomTranslationHook';
import {
  Modal,
  ModalBody,
  ModalFooter,
  ModalHeader,
  ModalVariant,
  Button,
  ButtonVariant,
  Content,
} from '@patternfly/react-core';

type PublicAccessBlockConfirmationProps = {
  onDisable: (event: React.MouseEvent<HTMLButtonElement, MouseEvent>) => void;
  configText: string[];
};

const PublicAccessBlockConfirmation: React.FC<
  CommonModalProps<PublicAccessBlockConfirmationProps>
> = ({ closeModal, isOpen, extraProps: { onDisable, configText = [] } }) => {
  const { t } = useCustomTranslation();

  return (
    <Modal
      isOpen={isOpen}
      onClose={closeModal}
      variant={ModalVariant.small}
    >
      <ModalHeader
        title={t('Confirm changes?')}
        titleIconVariant="warning"
      />
      <ModalBody>
        <Content>
          <dl>
            <p>
              {t('You are about to disable')}
            </p>
            {configText.map((text) => (
              <dd className="pf-v6-u-ml-md">
                <b>{text}</b>
              </dd>
            ))}
            <p className="pf-v6-u-mt-md">
              {t(
                "This action may expose the bucket's contents to the public and introduce potential risks. Are you sure you want to proceed?"
              )}
            </p>
          </dl>
        </Content>
      </ModalBody>
      <ModalFooter>
        <ButtonBar inProgress={false} errorMessage={null}>
          <span>
            <Button
              variant={ButtonVariant.danger}
              onClick={(event) => {
                onDisable(event);
                closeModal();
              }}
            >
              {t('Proceed to disable')}
            </Button>
            <Button variant={ButtonVariant.link} onClick={closeModal}>
              {t('Cancel')}
            </Button>
          </span>
        </ButtonBar>
      </ModalFooter>
    </Modal>
  );
};

export default PublicAccessBlockConfirmation;
