import './sidebar.style.css';
import { faBars } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from './font-awesome-icon.component';
import { Webring } from './webring.component';

export const Sidebar = () => {
    return <div className="sidebar">
        <div className="sidebar-bar">
            <div
                className="sidebar-icon"
                tabIndex={ 0 }
            >
                <FontAwesomeIcon icon={ faBars } />
            </div>
        </div>
        <p>I miss sidebars.</p>
        <div className="spacer" />
        <div
            className="flex-center"
            style={ {
                width: '100%',
            } }>
            <Webring />
        </div>
        <p style={ {
            width: '100%',
            paddingTop: '1.5em',
            fontSize: '0.75rem',
            textAlign: 'center',
        } }>No LLM &ldquo;assistance&rdquo; was used in any part of this website.
        </p>
    </div>;
};
