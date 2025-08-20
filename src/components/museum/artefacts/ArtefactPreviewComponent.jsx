import React from 'react';
import {getMediaPath} from "../../../api/api.js";
import {useArtifacts} from "../provider/ArtifactProvider.jsx";

function ArtefactPreviewComponent({artefact}) {
    const {language} = useArtifacts()
    return (
        <div className="rounded shadow-2xl flex flex-col items-center text-2xl text-center bg-gray-200 z-1000">
            <img
                src={getMediaPath(artefact.attributes.thumbnail.data.attributes.url)}
                alt=""
                className="rounded object-cover"
            />
            <p>{artefact.attributes.title[language]}</p>
        </div>
    );
}

export default ArtefactPreviewComponent;