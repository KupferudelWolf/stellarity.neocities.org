import { Link } from '@/parts/link.component';
import './style.css';

export default {
    title: 'Home',
    className: 'home',
    Component () {
        return <>
            <h1>Home</h1>
            <p>awoo</p>
            <div>
                <Link href="/about">About</Link>
            </div>
            <div>
                <Link href="/ewgregwe">Broken link</Link>
            </div>
            <div>
                <Link href="#">Empty link</Link>
            </div>
        </>;
    },
} satisfies Page;
