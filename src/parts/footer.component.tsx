import STELLA_PEEKING from '@/assets/images/stella-peeking.png';
import { Link } from './link.component';

export const Footer = () => {
    return <Link
        className="
            fixed right-[1.5cqw] bottom-0 z-1000 h-[8cqh] translate-y-0
            transition-transform duration-500 ease-out will-change-transform
            [&:not(:hover):not(:focus)]:translate-y-[2cqh]
        "
        href="/"
    >
        <img className="h-full" src={ STELLA_PEEKING } />
    </Link>;
};
