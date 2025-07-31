export default function MapSvg({
                                   svgDimensions,
                                   handleSvgClick,
                                   svgContent,
                                   svgUrl,
                                   mapRooms = [],
                                   artifacts = [],

                               }) {
    function sortPointsByOrder(artifacts) {
        return artifacts.slice().sort((a, b) => {
            const orderA = a.point?.order ?? Infinity;
            const orderB = b.point?.order ?? Infinity;
            return orderA - orderB;
        });
    }

    return (
        <svg
            className="museum-svg-image"
            width="100%"
            height="100%"
            style={{
                display: "block",
                width: "100%",
                height: "100%",
                maxHeight: "90vh",
                maxWidth: "100%",
                marginBottom: "180px",
                position: "fixed",
            }}
            onClick={handleSvgClick}
            viewBox={`0 0 ${svgDimensions.width} ${svgDimensions.height}`}
        >
            {svgContent ? (
                <g dangerouslySetInnerHTML={{__html: svgContent}}/>
            ) : svgUrl ? (
                <image href={svgUrl} width={svgDimensions.width} height={svgDimensions.height}/>
            ) : null}

            {Array.isArray(mapRooms) && mapRooms.map((room, index) => (
                room && room.point && room.point.x && room.point.y ? (
                    <g key={`room-${index}`}>
                        <circle
                            cx={room.point.x}
                            cy={room.point.y}
                            r="8"
                            fill="brown"
                            stroke="darkbrown"
                            strokeWidth="2"
                        />
                        <text
                            x={room.point.x}
                            y={room.point.y - 15}
                            textAnchor="middle"
                            fontSize="12"
                            fill="darkbrown"
                        >
                            {room.name}
                        </text>
                    </g>
                ) : null
            ))}

            //TODO color should be returned based on tag id, so that we don't have to specify title in all languages
            {Array.isArray(artifacts) && sortPointsByOrder(artifacts).map((artifact, idx) => {
                const tagColors = {
                    'ARTWORKS': '#1E90FF',      // Blue for artworks
                    'ΕΡΓΑ ΤΕΧΝΗΣ': '#1E90FF',   // Blue for artworks (Greek)
                    'HISTORICAL BOOKS AND ARCHIVES': '#000000',    // Black for sculptures
                    'ΙΣΤΟΡΙΚΑ ΒΙΒΛΙΑ ΚΑΙ ΑΡΧΕΙΑ': '#000000',        // Black for sculptures (Greek)
                    'ARCHITECTURAL ELEMENTS': '#20B2AA',     // Dark green for documents
                    'ΑΡΧΙΤΕΚΤΟΝΙΚΑ ΣΤΟΙΧΕΙΑ': '#20B2AA'        // Dark green for documents (Greek)
                };

                const tagTitle = artifact.tagsTitle || '';

                let circleColor;
                if (tagTitle && tagColors[tagTitle]) {
                    circleColor = tagColors[tagTitle];
                } else {
                    // Just use fallback if no exact match
                    const fallbackColors = ['#1E90FF', '#000000', '#00A86B'];
                    circleColor = fallbackColors[artifact.id % fallbackColors.length];
                }

                return artifact && artifact.point && artifact.point.x && artifact.point.y ? (
                    <g key={`artifact-${artifact.id}`}>
                        <circle
                            cx={artifact.point.x}
                            cy={artifact.point.y}
                            r="16"
                            fill="white"           // Add this line for white fill
                            stroke={circleColor}
                            strokeWidth="3"
                            style={{cursor: 'pointer'}}
                        />
                        <text
                            x={artifact.point.x}
                            y={artifact.point.y + 4}
                            textAnchor="middle"
                            fontSize="15"
                            fill="black"
                            fontWeight="bold"
                            style={{pointerEvents: 'none'}}
                        >
                            {idx + 1}
                        </text>
                    </g>
                ) : null;
            })}


        </svg>

    )
}





