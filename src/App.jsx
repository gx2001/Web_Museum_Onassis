import {createBrowserRouter, RouterProvider} from 'react-router-dom';
import RootLayout from './pages/MainPage.jsx';
import HomePage from './components/pages/HomePage.jsx';
import About from './components/pages/AboutPage.jsx';
import Artifacts from './components/pages/ArtefactsCollectionPage.jsx';
import OnasisChatbot from "./components/chatbot/OnasisChatbot.js";
import LibraryFloor from "./components/museum/navigation-map/floors/LibraryFloor.jsx";
import OfficeFloor from "./components/museum/navigation-map/floors/OfficeFloor.jsx";
import FloorComponent from "./components/museum/floors/FloorComponent.jsx";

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
                {path: '/office', element: <OfficeFloor/>},
                {path: '/library', element: <LibraryFloor/>},
                {path: '/floors/:id', element: <FloorComponent/>},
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