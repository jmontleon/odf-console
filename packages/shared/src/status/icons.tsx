import * as React from 'react';
import { t_temp_dev_tbd as dangerColor /* CODEMODS: you should update this color token, original v5 token was global_danger_color_100 */ } from "@patternfly/react-tokens/dist/js/t_temp_dev_tbd";
import { t_temp_dev_tbd as disabledColor /* CODEMODS: you should update this color token, original v5 token was global_disabled_color_100 */ } from "@patternfly/react-tokens/dist/js/t_temp_dev_tbd";
import { t_temp_dev_tbd as blueDefaultColor /* CODEMODS: you should update this color token, original v5 token was global_info_color_100 */ } from "@patternfly/react-tokens/dist/js/t_temp_dev_tbd";
import { t_temp_dev_tbd as GrayInfoColor /* CODEMODS: you should update this color token, original v5 token was global_palette_black_600 */ } from "@patternfly/react-tokens/dist/js/t_temp_dev_tbd";
import { t_temp_dev_tbd as blueInfoColor /* CODEMODS: you should update this color token, original v5 token was global_palette_blue_300 */ } from "@patternfly/react-tokens/dist/js/t_temp_dev_tbd";
import { t_temp_dev_tbd as okColor /* CODEMODS: you should update this color token, original v5 token was global_palette_green_500 */ } from "@patternfly/react-tokens/dist/js/t_temp_dev_tbd";
import { t_temp_dev_tbd as warningColor /* CODEMODS: you should update this color token, original v5 token was global_warning_color_100 */ } from "@patternfly/react-tokens/dist/js/t_temp_dev_tbd";
import {
  CheckCircleIcon,
  InfoCircleIcon,
  ExclamationCircleIcon,
  ExclamationTriangleIcon,
  ArrowCircleUpIcon,
  UnknownIcon,
  SyncAltIcon,
  ResourcesAlmostFullIcon,
  ResourcesFullIcon,
  TimesIcon,
  TimesCircleIcon,
} from '@patternfly/react-icons';

export type ColoredIconProps = {
  className?: string;
  title?: string;
};

export const GreenCheckCircleIcon: React.FC<ColoredIconProps> = ({
  className,
  title,
}) => (
  <CheckCircleIcon
    data-test="success-icon"
    color={okColor.value}
    className={className}
    title={title}
  />
);

export const RedExclamationCircleIcon: React.FC<ColoredIconProps> = ({
  className,
  title,
}) => (
  <ExclamationCircleIcon
    color={dangerColor.value}
    className={className}
    title={title}
  />
);

export const RedExclamationTriangleIcon: React.FC<ColoredIconProps> = ({
  className,
  title,
}) => (
  <ExclamationTriangleIcon
    color={dangerColor.value}
    className={className}
    title={title}
  />
);

export const YellowExclamationTriangleIcon: React.FC<ColoredIconProps> = ({
  className,
  title,
}) => (
  <ExclamationTriangleIcon
    color={warningColor.value}
    className={className}
    title={title}
  />
);

export const BlueInfoCircleIcon: React.FC<ColoredIconProps> = ({
  className,
  title,
}) => (
  <InfoCircleIcon
    color={blueInfoColor.value}
    className={className}
    title={title}
  />
);

export const GrayInfoCircleIcon: React.FC<ColoredIconProps> = ({
  className,
  title,
}) => (
  <InfoCircleIcon
    color={GrayInfoColor.value}
    className={className}
    title={title}
  />
);

export const GrayUnknownIcon: React.FC<ColoredIconProps> = ({
  className,
  title,
}) => (
  <UnknownIcon
    color={disabledColor.value}
    className={className}
    title={title}
  />
);

export const BlueSyncIcon: React.FC<ColoredIconProps> = ({
  className,
  title,
}) => (
  <SyncAltIcon
    color={blueInfoColor.value}
    className={className}
    title={title}
  />
);

export const RedResourcesFullIcon: React.FC<ColoredIconProps> = ({
  className,
  title,
}) => (
  <ResourcesFullIcon
    color={dangerColor.value}
    className={className}
    title={title}
  />
);

export const YellowResourcesAlmostFullIcon: React.FC<ColoredIconProps> = ({
  className,
  title,
}) => (
  <ResourcesAlmostFullIcon
    color={warningColor.value}
    className={className}
    title={title}
  />
);

export const BlueArrowCircleUpIcon: React.FC<ColoredIconProps> = ({
  className,
  title,
}) => (
  <ArrowCircleUpIcon
    color={blueDefaultColor.value}
    className={className}
    title={title}
  />
);

export const RedTimesIcon: React.FC<ColoredIconProps> = ({
  className,
  title,
}) => (
  <TimesIcon color={dangerColor.value} className={className} title={title} />
);

export const RedTimesCircleIcon: React.FC<ColoredIconProps> = ({
  className,
  title,
}) => (
  <TimesCircleIcon
    color={dangerColor.value}
    className={className}
    title={title}
  />
);
