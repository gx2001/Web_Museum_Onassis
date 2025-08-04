import React, {useState} from 'react';
import {getMediaPath} from "../../../api/api.js";
import {Link} from "react-router-dom";
import ArtefactPreviewComponent from "../artefacts/ArtefactPreviewComponent.jsx";

function PointComponent({artefact}) {
    const [showPreview, setShowPreview] = useState(false);

    return (
        <Link to={`/artefacts/${artefact?.id}`}
              onMouseEnter={() => setShowPreview(true)}
              onMouseLeave={() => setShowPreview(false)}
        >
            <svg
                key={`artefact-${artefact.id}`}
            >
                <circle
                    cx={artefact.attributes.point.x}
                    cy={artefact.attributes.point.y}
                    r="20"
                    fill={artefact.attributes.tags?.data[0]?.attributes.color || 'black'}
                    strokeWidth="3"
                />
                <image
                    href={getMediaPath(artefact?.attributes.thumbnail.data.attributes.url)}
                    y={artefact.attributes.point.y - 12}
                    x={artefact.attributes.point.x - 12}
                    width="24"
                    height="24"
                />
            </svg>
            {showPreview && (
                <g>
                    <foreignObject
                        x={artefact.attributes.point.x + 20}
                        y={artefact.attributes.point.y - 60}
                        width={'200'}
                        height={'600'}
                    >
                        <ArtefactPreviewComponent artefact={artefact}/>
                    </foreignObject>
                </g>
            )}
        </Link>
    );
}

export default PointComponent;