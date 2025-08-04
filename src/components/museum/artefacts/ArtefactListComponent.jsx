import React from 'react';
import {useArtifacts} from "../provider/ArtifactProvider.jsx";
import {getMediaPath} from "../../../api/api.js";
import {Link} from "react-router-dom";

function ArtefactListComponent() {
    const context = useArtifacts();
    const artefacts = context.artefacts;

    return (
        <div>
            <ul className="flex flex-wrap list-none p-0 m-0">
                {artefacts.map((artefact, idx) => (
                    <li
                        key={artefact.id || idx}
                        className="flex flex-col items-center justify-center bg-white border border-gray-200 rounded-lg shadow m-2 p-4 w-[23%] max-w-[23%] flex-1"
                        style={{flexBasis: '23%'}}
                    >
                        <Link to={`/artefacts/${artefact.id}`}>
                            <img
                                src={getMediaPath(artefact.attributes.thumbnail.data.attributes.url)}
                                alt=""
                                className="w-full rounded object-cover"
                            />
                        </Link>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default ArtefactListComponent;