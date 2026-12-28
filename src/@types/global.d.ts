import 'jsx-dom';

declare global {
    interface Page {
        title: string;
        className: string;
        Component: () => JSX.Element;
        cleanup?: () => void;
    }
}
