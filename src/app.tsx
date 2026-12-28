import './app.css';
import Layout from './layout';
import NotFound from './pages/404/page';
import routes from './routes';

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
    const page = routes[ window.location.pathname ] ?? NotFound;
    document.title = `${ page.title } - Avia's Domain`;
    root.append(
        <Layout page={ page }>
            <page.Component />
        </Layout>
    );
    prev = page;
};

window.addEventListener( 'popstate', render );

render();
