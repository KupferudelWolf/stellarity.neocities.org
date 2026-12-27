const modules = import.meta.glob( './pages/**/page.{tsx,ts,jsx,js}', {
    eager: true,
    import: 'default',
} );

const routes: Record<string, Page> = {};

for ( const [ path, component ] of Object.entries( modules ) ) {
    const routePath = path
        .replace( /^\.\/pages/, '' )
        .replace( /\/page\.(tsx|ts|jsx|js)$/, '' )
        .replace( /\/index$/, '' ) || '/';

    routes[ routePath ] = component as Page;
}

export default routes;
