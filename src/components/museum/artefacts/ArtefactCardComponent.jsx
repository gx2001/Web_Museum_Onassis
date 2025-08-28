import React from 'react';
import {useNavigate} from 'react-router-dom';
import {getMediaPath} from "../../../api/api.js";
import {useArtifacts} from "../provider/ArtifactProvider.jsx";
import TagComponent from "../tags/TagComponent.jsx";

function ArtefactCardComponent({artefact}) {
    const {language} = useArtifacts();
    const navigate = useNavigate();

    const handleClick = () => {
        navigate(`/artefacts/${artefact.id}`);
    };

    return (
        <div
            onClick={handleClick}
            className="group bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 ease-out transform hover:-translate-y-2 overflow-hidden border border-gray-200/50 hover:border-blue-300/50 cursor-pointer"
        >
            <div className="relative overflow-hidden aspect-square bg-gradient-to-br from-gray-100 to-gray-200">
                <img
                    src={getMediaPath(artefact.attributes.thumbnail?.data?.attributes?.url)}
                    alt={artefact.attributes.title[language]}
                    className="w-full h-full object-cover transition-all duration-700 ease-out group-hover:scale-110"
                    loading="lazy"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                {artefact.attributes.medias?.data?.length > 0 && (
                    <div className="absolute bottom-3 left-3 flex space-x-1">
                        {artefact.attributes.medias.data.slice(0, 3).map((media) => (
                            <div
                                key={media.id}
                                className="w-2 h-2 bg-white/80 rounded-full backdrop-blur-sm"
                            ></div>
                        ))}
                        {artefact.attributes.medias.data.length > 3 && (
                            <div className="text-white/80 text-xs font-medium bg-black/30 px-2 py-1 rounded-full backdrop-blur-sm">
                                +{artefact.attributes.medias.data.length - 3}
                            </div>
                        )}
                    </div>
                )}
            </div>

            <div className="p-5">
                <h3 className="text-lg font-bold text-gray-800 line-clamp-2 leading-tight group-hover:text-blue-600 transition-colors duration-300 mb-3 min-h-[3.5rem]">
                    {artefact.attributes.title[language]}
                </h3>

                <div className="flex flex-wrap gap-1.5 mb-4">
                    {artefact.attributes.tags?.data?.slice(0, 2).map((tag) => (
                        <div key={tag.id} className="transform scale-90 origin-left">
                            <TagComponent tag={tag} active={true} />
                        </div>
                    ))}
                    {artefact.attributes.tags?.data?.length > 2 && (
                        <span className="text-xs text-gray-400 self-center ml-1">
                            +{artefact.attributes.tags.data.length - 2}
                        </span>
                    )}
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                    <span className="text-sm text-gray-500 font-medium">
                        {language === 'gr' ? 'Προβολή' : 'View Details'}
                    </span>
                </div>

            </div>
        </div>
    );
}

export default ArtefactCardComponent;
