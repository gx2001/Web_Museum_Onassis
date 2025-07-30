import {createBrowserRouter, RouterProvider} from 'react-router-dom';
import RootLayout from './pages/RootLayaout.jsx';
import HomePage from './components/pages/HomePage.jsx';
import About from './components/pages/AboutPage.jsx';
import Artifacts from './components/pages/ArtefactsCollectionPage.jsx';
import Areas from './components/pages/LibraryFloorPage.jsx';
import OfficeFloor from './components/pages/OfficeFloorPage.jsx';
import OnasisChatbot from "./components/chatbot/OnasisChatbot.js";

export default function App() {
    const router = createBrowserRouter([
        {
            path: '/',
            element: <RootLayout/>,
            children: [
                {path: '/', element: <HomePage/>},
                {path: '/homepage', element: <HomePage/>},
                {path: '/about', element: <About/>},
                {path: '/artifacts', element: <Artifacts/>},
                {path: 'artifacts/:artifactId', element: <Artifacts/>},
                {path: '/office_floor', element: <OfficeFloor/>},
                {path: '/library_floor', element: <Areas/>}
            ]
        }
    ])

    return (
        <div>
            <OnasisChatbot/>
            <RouterProvider router={router}/>
        </div>
    )
}