import {BrowserRouter, Route, Routes} from 'react-router-dom';
import FloorComponent from "./components/museum/floors/FloorComponent.jsx";
import NavBar from "./components/navbar/NavBar.jsx";
import OnasisChatbot from "./components/chatbot/OnasisChatbot.js";
import {ArtifactProvider} from "./components/museum/provider/ArtifactProvider.jsx";
import ArtefactComponent from "./components/museum/artefacts/ArtefactComponent.jsx";
import ArtefactListComponent from "./components/museum/artefacts/ArtefactListComponent.jsx";
import AboutPage from "./components/museum/views/AboutPage.jsx";
import HomePage from "./components/museum/views/HomePage.jsx";
import InactivityHandler from "./handlers/InactivityHandler.js";
import BubbleButtonNavBar from "./components/navbar/BubbleButtonNavBar.jsx";

export default function App() {
    return (
        <BrowserRouter>
            <InactivityHandler/>
            <ArtifactProvider>
                <Routes>
                    <Route index element={<HomePage/>}/>
                    <Route path="/about" element={<AboutPage/>}/>
                    <Route path="/artefacts" element={<ArtefactListComponent/>}/>
                    <Route path="/artefacts/:id" element={<ArtefactComponent/>}/>
                    <Route path="/floors/:id" element={<FloorComponent/>}/>
                </Routes>
            </ArtifactProvider>
            <BubbleButtonNavBar/>
        </BrowserRouter>
    )
}