import type { JSX as J } from 'jsx-dom';

declare global {
    namespace JSX {
        export type Element = J.Element;
        export type IntrinsicElements = J.IntrinsicElements;
        export type ElementChildrenAttribute = J.ElementChildrenAttribute;
        export type ElementAttributesProperty = J.ElementAttributesProperty;
    }
}
