import { Link } from '@/parts/link.component';
import { Webring } from '@/parts/webring.component';

const Component = () => {
    return <div
        className="size-full"
        style={ {
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
        } }>
        <h1>My Domain</h1>
        <p>awoo. I am just testing stuff.</p>
        <div
            className="size-full"
            style={ {
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                flex: '1',
                padding: '0 10%',
            } }>
            <div
                className="size-full"
                style={ {
                    flexDirection: 'column',
                } }
            >
                <h1>h1</h1>
                <p>
                    <b>Filler text</b>
                    { ' ' }
                    (also
                    { ' ' }
                    <b>placeholder text</b>
                    { ' ' }
                    or
                    { ' ' }
                    <b>dummy text</b>
                    ) is text that shares some
                    { ' ' }
                    <Link href="/about">characteristics</Link>
                    { ' ' }
                    of a real written text, but is random or otherwise generated. It may be used to display a
                    { ' ' }
                    <Link href={ `${ Math.random() }` }>sample of fonts</Link>
                    , generate text for testing, or to spoof an e-mail spam filter. The process of using filler text is sometimes called
                    { ' ' }
                    <i>greeking</i>
                    , although the text itself may be nonsense, or largely Latin, as in
                    { ' ' }
                    <i>Lorem ipsum</i>
                    .
                </p>
                <h2>h2</h2>
                <p>
                    <b>
                        <i>Lorem ipsum</i>
                    </b>
                    { ' ' }
                    is a dummy or placeholder text commonly used in graphic design, publishing, and web development. It is typically a corrupted version of
                    { ' ' }
                    <i>De finibus bonorum et malorum</i>
                    , a 1st-century BC text by the Roman statesman and philosopher Cicero, with words altered, added, and removed to make it nonsensical and improper Latin. The first two words are the truncation of
                    { ' ' }
                    <i>dolorem ipsum</i>
                    { ' ' }
                    ("pain itself").
                    { ' ' }
                    <i>Lorem ipsum</i>
                    's purpose is to permit a page layout to be designed, independently of the copy that will subsequently populate it, or to demonstrate various fonts of a typeface without meaningful text that could be distracting.
                </p>
                <p>
                    Versions of the
                    { ' ' }
                    <i>Lorem ipsum</i>
                    { ' ' }
                    text have been used in typesetting since the late 1960s, when Letraset transfer sheets containing the placeholder text popularized it. Popular word processors, including Pages and Microsoft Word, have since adopted
                    { ' ' }
                    <i>Lorem ipsum</i>
                    , as have many LaTeX packages, web content managers such as Joomla! and WordPress, and CSS libraries such as Semantic UI.
                </p>
                <h3>h3</h3>
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
                <h4>h4</h4>
                <p>
                    Here are some examples.
                </p>
                <ul>
                    <li>Etaoin shrdlu</li>
                    <li>Lorem ipsum</li>
                    <li>Now is the time for all good men to come to the aid of the party</li>
                    <li>The quick brown fox jumps over the lazy dog</li>
                    <li>Sphinx of black quartz, judge my vow!</li>
                </ul>
                <p>
                    There are other examples.
                </p>
                <h5>h5</h5>
                <p>awoo</p>
                <h6>h6</h6>
                <p>awoo</p>
            </div>
            <div
                className="flex-center"
                style={ {
                    flexDirection: 'column',
                    width: '100%',
                    height: 'fit-content',
                } }
            >
                { [
                    'neutral',
                    'primary',
                    'secondary',
                    'accent',
                ].map( ( color ) => {
                    return <div style={ {
                        display: 'flex',
                    } }>
                        {
                            new Array( 11 ).fill( null ).map( ( _, ind ) => {
                                const backgroundColor = `var(--color-${ color }-${ ind * 10 })`;
                                return <div
                                    style={ {
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        width: '2rem',
                                        height: '2rem',
                                        marginBottom: '0.5rem',
                                        fontSize: '0.8rem',
                                        color: `contrast-color(${ backgroundColor })`,
                                        backgroundColor,
                                    } }
                                >
                                    { ind * 10 }
                                </div>;
                            } )
                        }
                    </div>;
                } ) }
                {
                    [ 'Reyk', 'Oxanium' ].map( ( fontFamily ) => {
                        return new Array( 9 ).fill( null ).map( ( _, ind ) => {
                            if ( fontFamily === 'Oxanium' && ( ind === 0 || ind > 7 ) ) return;
                            const fontWeight = ( ind + 1 ) * 100;
                            return <p>
                                <span style={ {
                                    fontFamily,
                                    fontWeight,
                                } } >
                                    { fontFamily } { fontWeight }
                                </span>
                                { fontFamily === 'Reyk' && <>
                                    <span>&emsp;</span>
                                    <span style={ {
                                        fontFamily,
                                        fontWeight,
                                        fontStyle: 'italic',
                                    } } >
                                        { fontFamily } Italic { fontWeight }
                                    </span>
                                </> }
                            </p>;
                        } );
                    } )
                }
            </div>
        </div>
        <div className="spacer" />
        <Webring />
    </div>;
};

export default {
    title: 'Home',
    className: 'home',
    Component,
} satisfies Page;
