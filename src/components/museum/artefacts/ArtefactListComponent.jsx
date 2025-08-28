import React from 'react';
import {useArtifacts} from "../provider/ArtifactProvider.jsx";
import TagComponent from "../tags/TagComponent.jsx";
import ArtefactCardComponent from "./ArtefactCardComponent.jsx";

function ArtefactListComponent() {
    const {appliedFilters, availableFilters, filteredArtefacts, setAppliedFilters, language} = useArtifacts();
    const artefacts = filteredArtefacts()

    const {tags} = availableFilters;
    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-stone-100">
            <div className="bg-white shadow-sm border-b sticky top-0 z-10">
                <div className="max-w-7xl mx-auto px-6 py-6">
                    <h1 className="text-3xl font-bold text-gray-900 text-center mb-6">
                        {language === 'gr' ? 'Συλλογή Εκθεμάτων' : 'Artefact Gallery'}
                    </h1>
                    <div className="flex flex-wrap justify-center gap-1">
                        {tags.map(tag => {
                            const isActive = appliedFilters?.tags?.includes(tag.id);
                            const handleClick = () => {
                                const prevTags = appliedFilters?.tags || [];
                                const newTags = isActive
                                    ? prevTags.filter(id => id !== tag.id)
                                    : [...prevTags, tag.id];
                                setAppliedFilters({
                                    ...(appliedFilters),
                                    tags: newTags
                                });
                            };
                            return (
                                <button
                                    key={`tag-filter-${tag.id}`}
                                    onClick={handleClick}
                                    className="transform transition-all duration-200 hover:scale-105 focus:outline-none"
                                >
                                    <TagComponent tag={tag} active={isActive}/>
                                </button>
                            );
                        })}
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-6 py-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                    {artefacts?.map((artefact) => (
                        <ArtefactCardComponent artefact={artefact}/>
                    ))}
                </div>

                {artefacts?.length === 0 && (
                    <div className="text-center py-16">
                        <div className="text-gray-400 text-lg mb-4">
                            {language === 'gr' ? 'Δεν βρέθηκαν εκθέματα' : 'No artefacts found'}
                        </div>
                        <p className="text-gray-500">
                            {language === 'gr'
                                ? 'Δοκιμάστε να αλλάξετε τα φίλτρα για να δείτε περισσότερα αποτελέσματα.'
                                : 'Try adjusting your filters to see more results.'}
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
}

export default ArtefactListComponent;