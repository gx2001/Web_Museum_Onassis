import React from 'react';
import {useParams} from "react-router-dom";
import {useArtifacts} from "../provider/ArtifactProvider.jsx";
import TagComponent from "../tags/TagComponent.jsx";
import ArtefactMediaComponent from "./ArtefactMediaComponent.jsx";
import {Skeleton} from "@mui/material";

function ArtefactComponent() {
    const {id} = useParams()
    const {artefacts, language} = useArtifacts()
    const artefact = artefacts.find(artefact => artefact.id === Number(id))

    return (
        <div className="flex flex-col h-screen p-5 overflow-hidden">
            <h1 className="text-3xl font-bold text-gray-800 text-center mb-4 flex-shrink-0">
                {artefact.attributes.title[language]}
            </h1>
            <div className="flex flex-1 min-h-0 pt-0">
                <div className="w-1/2 pr-5">
                    <div className="h-7/8 overflow-y-auto text-gray-600 text-lg break-words p-5 border rounded">
                        <div dangerouslySetInnerHTML={{__html: artefact.attributes.description[language]}}/>
                    </div>
                </div>
                <div className="w-1/2">
                    <ArtefactMediaComponent artefact={artefact}/>
                </div>
            </div>
        </div>
    )
}

export default ArtefactComponent;