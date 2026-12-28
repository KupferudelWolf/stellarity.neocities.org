import './sidebar.style.css';
import { faBars } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from './font-awesome-icon.component';

export const Sidebar = () => {
    return <div
        className="sidebar"
    >
        <span>I miss sidebars.</span>
        <span>:3</span>
        <div
            className="sidebar-icon"
        >
            <FontAwesomeIcon icon={ faBars } />
        </div>
    </div>;
};
