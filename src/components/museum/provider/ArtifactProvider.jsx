import {createContext, useContext, useState, useEffect} from 'react';
import {getAllArtifacts, getAllExchibitions, getAllMaps, getAllTags} from "../../../api/api.js";

const ArtifactsContext = createContext();

export function ArtifactProvider({children}) {
    const [artefacts, setArtefacts] = useState([]);
    const [maps, setMaps] = useState([]);
    const [exhibitions, setExhibitions] = useState([])
    const [isLoading, setIsLoading] = useState(true)
    const [availableFilters, setAvailableFilters] = useState()
    const [appliedFilters, setAppliedFilters] = useState();
    const [language, setLanguage] = useState('en')

    useEffect(() => {
        async function fetchAll() {
            await Promise.all([
                getAllArtifacts().then(res => setArtefacts(res)),
                getAllMaps().then(res => setMaps(res)),
                getAllExchibitions().then(res => setExhibitions(res)),
                getAllTags().then(res => setAvailableFilters({tags: [...res]}))
            ]);
            setIsLoading(false);
        }

        fetchAll()
    }, []);

    const filteredArtefacts = () => {
        if (!appliedFilters?.tags?.length) return artefacts;
        return artefacts.filter(artefact => {
            const artefactTagIds = artefact.attributes.tags?.data?.map(tag => tag.id) || [];
            return appliedFilters.tags.every(tagId => artefactTagIds.includes(tagId));
        });
    };


    return !isLoading && (
        <ArtifactsContext.Provider value={{
            isLoading,
            language, setLanguage,
            artefacts,
            maps,
            exhibitions,
            appliedFilters, setAppliedFilters,
            availableFilters,
            filteredArtefacts,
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
        getExhibitionArtefactsById,
    };
}
