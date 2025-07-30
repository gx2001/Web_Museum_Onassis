import { NavLink } from "react-router-dom";
import './MainNavigation.css';
import library_floor from '../assets/assets/svg_icons/floor_icon.svg';
import artefacts_icon from '../assets/assets/svg_icons/list_icon.svg';
import lang_icon from '../assets/assets/svg_icons/lang_icon.svg';
import info_icon from '../assets/assets/svg_icons/info_icon.svg';

export default function MainNavigation({language , toggleLanguage}) {
    return (
        <nav className="bottom-navbar">
            <ul>
                <li>
                    <NavLink to="/" className="logo">Museum</NavLink>
                </li>


                <li>
                    <NavLink 
                        to="/library_floor"
                        className={({ isActive }) => isActive ? "active" : ""}
                    >
                        <img src={library_floor} className="nav-icon" alt="Library Floor" />
                        LIBRARY FLOOR
                    </NavLink>
                </li>
                <li>
                    <NavLink 
                        to="/office_floor"
                        className={({ isActive }) => isActive ? "active" : ""}
                    >
                        <img src={library_floor} className="nav-icon" alt="Office Floor" />
                        OFFICE FLOOR
                    </NavLink>
                </li>
                <li>
                    <NavLink 
                        to="/artifacts"
                        className={({ isActive }) => isActive ? "active" : ""}
                    >
                        <img src={artefacts_icon} className="nav-icon" alt="Artefacts" />
                        ARTEFACTS
                    </NavLink>
                </li>
                <li style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <button
                        onClick={toggleLanguage}
                        className={
                            'nav-button' + (language === 'en' ? '' : '')
                        }
                        style={{
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            justifyContent: 'center',
                            background: 'transparent',
                            border: 'none',
                            padding: 0,
                            cursor: 'pointer',
                            color: language === 'gr' ? '#da7a20' : '#F8F6F0',
                            fontWeight: 500,
                            fontSize: '1rem',
                            fontFamily: 'Crimson Text, serif',
                            textDecoration: 'none',
                            transition: 'all 0.3s ease',
                        }}
                    >
                        <img src={lang_icon} className="nav-icon" alt="Language" />
                        <span style={{ marginTop: 2 }}>{language === 'en' ? 'GR' : 'EN'}</span>
                    </button>
                </li>
                <li>
                    <NavLink 
                        to="/about"
                        className={({ isActive }) => isActive ? "active" : ""}
                    >
                        <img src={info_icon} className="nav-icon" alt="Information" />
                        INFORMATION
                    </NavLink>
                </li>

            </ul>
        </nav>
    )
}