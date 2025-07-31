import {Outlet} from "react-router-dom";
import NavBar from "./NavBar.jsx";
import {useState} from "react";
import {ArtifactProvider} from '../components/museum/provider/ArtifactProvider.jsx';

export default function RootLayout() {

    const [language, setLanguage] = useState('en');
    const toggleLanguage = () => setLanguage(l => (l === 'en' ? 'gr' : 'en'));

    return (
        <ArtifactProvider language={language}>
            <div>
                <NavBar language={language} toggleLanguage={toggleLanguage}/>
                <Outlet context={{language, toggleLanguage}}/>
            </div>
        </ArtifactProvider>
    )
}