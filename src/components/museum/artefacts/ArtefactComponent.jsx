import React from 'react';
import {useParams} from "react-router-dom";
import {useArtifacts} from "../provider/ArtifactProvider.jsx";
import ArtefactMediaComponent from "./ArtefactMediaComponent.jsx";
import TagComponent from "../tags/TagComponent.jsx";

function ArtefactComponent() {
    const {id} = useParams()
    const {artefacts, language} = useArtifacts()
    const artefact = artefacts.find(artefact => artefact.id === Number(id))

    return (
        <div className=" bg-gradient-to-br from-slate-50 to-stone-100 flex flex-col">
            <div className="bg-white shadow-sm border-b flex-shrink-0">
                <div className="max-w-7xl mx-auto px-6 py-2">
                    <h1 className="text-2xl md:text-3xl font-bold text-gray-900 text-center leading-tight">
                        {artefact.attributes.title[language]}
                    </h1>
                    <div className="flex flex-wrap justify-center gap-1 mt-1">
                        {artefact.attributes.tags?.data?.map((tag) => (
                            <TagComponent tag={tag} key={tag.id} active={true}/>
                        ))}
                    </div>
                </div>
            </div>

            <div className="flex-1 max-w-7xl mx-auto px-4 py-2 overflow-hidden">
                <div className="grid lg:grid-cols-2 gap-4 h-full">
                    <div className="flex flex-col h-full">
                        <div className="bg-white rounded-xl shadow-lg p-4 h-full flex flex-col">
                            <h2 className="text-lg font-semibold text-gray-800 mb-2 border-b border-gray-200 pb-2 flex-shrink-0">
                                {language === 'gr' ? 'Περιγραφή' : 'Description'}
                            </h2>
                            <div
                                className="prose prose-sm max-w-none text-gray-700 leading-relaxed overflow-y-auto flex-1 pr-2 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100">
                                {artefact.attributes.description[language] ? (
                                    <div dangerouslySetInnerHTML={{__html: artefact.attributes.description[language]}}/>
                                ) : (
                                    <div className="text-gray-400 italic">
                                        {language === 'gr' ? 'Δεν υπάρχει διαθέσιμη περιγραφή.' : 'No description available.'}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-col h-full">
                        <div className="bg-white rounded-xl shadow-lg p-3 h-full flex flex-col">
                            <h2 className="text-lg font-semibold text-gray-800 mb-2 text-center border-b border-gray-200 pb-2 flex-shrink-0">
                                {language === 'gr' ? 'Συλλογή' : 'Media Gallery'}
                            </h2>
                            <div className="overflow-hidden min-h-0">
                                <ArtefactMediaComponent artefact={artefact}/>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ArtefactComponent;
