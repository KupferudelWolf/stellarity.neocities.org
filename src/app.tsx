import './styles/globals.css';
import Layout from './layout';
import NotFound from './pages/404/page';
import routes_initial from './routes';

let routes = routes_initial;
let LayoutComponent = Layout;
let NotFoundComponent = NotFound;

import.meta.hot?.accept(
    [ './routes', './layout', './pages/404/page' ],
    ( [ newRoutes, newLayout, newNotFound ] ) => {
        if ( newRoutes ) routes = newRoutes.default;
        if ( newLayout ) LayoutComponent = newLayout.default;
        if ( newNotFound ) NotFoundComponent = newNotFound.default;
        render();
    }
);

const root = document.body;
let prev: Page | null = null;

document.addEventListener( 'click', ( e ) => {
    const target = ( e.target as HTMLElement ).closest( '[data-link]' );
    if ( !target ) return;
    e.preventDefault();
    history.pushState( {}, '', target.getAttribute( 'href' )! );
    render();
} );

const render = () => {
    if ( prev?.cleanup ) prev.cleanup();
    while ( root.lastElementChild ) {
        root.removeChild( root.lastElementChild );
    }
    const page = routes[ window.location.pathname ] ?? NotFoundComponent;
    document.title = `${ page.title } - Avia's Domain`;
    root.append(
        <LayoutComponent page={ page }>
            <page.Component />
        </LayoutComponent>
    );
    prev = page;
};

window.addEventListener( 'popstate', render );

render();
