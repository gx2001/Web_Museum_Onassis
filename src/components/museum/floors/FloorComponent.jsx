import React, {useEffect, useState} from 'react';
import {useParams} from "react-router-dom";
import {useArtifacts} from "../provider/artifactProvider.jsx";
import {getMediaByUrl} from "../../../api/api.js";
import PointComponent from "../points/PointComponent.jsx";

function FloorComponent() {
    const {id} = useParams()
    const context = useArtifacts()
    const map = context.maps.find(map => map.id === Number(id))
    const [floorTopDownImage, setFloorTopDownImage] = useState()
    const floorArtefacts = context.artefacts.filter(artefact => artefact.attributes.point?.map.data.id === Number(id))

    useEffect(() => {
        if (map) {
            getMediaByUrl(map.attributes.svg.data.attributes.url)
                .then(response => response.text())
                .then(setFloorTopDownImage);
        }
    }, [map]);

    return (
        <div
            style={{
                background: "#ffffff",
                backgroundSize: "cover",
                backgroundPosition: "center",
                width: "100%",
                height: "100%",
            }}
        >
            <svg
                viewBox={`0 0 ${map.attributes.width} ${map.attributes.height}`}
                width="100%"
                style={{display: 'block', maxWidth: '100vw', maxHeight: '100vh'}}
                className={'floor'}
            >
                {floorTopDownImage && (
                    <g dangerouslySetInnerHTML={{__html: floorTopDownImage}}/>
                )}
                {floorArtefacts.map((artefact) => (
                    <PointComponent key={artefact.id} artefact={artefact}/>
                ))}
            </svg>
        </div>
    );
}

export default FloorComponent;