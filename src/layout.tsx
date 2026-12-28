import STELLA_PEEKING from '@/assets/stella-peeking.png';
import clsx from 'clsx';
import { Link } from './parts/link.component';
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
        </div>
        <Link
            className="stella-bug"
            href="/"
        >
            <img src={ STELLA_PEEKING } />
        </Link>
    </>;
}
