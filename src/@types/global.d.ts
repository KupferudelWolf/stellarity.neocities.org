import 'jsx-dom';

declare global {
    interface Page {
        Component: () => JSX.Element;
        cleanup?: () => void;
    }
}
