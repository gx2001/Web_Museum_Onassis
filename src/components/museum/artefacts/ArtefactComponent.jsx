import React from 'react';
import {useParams} from "react-router-dom";
import {useArtifacts} from "../provider/ArtifactProvider.jsx";
import {getMediaPath} from "../../../api/api.js";
import TagComponent from "../tags/TagComponent.jsx";

function ArtefactComponent() {
    const {id} = useParams()
    const context = useArtifacts()
    const artefact = context.artefacts.find(artefact => artefact.id === Number(id))

    return (
        <div className={'flex p-5 pb-20 m-5'}>
            <div className="flex flex-col flex-1 w-1/2 gap-8">
                <h1 className="text-3xl font-bold mb-4 text-gray-800">{artefact.attributes.title.gr}</h1>
                <div
                    className="text-gray-600 text-lg break-words"
                    dangerouslySetInnerHTML={{__html: artefact.attributes.description.gr}}
                />
                <div>
                    {artefact.attributes.tags.data.map((tag) => (
                        <TagComponent tag={tag}/>
                    ))}
                </div>
            </div>
            <div className="w-1/2 flex justify-center items-center">
                <img
                    className="object-cover rounded-lg border border-gray-200"
                    src={getMediaPath(artefact.attributes.thumbnail.data.attributes.url)}
                    alt={artefact.attributes.title.gr}
                />
            </div>
        </div>
    )
}

export default ArtefactComponent;