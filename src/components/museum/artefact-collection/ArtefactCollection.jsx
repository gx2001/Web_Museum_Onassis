import { useState } from 'react';
import { useArtifacts } from '../fetch-data/ArtifactProvider';
import SingleArtefactView from '../views/SingleArtefactView';
import './artefacts-card.css'

export default function ArtifactCollection({ selectedExhibition, showExhibitionFilters }) {
    const { artifactsCollection, getArtifactsFromExhibition } = useArtifacts();
    const [selectedArtifact, setSelectedArtifact] = useState(null);

    const handleCloseModal = () => setSelectedArtifact(null);

    let displayedArtifacts = artifactsCollection;
    if (selectedExhibition) {
        displayedArtifacts = getArtifactsFromExhibition(selectedExhibition);
    }

    return (
        <>
            <div 
                className={` ${showExhibitionFilters ? 'shifted' : ''}`}
                style={{
                    marginRight: showExhibitionFilters ? '300px' : '0px', 
                    width: showExhibitionFilters ? 'calc(100% - 260px)' : '100%', 
                    transition: 'margin-rigth 0.3s ease, width 0.3s ease', 
                    
                }}
            >
                <ul className="artifact-list">
                    {displayedArtifacts.map((artifact) => (
                        <li key={artifact.id}>
                            <button onClick={() => setSelectedArtifact(artifact)}>
                                <div className="artifact-image-container">
                                    {artifact.thumbnail && (
                                        <img
                                            src={artifact.thumbnail}
                                            alt={artifact.title}
                                        />
                                    )}
                                </div>
                                <h2>{artifact.title}</h2>
                            </button>
                        </li>
                    ))}
                </ul>
            </div>

            {selectedArtifact && (
                <SingleArtefactView
                    artifact={selectedArtifact}
                    onClose={handleCloseModal}
                />
            )}
        </>
    );
}