import React from 'react';
import {useArtifacts} from "../provider/ArtifactProvider.jsx";
import {getMediaPath} from "../../../api/api.js";
import {Link} from "react-router-dom";
import TagComponent from "../tags/TagComponent.jsx";

function ArtefactListComponent() {
    const context = useArtifacts();
    const artefacts = context.filteredArtefacts()

    return (
        <div>
            <ul>
                {context.availableFilters.tags.map(tag => {
                    const isChecked = context.appliedFilters?.tags?.includes(tag.id);
                    return (
                        <li key={'tag-filter-' + tag.id}>
                            <label className="flex items-center cursor-pointer">
                                <TagComponent tag={tag}/>
                                <input
                                    type="checkbox"
                                    checked={isChecked}
                                    onChange={() => {
                                        const prevTags = context.appliedFilters?.tags || [];
                                        let newTags;
                                        if (isChecked) {
                                            newTags = prevTags.filter(id => id !== tag.id);
                                        } else {
                                            newTags = [...prevTags, tag.id];
                                        }
                                        context.setAppliedFilters({
                                            ...context.appliedFilters,
                                            tags: newTags
                                        });
                                    }}
                                    className="mr-2"
                                />
                            </label>
                        </li>
                    );
                })}
            </ul>
            <ul className="flex flex-wrap list-none p-0 m-0">
                {artefacts?.map((artefact) => (
                    <Link to={`/artefacts/${artefact.id}`}
                          key={artefact.id}
                          className="flex flex-col items-center justify-center bg-white border border-gray-200 rounded-lg m-2 p-4 w-[23%] max-w-[23%] flex-1
                          hover:scale-125 duration-500 ease-in-out shadow-2xl"
                          style={{flexBasis: '23%'}}>
                        <li>
                            <img
                                src={getMediaPath(artefact.attributes.thumbnail.data.attributes.url)}
                                alt=""
                                className="w-full rounded object-cover"
                            />
                            <p className={'text-center mt-2 text-xl'}>
                                {artefact.attributes.title.gr}
                            </p>
                        </li>
                    </Link>
                ))}
            </ul>
        </div>
    );
}

export default ArtefactListComponent;