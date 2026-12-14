// router.jsx
import { createBrowserRouter } from 'react-router';
import Root from './pages/Root';
import ErrorPage from './pages/ErrorPage';
import LandingPage from './pages/LandingPage';
import Register from './pages/Register';
import Login from './pages/Login';
import ListExperiments from './pages/ListExperiments';
import ExperimentPage from './pages/ExperimentPage';
import Profile from './pages/Profile';
import NewExperimentForm from './pages/NewExperimentForm';

const router = createBrowserRouter([
    {
        path: '/',
        element: <Root />,
        errorElement: <ErrorPage />,
        children: [
            { index: true, element: <LandingPage /> },
            { path: 'register', element: <Register /> },
            { path: 'login', element: <Login /> },
            { path: 'list', element: <ListExperiments /> },
            { path: 'experiment/:id', element: <ExperimentPage />, errorElement: <ErrorPage />},
            { path: 'profile', element: <Profile/>},
            { path: 'experiment/new', element: <NewExperimentForm />}
        ],
    }
]);
export default router;