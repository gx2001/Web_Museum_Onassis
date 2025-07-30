import { createContext, useContext, useState, useEffect } from 'react';
import { SERVER_URL, GET_ALL_ARTEFACTS, GET_SVG_MAP , GET_ALL_EXHIBITIONS , GET_SVG_OFFICE_MAP} from '../../../links/links.js';

const ArtifactsContext = createContext();

export function ArtifactProvider({ children, language }) { 
    const [artifactsCollection, setArtifactsCollection] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [svgContent, setSvgContent] = useState(null);
    const [svgContent2, setSvgContent2] = useState(null);
    const [exhibitions, setExhibitions] = useState([]);
    const [svgUrl, setSvgUrl] = useState(null);
    const [svgUrl2, setSvgUrl2] = useState(null);
    const [svgDimensions, setSvgDimensions] = useState({ width: 1467, height: 962 });
    const [svgDimensions2, setSvgDimensions2] = useState({ width: 1467, height: 962 });
    const [mapRooms, setMapRooms] = useState([]);
    const [mapRooms2, setMapRooms2] = useState([]); // For office map (ID = 2)


    useEffect(() => {
        async function fetchArtifacts() {
            setIsLoading(true);
            try {
                // Fetch the SVG map data id = 2 
                const mapRes2 = await fetch(SERVER_URL + GET_SVG_OFFICE_MAP, { credentials: 'omit' });
                const mapData2 = await mapRes2.json();

                const width2 = mapData2?.data?.attributes?.width || 1467;
                const height2 = mapData2?.data?.attributes?.height || 962;
                setSvgDimensions2({ width: width2, height: height2 });
                if (mapData2?.data?.attributes?.map_rooms && Array.isArray(mapData2.data.attributes.map_rooms)) {
                    const rooms = mapData2.data.attributes.map_rooms.map(room => ({
                        name: room.name,
                        point: room.point ? {
                            x: parseFloat(room.point.x) || 0,
                            y: parseFloat(room.point.y) || 0,
                        } : null
                    }));
                    setMapRooms2(rooms);
                } else {
                    setMapRooms2([]);
                }

                if (mapData2?.data?.attributes?.svg?.content) {
                    setSvgContent2(mapData2.data.attributes.svg.content);
                } else if (mapData2?.data?.attributes?.svg?.data?.attributes?.url) {
                    let url = mapData2.data.attributes.svg.data.attributes.url;
                    url = url.startsWith('http') ? url : SERVER_URL.replace('/api', '') + url;
                    setSvgUrl2(url);

                    try {
                        const svgRes = await fetch(url);
                        const svgText = await svgRes.text();
                        setSvgContent2(svgText);
                    } catch (svgError) {
                        setSvgContent2(null);
                    }
                }
                //console.log('Office map data:', mapData2?.data?.attributes);
                //console.log('Office map width:', width2);
                //console.log('Office map height:', height2);
                //console.log('Setting svgDimensions2 to:', { width: width2, height: height2 });

                // Fetch the SVG map data id = 1 
                const mapRes = await fetch(SERVER_URL + GET_SVG_MAP, { credentials: 'omit' });
                const mapData = await mapRes.json();

                const width = mapData?.data?.attributes?.width || 1467;
                const height = mapData?.data?.attributes?.height || 962;
                setSvgDimensions({ width, height });

                if (mapData?.data?.attributes?.map_rooms && Array.isArray(mapData.data.attributes.map_rooms)) {
                    const rooms = mapData.data.attributes.map_rooms.map(room => ({
                        name: room.name,
                        point: room.point ? {
                            x: parseFloat(room.point.x) || 0,
                            y: parseFloat(room.point.y) || 0,
                        } : null
                    }));
                    setMapRooms(rooms);
                } else {
                    setMapRooms([]);
                }

                if (mapData?.data?.attributes?.svg?.content) {
                    setSvgContent(mapData.data.attributes.svg.content);
                } else if (mapData?.data?.attributes?.svg?.data?.attributes?.url) {
                    let url = mapData.data.attributes.svg.data.attributes.url;
                    url = url.startsWith('http') ? url : SERVER_URL.replace('/api', '') + url;
                    setSvgUrl(url);

                    try {
                        const svgRes = await fetch(url);
                        const svgText = await svgRes.text();
                        setSvgContent(svgText);
                    } catch (svgError) {
                        setSvgContent(null);
                    }
                }

                //Fetch exhibitions data
                const exhibitionsResponse = await fetch(SERVER_URL + GET_ALL_EXHIBITIONS);
                if (!exhibitionsResponse.ok) {
                    console.error('Failed to fetch exhibitions');
                    setExhibitions([]);
                } else {
                    const exhibitionsData = await exhibitionsResponse.json();
                    setExhibitions(exhibitionsData.data || []);
                }


                //Fetch all artifacts
                const response = await fetch(SERVER_URL + GET_ALL_ARTEFACTS);
                if (!response.ok) throw new Error('Network response was not ok');
                const artifactsData = await response.json();

                if (artifactsData.data && Array.isArray(artifactsData.data)) {
                    const processedArtifacts = artifactsData.data
                        .filter(artifact => artifact.attributes)
                        .map(artifact => {
                            let thumbnailUrl = null;
                            const thumbnailData = artifact.attributes.thumbnail?.data?.attributes;
                            if (thumbnailData) {
                                if (thumbnailData.url) {
                                    thumbnailUrl = thumbnailData.url;
                                } else if (thumbnailData.formats?.large?.url) {
                                    thumbnailUrl = thumbnailData.formats.large.url;
                                } else if (thumbnailData.formats?.medium?.url) {
                                    thumbnailUrl = thumbnailData.formats.medium.url;
                                } else if (thumbnailData.formats?.thumbnail?.url) {
                                    thumbnailUrl = thumbnailData.formats.thumbnail.url;
                                }
                                const IMAGE_SERVER = SERVER_URL.replace('/api', '');
                                if (thumbnailUrl && !thumbnailUrl.startsWith('http')) {
                                    thumbnailUrl = IMAGE_SERVER + thumbnailUrl;
                                }
                            }
                            let spinImages = [];
                            if (Array.isArray(artifact.attributes.medias?.data)) {
                                artifact.attributes.medias.data.forEach(media => {
                                    if (media.attributes?.type === "spin-image") {
                                        const files = media.attributes?.files?.data;
                                        if (Array.isArray(files)) {
                                            const imageUrls = files.map(file => {
                                                const attrs = file.attributes;
                                                if (attrs && attrs.url) {
                                                    const IMAGE_SERVER = SERVER_URL.replace('/api', '');
                                                    return attrs.url.startsWith('http') ? attrs.url : IMAGE_SERVER + attrs.url;
                                                }
                                                return null;
                                            }).filter(url => url !== null);
                                            
                                            spinImages = [...spinImages, ...imageUrls];
                                        }
                                    }
                                });
                            }

                            return {
                                id: artifact.id,
                                code: artifact.attributes.code,
                                hasAR: artifact.attributes.hasAR,
                                title: artifact.attributes.title?.[language] || '',
                                creator: artifact.attributes.creator?.[language] || '',
                                subtitle: artifact.attributes.subtitle?.[language] || '',
                                description: artifact.attributes.description?.[language] || '',
                                thumbnail: thumbnailUrl,
                                mapId: artifact.attributes.point?.map?.data?.id,
                                mapRoom: artifact.attributes.mapRoom,
                                tagsTitle: artifact.attributes.tags?.data?.[0]?.attributes?.title?.[language],
                                spinImages: spinImages,
                                point: artifact.attributes.point ? {
                                    x: parseFloat(artifact.attributes.point.x),
                                    y: parseFloat(artifact.attributes.point.y),
                                    order: artifact.attributes.point.order
                                } : null,
                                tags: artifact.attributes.tags,
                                mediaThumbnails: Array.isArray(artifact.attributes.medias?.data)
                                    ? artifact.attributes.medias.data.map(media => {     
                                        const mediaThumbnail = media.attributes?.thumbnail?.data?.attributes;
                                        if (mediaThumbnail) {
                                            const mediaUrl = mediaThumbnail.url;
                                            return mediaUrl ? SERVER_URL.replace('/api', '') + mediaUrl : null;
                                        }
                                        return null;
                                    }).filter(Boolean)
                                    : []
                            };
                                
                        });
                    setArtifactsCollection(processedArtifacts);
                } else {
                    setArtifactsCollection([]);
                }
            } catch (error) {
                console.error('Error fetching data:', error);
                console.error('Error fetching artifacts:', error);  
                console.error('Error fetching Exhibitions:', error);  

                setArtifactsCollection([]);
                setSvgContent(null);
                setSvgUrl(null);
                setSvgContent2(null);
                setMapRooms([]);
                setMapRooms2([]);
            }
            setIsLoading(false);
        }
        fetchArtifacts();
    }, [language]); 

    return (
        <ArtifactsContext.Provider value={{
            artifactsCollection,
            exhibitions,
            isLoading,
            svgContent,
            svgUrl,
            svgDimensions,
            mapRooms,
            svgContent2, 
            svgUrl2,
            svgDimensions2,
            mapRooms2,
        }}>
            {children}
        </ArtifactsContext.Provider>
    );
}

export function useArtifacts() {
    const context = useContext(ArtifactsContext);
    
    // Function to get artifacts that belong to a specific exhibition (by exhibition ID)
    const getArtifactsFromExhibition = (exhibitionId) => {
        console.log('Looking for artifacts in exhibition ID:', exhibitionId);

        if (!context.exhibitions || !context.artifactsCollection) {
            //console.log('No exhibitions or artifacts data available');
            return [];
        }

        // Find the specific exhibition by ID
        const exhibition = context.exhibitions.find(exhibition => 
            exhibition.id === parseInt(exhibitionId)
        );

        if (!exhibition) {
            console.log('No exhibition found with ID:', exhibitionId);
            return [];
        }

        //console.log('Exhibition found:', exhibition.attributes?.title);
        //console.log('Exhibition has artifacts:', exhibition.attributes?.artefacts?.data?.length || 0);

        // Get all artifact IDs from this exhibition
        const exhibitionArtifactIds = exhibition.attributes?.artefacts?.data?.map(artifact => artifact.id) || [];
        //console.log('Exhibition artifact IDs:', exhibitionArtifactIds);

        // Return the full artifact objects that match these IDs
        const matchingArtifacts = context.artifactsCollection.filter(artifact =>
            exhibitionArtifactIds.includes(parseInt(artifact.id))
        );

        console.log(' Found matching artifacts:', matchingArtifacts.length);
        console.log(' Artifacts for map:', matchingArtifacts.map(a => ({ 
            id: a.id, 
            title: a.title, 
            point: a.point,
            mapId: a.mapId 
        })));

        return matchingArtifacts;
    };

    return {
        ...context,
        getArtifactsFromExhibition
    };
}
