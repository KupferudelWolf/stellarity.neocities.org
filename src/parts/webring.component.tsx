import { faCircleArrowLeft, faCircleArrowRight, faCircleQuestion } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from './font-awesome-icon.component';

const url = 'https://webri.ng/webring/wolfcities/$1?via=https%3A%2F%2Fstellarity.neocities.org%2F';
const url_previous = url.replace( '$1', 'previous' );
const url_random = url.replace( '$1', 'random' );
const url_next = url.replace( '$1', 'next' );

export const Webring = () => {
    return <div className="flex w-40 flex-col gap-1 text-center text-xs">
        <p className="w-full">
            This site is a member of the wolfcities webring.
        </p>
        <div className="flex w-full justify-evenly text-xl">
            <a
                href={ url_previous }
                title="Previous"
            >
                <FontAwesomeIcon icon={ faCircleArrowLeft } />
            </a>
            <a
                href={ url_random }
                title="Random"
            >
                <FontAwesomeIcon icon={ faCircleQuestion } />
            </a>
            <a
                href={ url_next }
                title="Next"
            >
                <FontAwesomeIcon icon={ faCircleArrowRight } />
            </a>
        </div>
    </div>;
};
