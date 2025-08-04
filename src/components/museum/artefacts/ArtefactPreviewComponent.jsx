import React from 'react';
import {getMediaPath} from "../../../api/api.js";

function ArtefactPreviewComponent({artefact}) {
    return (
        <div className="bg-white rounded shadow-2xl flex flex-col items-center">
            <img
                src={getMediaPath(artefact.attributes.thumbnail.data.attributes.url)}
                alt=""
                className="rounded object-cover"
            />
        </div>
    );
}

export default ArtefactPreviewComponent;