import './footer.style.css';
import STELLA_PEEKING from '@/assets/images/stella-peeking.png';
import { Link } from './link.component';

export const Footer = () => {
    // return <div className="footer">
    //     <Webring />
    //     <Link
    //         className="stella-bug"
    //         href="/"
    //     >
    //         <img src={ STELLA_PEEKING } />
    //     </Link>
    // </div>;
    return <Link
        className="stella-bug"
        href="/"
    >
        <img src={ STELLA_PEEKING } />
    </Link>;
};
