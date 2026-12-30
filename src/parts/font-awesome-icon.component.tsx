import type { IconDefinition, IconParams } from '@fortawesome/fontawesome-svg-core';
import type { StyleInput } from 'jsx-dom';
import { icon as getIcon, config } from '@fortawesome/fontawesome-svg-core';

config.autoAddCss = false;

export interface FontAwesomeIconProps extends IconParams {
    icon: IconDefinition;
    className?: string;
    style?: StyleInput;
}

export const FontAwesomeIcon = ( {
    icon,
    className,
    style,
    ...params
}: FontAwesomeIconProps ) => {
    const result = getIcon( icon, {
        ...params,
        classes: className?.split( ' ' ) ?? params.classes,
    } );

    const node = result.node[ 0 ] as SVGElement;

    if ( style ) {
        node.style = Object.entries( style )
            .map( ( [ key, value ] ) => {
                key = key.replace( /[A-Z]/g, ( match ) => `-${ match.toLowerCase() }` );
                return `${ key }: ${ value };`;
            } )
            .join( ' ' );
    }

    return node;
};
