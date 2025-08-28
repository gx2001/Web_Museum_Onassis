import React, {useState, useEffect} from 'react';
import {Link} from "react-router-dom";
import ArtefactPreviewComponent from "../artefacts/ArtefactPreviewComponent.jsx";
import {getMediaByUrl} from "../../../api/api.js";
import {createPortal} from "react-dom";

function PointComponent({artefact}) {
    const [showPreview, setShowPreview] = useState(false);
    const [imageSrc, setImageSrc] = useState(null);
    const top = document.getElementsByClassName('floor')[0]

    useEffect(() => {
        const fetchImage = async () => {
            if (artefact?.attributes?.thumbnail?.data?.attributes?.url) {
                try {
                    const blob = await getMediaByUrl(artefact.attributes.thumbnail.data.attributes.url);
                    const objectUrl = URL.createObjectURL(blob);
                    setImageSrc(objectUrl);
                } catch (error) {
                    console.error('Error fetching image:', error);
                }
            }
        };

        fetchImage();

        // Cleanup object URL when component unmounts
        return () => {
            if (imageSrc) {
                URL.revokeObjectURL(imageSrc);
            }
        };
    }, [artefact?.attributes?.thumbnail?.data?.attributes?.url]);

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
                    {!imageSrc ? (
                        <svg
                            width="40"
                            height="40"
                            className="w-[40px] h-[40px] rounded-full border-2 shadow animate-pulse"
                            style={{borderColor: artefact?.attributes?.tags?.data?.[0]?.attributes?.color}}
                            aria-label="empty thumbnail"
                        >
                        </svg>
                    ) : (
                        <img
                            src={imageSrc}
                            className={`w-[40px] h-[40px] object-cover rounded-full border-2 shadow transition-opacity duration-300 opacity-100`}
                            style={{borderColor: artefact?.attributes?.tags?.data?.[0]?.attributes?.color}}
                            alt="thumbnail"
                        />
                    )}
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
