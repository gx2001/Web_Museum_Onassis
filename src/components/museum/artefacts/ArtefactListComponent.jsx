import React from 'react';
import {useArtifacts} from "../provider/ArtifactProvider.jsx";
import {getMediaPath} from "../../../api/api.js";
import {Link} from "react-router-dom";
import TagComponent from "../tags/TagComponent.jsx";

function ArtefactListComponent() {
    const {appliedFilters, availableFilters, filteredArtefacts, setAppliedFilters, language} = useArtifacts();
    const artefacts = filteredArtefacts()

    const {tags} = availableFilters;
    return (
        <div>
            <ul className={'flex justify-center m-5 p-5 flex-wrap gap-3'}>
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
                        <li key={`tag-filter-${tag.id}`}>
                            <button
                                onClick={handleClick}
                                className={` rounded-full transition-all duration-300 transform`}
                            >
                                <TagComponent tag={tag} active={isActive}/>
                            </button>
                        </li>
                    );
                })}
            </ul>
            <ul className="flex flex-wrap justify-center">
                {artefacts?.map((artefact) => (
                    <Link to={`/artefacts/${artefact.id}`}
                          key={artefact.id}
                          className="flex flex-col items-center justify-center rounded-lg m-4
                                                     hover:scale-120 hover:bg-opacity-1 hover:text-orange-400 transition-all duration-500 ease-in-out drop-shadow-2xl"
                          style={{
                              flexBasis: '14%',
                              backgroundImage: 'url("https://www.transparenttextures.com/patterns/bedge-grunge.png")',
                              backgroundRepeat: 'repeat',
                              backgroundSize: 'cover',
                          }}>
                        <li>
                            <img
                                src={getMediaPath(artefact.attributes.thumbnail.data.attributes.url)}
                                alt=""
                                className="w-full h-2/3 rounded object-cover object-center aspect-square"
                            />
                            <div className="h-1/3 content-center text-center mt-2 text-l">
                                <hr/>
                                {artefact.attributes.title[language]}
                            </div>
                        </li>
                    </Link>
                ))}
            </ul>
        </div>
    );
}

export default ArtefactListComponent;