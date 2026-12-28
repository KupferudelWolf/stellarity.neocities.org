import type { IconDefinition, IconParams } from '@fortawesome/fontawesome-svg-core';
import { icon as getIcon, config } from '@fortawesome/fontawesome-svg-core';
import '@fortawesome/fontawesome-svg-core/styles.css';

config.autoAddCss = false;

export interface FontAwesomeIconProps extends IconParams {
    icon: IconDefinition;
    className?: string;
}

export const FontAwesomeIcon = ( {
    icon,
    className,
    ...params
}: FontAwesomeIconProps ) => {
    const result = getIcon( icon, {
        ...params,
        classes: className?.split( ' ' ) ?? params.classes,
    } );

    return result.node[ 0 ] as SVGElement;
};
