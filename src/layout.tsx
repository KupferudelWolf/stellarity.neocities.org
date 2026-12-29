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
        <div className="min-h-screen w-screen">
            <Sidebar />
            <article
                className={ clsx(
                    'flex size-full flex-col flex-center px-12 py-6',
                    page.className
                ) }
            >
                { children }
            </article>
            <Footer />
        </div>
    </>;
}
