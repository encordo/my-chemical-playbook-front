// router.jsx
import { createBrowserRouter } from 'react-router';
import Root from './pages/Root';
import ErrorPage from './pages/ErrorPage';
import LandingPage from './pages/LandingPage';
const router = createBrowserRouter([
    {
        path: '/',
        element: <Root />,
        errorElement: <ErrorPage />,
        children: [
            { index: true, element: <LandingPage /> },
            //{ path: 'sobre', element: <Sobre /> },
        ],
    },
]);
export default router;