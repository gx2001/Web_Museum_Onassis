import React from 'react';
import {useParams} from "react-router-dom";
import {useArtifacts} from "../provider/ArtifactProvider.jsx";
import TagComponent from "../tags/TagComponent.jsx";
import ArtefactMediaComponent from "./ArtefactMediaComponent.jsx";

function ArtefactComponent() {
    const {id} = useParams()
    const context = useArtifacts()
    const artefact = context.artefacts.find(artefact => artefact.id === Number(id))

    return (
        <div className="flex flex-col m-5 p-5 pb-30">
            <div>
                <h1 className="text-3xl font-bold mb-4 text-gray-800">{artefact.attributes.title.gr}</h1>
            </div>
            <div className="flex flex-row">
                <div className="w-1/2">
                    <div
                        className="text-gray-600 text-lg break-words"
                        dangerouslySetInnerHTML={{__html: artefact.attributes.description.gr}}
                    />
                    <div className={'mt-10'}>
                        {artefact.attributes.tags.data.map((tag) => (
                            <TagComponent tag={tag}/>
                        ))}
                    </div>
                </div>
                <div className="w-1/2 flex justify-center m-5 p-5">
                    <ArtefactMediaComponent artefact={artefact}/>
                </div>
            </div>
        </div>
    )
}

export default ArtefactComponent;