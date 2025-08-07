import {NavLink} from "react-router-dom";
                    import artefactsIcon from '../../assets/svg_icons/list_icon.svg';
                    import languageIcon from '../../assets/svg_icons/lang_icon.svg';
                    import infoIcon from '../../assets/svg_icons/info_icon.svg';
                    import floorIcon from '../../assets/svg_icons/floor_icon.svg'
                    import {useArtifacts} from "../museum/provider/ArtifactProvider.jsx";

                    export default function NavBar() {
                        const {maps, language, setLanguage} = useArtifacts()

                        return (
                            <nav className="fixed bottom-0 left-0 right-0 w-full bg-white shadow-lg z-50 rounded-t-xl border-2">
                                <ul className="flex justify-around items-center py-2 m-0">
                                    <li>
                                        <NavLink to="/"
                                                 className="flex flex-col items-center text-gray-700 hover:text-yellow-700 px-2 py-1 rounded transition-colors">
                                            <img src={floorIcon} className="nav-icon w-4 h-4 mb-1" alt=""/>
                                            {language === 'en' ? 'Home' : 'Αρχική'}
                                        </NavLink>
                                    </li>
                                    {maps.map(floor => (
                                        <li key={floor.id}>
                                            <NavLink
                                                to={`/floors/${floor.id}`}
                                                className={({isActive}) => `flex flex-col items-center px-2 py-1 rounded transition-colors ${isActive ? 'bg-yellow-500 text-white font-bold' : 'text-gray-700 hover:text-yellow-700'}`}
                                            >
                                                <img src={floorIcon} className="nav-icon w-4 h-4 mb-1" alt=""/>
                                                {floor.attributes.title[language]}
                                            </NavLink>
                                        </li>
                                    ))}
                                    <li>
                                        <NavLink
                                            to="/artefacts"
                                            className={({isActive}) => `flex flex-col items-center px-2 py-1 rounded transition-colors ${isActive ? 'bg-yellow-500 text-white font-bold' : 'text-gray-700 hover:text-yellow-700'}`}
                                        >
                                            <img src={artefactsIcon} className="nav-icon w-4 h-4 mb-1" alt="Artefacts"/>
                                            {language === 'en' ? 'Artefacts' : 'Εκθέματα'}
                                        </NavLink>
                                    </li>
                                    <li>
                                        <button
                                            onClick={() => setLanguage(language === 'en' ? 'gr' : 'en')}
                                            className="flex flex-col items-center px-2 py-1 rounded transition-colors text-gray-700 hover:text-yellow-700"
                                        >
                                            <img src={languageIcon} className="nav-icon w-4 h-4 mb-1" alt="Language"/>
                                            <p className={'uppercase'}>
                                                {language}
                                            </p>
                                        </button>
                                    </li>
                                    <li>
                                        <NavLink
                                            to="/about"
                                            className={({isActive}) => `flex flex-col items-center px-2 py-1 rounded transition-colors ${isActive ? 'bg-yellow-500 text-white font-bold' : 'text-gray-700 hover:text-yellow-700'}`}
                                        >
                                            <img src={infoIcon} className="nav-icon w-4 h-4 mb-1" alt="Information"/>
                                            {language === 'en' ? 'Info' : 'Πληροφορίες'}
                                        </NavLink>
                                    </li>
                                </ul>
                            </nav>
                        )
                    }