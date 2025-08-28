import React from 'react';
import BubbleButton from "./BubbleButton.jsx";
import floorIcon from '../../assets/svg_icons/floor_view.svg';
import home from '../../assets/svg_icons/info-borderless-svgrepo-com.svg';
import globe from '../../assets/svg_icons/globe-2-svgrepo-com.svg';
import {useArtifacts} from "../museum/provider/ArtifactProvider.jsx";
import {NavLink, useLocation} from "react-router-dom";
import artPiece from '../../assets/svg_icons/painting-1-svgrepo-com.svg'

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
                icon={home}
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
                icon={artPiece}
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