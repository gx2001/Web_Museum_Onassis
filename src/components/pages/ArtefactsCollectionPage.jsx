import { useOutletContext } from 'react-router-dom';
import ArtefactCollection from '../museum/artefact-collection/ArtefactCollection.jsx';
import Exhibitions from '../museum/navigation-map/filters/Exhibitions.jsx';
import { useArtifacts } from '../museum/fetch-data/ArtifactProvider.jsx';
import { useState } from 'react';

export default function Artifacts() {
  const { language } = useOutletContext();
  const [selectedExhibition, setSelectedExhibition] = useState(null);
  const [showExhibitionFilters, setShowExhibitionFilters] = useState(false);
  
  const { exhibitions } = useArtifacts();

  return (
    <div>
      <h1 style={{ textAlign: 'center', marginTop: 24 }}>
        {language === 'gr' ? 'Ωνάσειος Βιβλιοθήκη' : 'Onassis Library'}
      </h1>
      
      <Exhibitions
        exhibitions={exhibitions}
        language={language}
        selectedExhibition={selectedExhibition}
        setSelectedExhibition={setSelectedExhibition}
        showFilters={showExhibitionFilters}
        onToggle={() => setShowExhibitionFilters(!showExhibitionFilters)}
        isVisible={true}
      />
      
      <ArtefactCollection 
        selectedExhibition={selectedExhibition} 
        showExhibitionFilters={showExhibitionFilters} // Pass the state
      />
    </div>
  );
}