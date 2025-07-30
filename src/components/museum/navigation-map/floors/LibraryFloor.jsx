import '../../../styles/components.css'
import '../styles/library-map-view.css'
import { useState } from 'react';
import MapSvg from '../LibraryMapSvg.jsx';
import { useOutletContext } from "react-router-dom";
import { useArtifacts } from '../../fetch-data/ArtifactProvider.jsx';
import SingleArtefactView from '../../views/SingleArtefactView.jsx';
import FilterSvg from '../filters/FilterSvg.jsx';
import Exhibitions from '../filters/Exhibitions.jsx';
import LoadingSpinner from '../../../loading-spinner/LoadingSpinner.jsx';

export default function LibraryArea() {
    const [selectedArtifact, setSelectedArtifact] = useState(null);
    const [selectedTag , setSelectedTag] = useState(null);
    const [selectedExhibition, setSelectedExhibition] = useState(null); 
    const [showTagFilters, setShowTagFilters] = useState(false);
    const [showExhibitionFilters, setShowExhibitionFilters] = useState(false);
    const { language } = useOutletContext();
    const { 
        svgContent, 
        svgUrl, 
        svgDimensions, 
        mapRooms, 
        artifactsCollection, 
        isLoading,
        exhibitions,
        getArtifactsFromExhibition,
        
    } = useArtifacts();



    // Filter artifacts for this specific map (map ID = 1)
    const artifacts = artifactsCollection.filter(artifact => 
        artifact.mapId === 1
    );
    let filteredArtifacts = artifacts;
    
    // Apply tag filter
    if (selectedTag) {
        filteredArtifacts = filteredArtifacts.filter(a => a.tagsTitle === selectedTag);
    }

    // Apply exhibition filter
    if (selectedExhibition) {
        //console.log(' Filtering by exhibition ID:', selectedExhibition);
        const exhibitionArtifacts = getArtifactsFromExhibition(selectedExhibition);
        const exhibitionArtifactIds = exhibitionArtifacts.map(a => parseInt(a.id));
        //console.log(' Exhibition artifact IDs to show:', exhibitionArtifactIds);
        
        filteredArtifacts = filteredArtifacts.filter(a => {
            const isInExhibition = exhibitionArtifactIds.includes(parseInt(a.id));
            return isInExhibition;
        });
    }

    const uniqueTagTitles = (
        Array.isArray(artifacts)
            ? Array.from(
                new Set(
                    artifacts
                        .map(a => a.tagsTitle)
                        .filter(Boolean)
                )
            ).slice(0, 3)
            : []
    );

    function handleSvgClick(event) {
        const svg = event.currentTarget;
        const pt = svg.createSVGPoint();
        pt.x = event.clientX;
        pt.y = event.clientY;
        const svgPoint = pt.matrixTransform(svg.getScreenCTM().inverse());

        const clickedArtifact = artifacts.find(artifact => {
            if (artifact && artifact.point) {
                const distance = Math.sqrt(
                    Math.pow(svgPoint.x - artifact.point.x, 2) +
                    Math.pow(svgPoint.y - artifact.point.y, 2)
                );
                return distance < 25;
            }
            return false;
        });

        if (clickedArtifact) {

            setSelectedArtifact(clickedArtifact);
        }
    }

    function closeArtifactModal() {
        setSelectedArtifact(null);
    }

    return (
        <>
            {isLoading && 
                <div style={{ height: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                    <LoadingSpinner />
                </div>
            
            }
            {!isLoading && !svgContent && !svgUrl && <p className="no-svg-message">No SVG map available.</p>}

            {!isLoading && (svgContent || svgUrl) &&
                <div >
                    <MapSvg
                        svgDimensions={svgDimensions}
                        handleSvgClick={handleSvgClick}
                        svgContent={svgContent}
                        svgUrl={svgUrl}
                        mapRooms={mapRooms}
                        artifacts={filteredArtifacts} 
                        language={language}
                        uniqueTagTitles={uniqueTagTitles}
                    />
                </div>
            }
            <FilterSvg    
                uniqueTagTitles={uniqueTagTitles}
                setSelectedTag={setSelectedTag}
                selectedTag={selectedTag}
                showFilters={showTagFilters}
                setShowFilters={setShowTagFilters}
                onToggle={() => {
                    setShowTagFilters(!showTagFilters);
                    if (!showTagFilters) setShowExhibitionFilters(false); 
                }}
                isVisible={!showExhibitionFilters} 
                language={language}
            />

            <Exhibitions
                exhibitions={exhibitions}
                language={language}
                selectedExhibition={selectedExhibition} 
                setSelectedExhibition={setSelectedExhibition}
                showFilters={showExhibitionFilters}
                setShowFilters={setShowExhibitionFilters}
                onToggle={() => {
                    setShowExhibitionFilters(!showExhibitionFilters);
                    if (!showExhibitionFilters) setShowTagFilters(false); 
                }}
                isVisible={!showTagFilters} 
            />



            {selectedArtifact && (
                <SingleArtefactView
                    artifact={selectedArtifact}
                    onClose={closeArtifactModal}
                    language={language}
                />
            )}

        </>
    )
}