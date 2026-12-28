import clsx from 'clsx';
import { Footer } from './parts/footer.component';
import { Sidebar } from './parts/sidebar.component';

export default function ( {
    children,
    page,
}: {
    children: JSX.Element;
    page: Page;
} ) {
    return <>
        <div className="main">
            <Sidebar />
            <article
                className={ clsx( 'content', page.className ) }
            >
                { children }
            </article>
            <Footer />
        </div>
    </>;
}
