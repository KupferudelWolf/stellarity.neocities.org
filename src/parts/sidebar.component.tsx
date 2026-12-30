import { faBars } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from './font-awesome-icon.component';
import { Webring } from './webring.component';

export const Sidebar = () => {
    return <div className="
        fixed flex h-full w-[20cqw] translate-x-[calc(3rem-100%)] flex-col
        bg-neutral-30 p-4 pr-16 transition-transform duration-500 ease-in-out
        will-change-transform
        [&:hover,&:has(*:focus)]:translate-x-0
    ">
        <div className="fixed top-0 right-0 h-full w-12 bg-neutral-20">
            <div
                className="flex size-12 flex-center"
                tabIndex={ 0 }
            >
                <FontAwesomeIcon
                    icon={ faBars }
                    className="size-6"
                />
            </div>
        </div>
        <p>I miss sidebars.</p>
        <div className="flex-100" />
        <div className="flex w-full flex-center">
            <Webring />
        </div>
        <p className="w-full pt-6 text-center text-xs">
            No LLM &ldquo;assistance&rdquo; was used in any part of this website.
        </p>
    </div>;
};
