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
        <div className={'pb-36'}>
            <ul className={'flex justify-center m-5 p-5'}>
                {tags.map(tag => {
                    const isChecked = appliedFilters?.tags?.includes(tag.id);
                    const handleChange = () => {
                        const prevTags = appliedFilters?.tags || [];
                        const newTags = isChecked
                            ? prevTags.filter(id => id !== tag.id)
                            : [...prevTags, tag.id];
                        setAppliedFilters({
                            ...(appliedFilters),
                            tags: newTags
                        });
                    };
                    return (
                        <li key={`tag-filter-${tag.id}`} className="flex justify-center">
                            <label className="flex items-center cursor-pointer justify-center w-full">
                                <TagComponent tag={tag}/>
                                <input
                                    type="checkbox"
                                    checked={isChecked}
                                    onChange={handleChange}
                                    className="mr-2 accent-blue-600 w-5 h-5 rounded-full border-gray-300 focus:ring-2 focus:ring-blue-400 transition"
                                />
                            </label>
                        </li>
                    );
                })}
            </ul>
            <ul className="flex flex-wrap justify-center">
                {artefacts?.map((artefact) => (
                    <Link to={`/artefacts/${artefact.id}`}
                          key={artefact.id}
                          className="flex flex-col items-center justify-center rounded-lg m-4
                         hover:scale-125 hover:bg-opacity-1 hover:text-orange-400 transition-all duration-500 ease-in-out drop-shadow-2xl"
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