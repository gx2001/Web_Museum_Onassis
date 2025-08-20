import React from 'react';
import {useArtifacts} from "../provider/ArtifactProvider.jsx";

function TagComponent({tag, active, children}) {
    const {language} = useArtifacts()
    return (
        <div
            className={`border shadow-2xl inline-flex gap-2 items-center px-3 py-1 mr-2 mb-2 rounded-full text-sm font-semibold transition-colors duration-300 ${active ? 'text-white' : 'text-black'}`}
            style={{backgroundColor: active ? tag.attributes.color : 'white', transition: 'background-color 0.3s'}}
            key={tag.id}
        >
            <span>{tag.attributes.title[language]}</span>
            {children}
        </div>
    );
}

export default TagComponent;