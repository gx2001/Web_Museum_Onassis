import {NavLink} from "react-router-dom";
import artefactsIcon from '../../assets/svg_icons/list_icon.svg';
import languageIcon from '../../assets/svg_icons/lang_icon.svg';
import infoIcon from '../../assets/svg_icons/info_icon.svg';
import floorIcon from '../../assets/svg_icons/floor_icon.svg'
import {useArtifacts} from "../museum/provider/ArtifactProvider.jsx";

export default function NavBar({language, toggleLanguage}) {
    const context = useArtifacts();

    return (
        <nav className="fixed bottom-0 left-0 right-0 w-full bg-white shadow-lg z-50 rounded-t-xl">
            <ul className="flex justify-around items-center py-2 m-0">
                <li>
                    <NavLink to="/"
                             className="flex flex-col items-center text-gray-700 hover:text-yellow-700 px-2 py-1 rounded transition-colors">
                        <img src={floorIcon} className="nav-icon w-6 h-6 mb-1" alt=""/>
                        Museum
                    </NavLink>
                </li>
                {context.maps.map(floor => (
                    <li>
                        <NavLink
                            to={`/floors/${floor.id}`}
                            className={({isActive}) => `flex flex-col items-center px-2 py-1 rounded transition-colors ${isActive ? 'bg-yellow-500 text-white font-bold' : 'text-gray-700 hover:text-yellow-700'}`}
                        >
                            <img src={floorIcon} className="nav-icon w-6 h-6 mb-1" alt=""/>
                            {floor.attributes.title.en}
                        </NavLink>
                    </li>
                ))}
                <li>
                    <NavLink
                        to="/artefacts"
                        className={({isActive}) => `flex flex-col items-center px-2 py-1 rounded transition-colors ${isActive ? 'bg-yellow-500 text-white font-bold' : 'text-gray-700 hover:text-yellow-700'}`}
                    >
                        <img src={artefactsIcon} className="nav-icon w-6 h-6 mb-1" alt="Artefacts"/>
                        Artefacts
                    </NavLink>
                </li>
                <li>
                    <button
                        onClick={toggleLanguage}
                        className="flex flex-col items-center px-2 py-1 rounded transition-colors text-gray-700 hover:text-yellow-700"
                    >
                        <img src={languageIcon} className="nav-icon w-6 h-6 mb-1" alt="Language"/>
                        {language === 'en' ? 'GR' : 'EN'}
                    </button>
                </li>
                <li>
                    <NavLink
                        to="/about"
                        className={({isActive}) => `flex flex-col items-center px-2 py-1 rounded transition-colors ${isActive ? 'bg-yellow-500 text-white font-bold' : 'text-gray-700 hover:text-yellow-700'}`}
                    >
                        <img src={infoIcon} className="nav-icon w-6 h-6 mb-1" alt="Information"/>
                        Info
                    </NavLink>
                </li>
            </ul>
        </nav>
    )
}