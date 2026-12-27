export const Link = ( props: JSX.IntrinsicElements[ 'a' ] ) => {
    return <a
        { ...props }
        dataset={ {
            link: '',
            ...( props.dataset ?? {} ),
        } }
    />;
};
