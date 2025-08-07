import React from 'react';
import {useArtifacts} from "../provider/ArtifactProvider.jsx";

function TagComponent({tag, children}) {
    const {language} = useArtifacts()
    return (
        <div
            className="inline-flex gap-2 items-center px-3 py-1 mr-2 mb-2 rounded-full text-white text-sm font-semibold shadow"
            style={{backgroundColor: tag.attributes.color}}
            key={tag.id}
        >
            <span>{tag.attributes.title[language]}</span>
            {children}
        </div>
    );
}

export default TagComponent;