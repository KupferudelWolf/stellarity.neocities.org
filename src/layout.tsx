import clsx from 'clsx';

export default function ( {
    children,
    page,
}: {
    children: JSX.Element;
    page: Page;
} ) {
    return <div
        className={ clsx( 'container', page.className ) }
    >{
            children
        }
    </div>;
}
