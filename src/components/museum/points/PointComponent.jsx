import React, {useState} from 'react';
import {Link} from "react-router-dom";
import ArtefactPreviewComponent from "../artefacts/ArtefactPreviewComponent.jsx";
import {getMediaPath} from "../../../api/api.js";

import {createPortal} from "react-dom";

function PointComponent({artefact}) {
    const [showPreview, setShowPreview] = useState(false);
    console.log(artefact?.mediaFiles);
    const top = document.getElementsByClassName('floor')[0]

    return (
        <svg
            onClick={() => setShowPreview(true)}
            onMouseLeave={() => setShowPreview(false)}
            className={'cursor-pointer'}
        >
            <svg
                key={`artefact-${artefact.id}`}
            >
                <foreignObject
                    x={artefact.attributes.point.x - 20}
                    y={artefact.attributes.point.y - 20}
                    width="40"
                    height="40"
                >
                    <img
                        src={getMediaPath(artefact?.attributes.thumbnail.data.attributes.url)}
                        className="w-[40px] h-[40px] object-cover rounded-full border-2 shadow"
                        style={{borderColor: artefact?.attributes?.tags?.data[0]?.attributes.color}}
                        alt="thumbnail"
                    />
                </foreignObject>
            </svg>
            {top && createPortal(
                <g className={`transition-opacity duration-300 ${showPreview ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
                    <foreignObject
                        x={artefact.attributes.point.x - 100}
                        y={artefact.attributes.point.y - 100}
                        width={200}
                        height={600}
                    >
                        <Link to={`/artefacts/${artefact?.id}`}>
                            <ArtefactPreviewComponent artefact={artefact}/>
                        </Link>
                    </foreignObject>
                </g>,
                top
            )}
        </svg>
    );
}

export default PointComponent;