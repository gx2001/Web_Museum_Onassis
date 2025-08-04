import {BrowserRouter, Route, Routes} from 'react-router-dom';
import HomePage from './components/pages/HomePage.jsx';
import About from './components/pages/AboutPage.jsx';
import FloorComponent from "./components/museum/floors/FloorComponent.jsx";
import NavBar from "./components/navbar/NavBar.jsx";
import OnasisChatbot from "./components/chatbot/OnasisChatbot.js";
import {ArtifactProvider} from "./components/museum/provider/ArtifactProvider.jsx";
import ArtefactComponent from "./components/museum/artefacts/ArtefactComponent.jsx";
import ArtefactListComponent from "./components/museum/artefacts/ArtefactListComponent.jsx";

export default function App() {
    return (
        <BrowserRouter>
            <ArtifactProvider>
                <Routes>
                    <Route index element={<HomePage/>}/>
                    <Route path="/homepage" element={<HomePage/>}/>
                    <Route path="/about" element={<About/>}/>
                    <Route path="/artefacts" element={<ArtefactListComponent/>}/>
                    <Route path="/artefacts/:id" element={<ArtefactComponent/>}/>
                    <Route path="/floors/:id" element={<FloorComponent/>}/>
                </Routes>
                <OnasisChatbot/>
                <NavBar/>
            </ArtifactProvider>
        </BrowserRouter>
    )
}