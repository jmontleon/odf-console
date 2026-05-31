import * as React from 'react';
import { useExistingFileSystemNames } from '@odf/core/components/create-storage-system/external-systems/common/useResourceNameValidation';
import { LUNsTable } from '@odf/core/components/create-storage-system/external-systems/CreateSANSystem/LUNsTable';
import { useDeviceFinder } from '@odf/core/components/create-storage-system/external-systems/CreateSANSystem/useDeviceFinder';
import useSANSystemFormValidation from '@odf/core/components/create-storage-system/external-systems/CreateSANSystem/useFormValidation';
import { filterUsedDiscoveredDevices } from '@odf/core/components/utils';
import { LocalDiskKind } from '@odf/core/types/scale';
import { TextInputWithFieldRequirements } from '@odf/shared/input-with-requirements';
import { LocalDiskModel } from '@odf/shared/models/scale';
import { useCustomTranslation } from '@odf/shared/useCustomTranslationHook';
import { useK8sWatchResource } from '@openshift-console/dynamic-plugin-sdk';
import { Form, FormGroup, Modal, ModalBody, ModalHeader, ModalVariant } from '@patternfly/react-core';

type AddLunGroupModalProps = {
  isOpen: boolean;
  closeModal: () => void;
  onSubmit: () => void;
  inProgress: boolean;
  error: string;
};

const AddLunGroupModal: React.FC<AddLunGroupModalProps> = ({
  isOpen,
  closeModal: onClose,
}) => {
  const { t } = useCustomTranslation();
  const [selectedLUNs, setSelectedLUNs] = React.useState<Set<string>>(
    new Set()
  );
  const { deviceFinderLoading, sharedDevices } = useDeviceFinder();

  const [disks] = useK8sWatchResource<LocalDiskKind[]>({
    groupVersionKind: {
      group: LocalDiskModel.apiGroup,
      version: LocalDiskModel.apiVersion,
      kind: LocalDiskModel.kind,
    },
    isList: true,
  });

  const existingFileSystemNames = useExistingFileSystemNames();

  const { fieldRequirements, control, watch } = useSANSystemFormValidation(
    existingFileSystemNames
  );

  // Watch form field
  void watch('lunGroupName');

  const filteredDevices = React.useMemo(
    () => filterUsedDiscoveredDevices(sharedDevices, disks),
    [sharedDevices, disks]
  );

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      variant={ModalVariant.medium}
    >
      <ModalHeader
        title={t('Create LUN group')}
        description={t(
          'Enter a name for the group and select one or more of the available LUNs.'
        )}
      />
      <ModalBody>
      <Form>
        <TextInputWithFieldRequirements
          control={control}
          fieldRequirements={fieldRequirements.lunGroupName}
          popoverProps={{
            headerContent: t('LUN group name requirements'),
            footerContent: `${t('Example')}: lun-group-a`,
          }}
          formGroupProps={{
            label: t('LUN group name'),
            fieldId: 'lun-group-name',
            isRequired: true,
          }}
          textInputProps={{
            id: 'lunGroupName',
            name: 'lunGroupName',
            type: 'text',
            'data-test': 'lun-group-name',
          }}
        />
        <FormGroup label={t('Disks')} fieldId="disks">
          <LUNsTable
            luns={filteredDevices}
            selectedLUNs={selectedLUNs}
            onLUNSelect={setSelectedLUNs}
            loaded={!deviceFinderLoading}
          />
        </FormGroup>
      </Form>
      </ModalBody>
    </Modal>
  );
};

export default AddLunGroupModal;
