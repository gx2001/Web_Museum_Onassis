import {Outlet} from "react-router-dom";
import MainNavigation from "./MainNavigation.jsx";
import { useState } from "react";
import { ArtifactProvider } from '../components/museum/fetch-data/ArtifactProvider.jsx';

export default function RootLayout(){

    const [language, setLanguage] = useState('en');
    const toggleLanguage = () => setLanguage(l => (l === 'en' ? 'gr' : 'en'));

    return (
        <ArtifactProvider language={language}>
            <div>
                <MainNavigation language={language} toggleLanguage={toggleLanguage} />
                <Outlet context={{ language, toggleLanguage }} />
            </div>
        </ArtifactProvider>
    )
}