import React from 'react';
import {getMediaPath} from "../../../api/api.js";
import {BsArrowLeft, BsArrowRight} from "react-icons/bs";
import {ReactImageTurntable} from "react-image-turntable";
import {FaChevronLeft, FaChevronRight} from "react-icons/fa";

function ArtefactMediaComponent({artefact}) {
    const [slideIndex, setSlideIndex] = React.useState(0);
    const medias = artefact.attributes.medias?.data || [];
    const thumbnailUrl = artefact.attributes.thumbnail?.data?.attributes?.url;

    return (
        <div className="flex h-4/5 ">
            <button
                className={`cursor-pointer text-4xl bg-gradient-to-r from-gray-300/80 to-gray-100/60`}
                onClick={() => setSlideIndex(prevState => (prevState - 1 + medias.length) % medias.length)}
            >
                {medias.length > 1 && <FaChevronLeft/>}
            </button>
            {medias[slideIndex]?.attributes.type === 'spin-image' ? (
                <ReactImageTurntable
                    images={medias[slideIndex].attributes.files.data.map(file => getMediaPath(file.attributes.url))}
                    autoRotate={{disabled: false, interval: 50}}
                />
            ) : (
                <img
                    src={getMediaPath(
                        medias[slideIndex]?.attributes.files?.data?.[0]?.attributes?.url || thumbnailUrl
                    )}
                    alt=""
                />
            )}
            <button
                className={`cursor-pointer text-4xl bg-gradient-to-l from-gray-300/80 to-gray-100/60`}
                onClick={() => setSlideIndex(prevState => (prevState + 1) % medias.length)}
            >
                {medias.length > 1 && <FaChevronRight/>}
            </button>
        </div>
    );
}

export default ArtefactMediaComponent;