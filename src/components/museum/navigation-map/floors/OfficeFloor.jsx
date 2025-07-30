import { useArtifacts } from '../../fetch-data/ArtifactProvider.jsx';
import SingleArtefactView from '../../views/SingleArtefactView.jsx';
import { useOutletContext } from 'react-router-dom';
import { useState } from 'react';
import OfficeMapSvg from '../OfficeMapSvg.jsx';
import FilterSvg from '../filters/FilterSvg.jsx';
import Exhibitions from '../filters/Exhibitions.jsx';
import '../../../styles/components.css';
import "../styles/office-map-view.css";
import LoadingSpinner from '../../../loading-spinner/LoadingSpinner.jsx';

//import '../styles/map-view.css';

export default function OfficeArea() {
    const [selectedArtifact, setSelectedArtifact] = useState(null);
    const [selectedTag, setSelectedTag] = useState(null);
    const [selectedExhibition, setSelectedExhibition] = useState(null);
    const [showTagFilters, setShowTagFilters] = useState(false);
    const [showExhibitionFilters, setShowExhibitionFilters] = useState(false);
    
    const { language } = useOutletContext();
    const { 
        svgContent2, 
        svgUrl2, 
        svgDimensions2, 
        mapRooms2, 
        artifactsCollection, 
        isLoading,
        exhibitions,
        getArtifactsFromExhibition,
    } = useArtifacts();

    const handleSvgClick = (artifact) => {
        if (artifact) {
            setSelectedArtifact(artifact);
        }
    };

    const closeArtifactModal = () => {
        setSelectedArtifact(null);
    };

    // Filter artifacts for office floor (map ID = 2)
    const artifacts = artifactsCollection.filter(artifact => 
        artifact.mapId === 2
    );
    
    let filteredArtifacts = artifacts;
    
    if (selectedTag) {
        filteredArtifacts = filteredArtifacts.filter(a => a.tagsTitle === selectedTag);
    }

    if (selectedExhibition) {
        const exhibitionArtifacts = getArtifactsFromExhibition(selectedExhibition);
        const exhibitionArtifactIds = exhibitionArtifacts.map(a => parseInt(a.id));
        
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

    return (
        <>
            {isLoading && 
                <div style={{ height: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                    <LoadingSpinner />
                </div>
            
            }
            {!isLoading && !svgContent2 && !svgUrl2 && 
                <p className="no-svg-message">No office floor map available.</p>
            }

            {!isLoading && (svgContent2 || svgUrl2) && (
                <div >
                    <OfficeMapSvg
                        svgDimensions={svgDimensions2}
                        handleSvgClick={handleSvgClick}
                        svgContent={svgContent2}
                        svgUrl={svgUrl2}
                        mapRooms={mapRooms2}
                        artifacts={filteredArtifacts} 
                        language={language}
                        uniqueTagTitles={uniqueTagTitles}
                    />
                </div>
            )}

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
                language = {language}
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
    );
}