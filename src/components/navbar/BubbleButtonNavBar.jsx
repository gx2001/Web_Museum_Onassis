import React from 'react';
import BubbleButton from "./BubbleButton.jsx";
import floorIcon from '../../assets/svg_icons/floor_view.svg';
import cube from '../../assets/svg_icons/Icon-Cube.svg';
import info from '../../assets/svg_icons/info_icon.svg';
import globe from '../../assets/svg_icons/lang_icon.svg';
import {useArtifacts} from "../museum/provider/ArtifactProvider.jsx";


function BubbleButtonNavBar() {
    const {language, setLanguage} = useArtifacts()
    return (
        <div className={'flex flex-col fixed top-1/2 right-5 z-10000 gap-4 transform -translate-y-1/2 items-center'}>
            <BubbleButton icon={info} targetlink={'/'}/>
            <BubbleButton icon={floorIcon} targetlink={'/floors/1'}/>
            <BubbleButton icon={floorIcon} targetlink={'/floors/2'}/>
            <BubbleButton icon={cube} targetlink={'/artefacts'}/>
            <BubbleButton icon={globe} onClick={(e) => {
                e.preventDefault()
                setLanguage(language === 'en' ? 'gr' : 'en')
            }}>
                <p>{language}</p>
            </BubbleButton>
        </div>
    );
}

export default BubbleButtonNavBar;