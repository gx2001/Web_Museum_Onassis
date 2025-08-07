import React from 'react';
import {useParams} from "react-router-dom";
import {useArtifacts} from "../provider/ArtifactProvider.jsx";
import TagComponent from "../tags/TagComponent.jsx";
import ArtefactMediaComponent from "./ArtefactMediaComponent.jsx";

function ArtefactComponent() {
    const {id} = useParams()
    const {artefacts, language} = useArtifacts()
    const artefact = artefacts.find(artefact => artefact.id === Number(id))

    return (
        <div className="flex flex-col h-screen max-h-screen p-5">
            <h1 className="text-3xl font-bold text-gray-800 text-center mb-4">
                {artefact.attributes.title[language]}
            </h1>
            <div className="flex">
                <div className="text-gray-600 text-lg break-words pr-4">
                    <div dangerouslySetInnerHTML={{__html: artefact.attributes.description[language]}}/>
                </div>
                <div>
                    <ArtefactMediaComponent artefact={artefact}/>
                </div>
            </div>
        </div>
    )
}

export default ArtefactComponent;