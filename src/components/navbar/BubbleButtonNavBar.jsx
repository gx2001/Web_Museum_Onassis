import React from 'react';
import BubbleButton from "./BubbleButton.jsx";
import floorIcon from '../../assets/svg_icons/floor_view.svg';
import cube from '../../assets/svg_icons/Icon-Cube.svg';
import info from '../../assets/svg_icons/info_icon.svg';
import globe from '../../assets/svg_icons/lang_icon.svg';
import {useArtifacts} from "../museum/provider/ArtifactProvider.jsx";
import {NavLink, useLocation} from "react-router-dom";
import OnasisChatbot from "../chatbot/OnasisChatbot.js";

function BubbleButtonNavBar() {
    const {maps, language, setLanguage} = useArtifacts()
    const location = useLocation()

    const isActive = (path) => {
        if (path === '/') return location.pathname === '/';
        return location.pathname.startsWith(path);
    };

    return (
        <div className={'flex flex-col fixed top-1/2 right-5 z-10000 gap-4 transform -translate-y-1/2 items-center'}>
            <BubbleButton
                icon={info}
                targetlink={'/'}
                className={isActive('/') ? 'bg-blue-300' : ''}
            />
            {maps.map(floor => (
                <BubbleButton
                    icon={floorIcon}
                    targetlink={`/floors/${floor.id}`}
                    className={isActive(`/floors/${floor.id}`) ? 'bg-blue-300' : ''}
                />
            ))}
            <BubbleButton
                icon={cube}
                targetlink={'/artefacts'}
                className={isActive('/artefacts') ? 'bg-blue-300' : ''}
            />
            <BubbleButton icon={globe} onClick={(e) => {
                e.preventDefault()
                setLanguage(language === 'en' ? 'gr' : 'en')
            }}>
                <p>{language.toString().toUpperCase()}</p>
            </BubbleButton>
        </div>
    );
}

export default BubbleButtonNavBar;