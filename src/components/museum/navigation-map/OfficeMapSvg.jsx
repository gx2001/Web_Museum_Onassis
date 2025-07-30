import './styles/office-map-view.css';

export default function OfficeMapSvg({
    svgDimensions, 
    handleSvgClick, 
    svgContent, 
    artifacts = [],
}) {
    const viewBox = `0 0 ${svgDimensions.width} ${svgDimensions.height}`;
        
    //Sort Artefacts by order attribute //
    function sortPointsByOrder(artifacts) {
        return artifacts.slice().sort((a, b) => {
            const orderA = a.point?.order ?? Infinity;
            const orderB = b.point?.order ?? Infinity;
            return orderA - orderB;
        });    
    }

    const sortedArtifacts = sortPointsByOrder(artifacts);

    if (!svgContent) {
        return <div>Loading map...</div>;
    }

    return (
        <div className="office-map-container">
            <svg
                viewBox={viewBox}
                className="office-map-svg"
                style={{ cursor: 'default' }}
            >
                <g 
                    dangerouslySetInnerHTML={{ __html: svgContent }} 
                    style={{ pointerEvents: 'none' }}
                />

                {sortedArtifacts.map((artifact, index) => {
                    const tagColors = {
                        'ARTWORKS': '#1E90FF',      // Blue for artworks
                        'ΕΡΓΑ ΤΕΧΝΗΣ': '#1E90FF',   // Blue for artworks (Greek)
                        'HISTORICAL BOOKS AND ARCHIVES': '#000000',    // Black for historical books
                        'ΙΣΤΟΡΙΚΑ ΒΙΒΛΙΑ ΚΑΙ ΑΡΧΕΙΑ': '#000000',        // Black for historical books (Greek)
                        'ARCHITECTURAL ELEMENTS': '#20B2AA',     // Dark turquoise for architectural elements
                        'ΑΡΧΙΤΕΚΤΟΝΙΚΑ ΣΤΟΙΧΕΙΑ': '#20B2AA'        // Dark turquoise for architectural elements (Greek)
                    };
                
                    const tagTitle = artifact.tagsTitle || '';
                
                    let circleColor;
                    if (tagTitle && tagColors[tagTitle]) {
                        circleColor = tagColors[tagTitle];
                    } else {
                        // Same fallback colors as LibraryMapSvg
                        const fallbackColors = ['#1E90FF', '#000000', '#00A86B'];
                        circleColor = fallbackColors[artifact.id % fallbackColors.length];
                    }

                    return artifact.point && (
                        <g key={`artifact-${artifact.id}`} style={{ cursor: 'pointer' }}>
                            <circle
                                cx={artifact.point.x}
                                cy={artifact.point.y}
                                r="20" // Same radius as LibraryMapSvg
                                fill="white" // Same white fill as LibraryMapSvg
                                stroke={circleColor} // Dynamic color based on tag
                                strokeWidth="3"
                                style={{
                                    cursor: 'pointer',
                                    filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.3))'
                                }}
                                onClick={(e) => {
                                    e.stopPropagation();
                                    handleSvgClick(artifact);
                                }}
                            />
                            <text
                                x={artifact.point.x}
                                y={artifact.point.y + 4}
                                textAnchor="middle"
                                fill="black" 
                                fontSize="20" 
                                fontWeight="bold"
                                style={{ 
                                    pointerEvents: 'none', 
                                    userSelect: 'none' 
                                }}
                            >
                                {index + 1}
                            </text>
                        </g>
                    )
                })}
            </svg>
        </div>
    );
}