import {createContext, useContext, useState, useEffect} from 'react';
import {getAllArtifacts, getAllExchibitions, getAllMaps} from "../../../api/api.js";

const ArtifactsContext = createContext();

export function ArtifactProvider({children, language}) {
    const [artefacts, setArtefacts] = useState([]);
    const [maps, setMaps] = useState([]);
    const [exhibitions, setExhibitions] = useState([])
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
        async function fetchAll() {
            await Promise.all([
                getAllArtifacts().then(res => setArtefacts(res)),
                getAllMaps().then(res => setMaps(res)),
                getAllExchibitions().then(res => setExhibitions(res)),
            ]);
            setIsLoading(false);
        }

        fetchAll()
    }, [language]);

    return !isLoading && (
        <ArtifactsContext.Provider value={{
            artefacts,
            maps,
            exhibitions,
            isLoading,
        }}>
            {children}
        </ArtifactsContext.Provider>
    );
}

export function useArtifacts() {
    const context = useContext(ArtifactsContext);

    const getExhibitionArtefactsById = (exhibitionId) => {
        return context.exhibitions.filter(exhibition => exhibition.id === exhibitionId)[0].artefacts;
    };

    return {
        ...context,
        getExhibitionArtefactsById: getExhibitionArtefactsById
    };
}
