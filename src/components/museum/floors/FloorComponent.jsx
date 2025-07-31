import React, {useEffect, useState} from 'react';
import {useParams} from "react-router-dom";
import {useArtifacts} from "../provider/ArtifactProvider.jsx";
import {getMediaByUrl} from "../../../api/api.js";

function FloorComponent() {
    const {id} = useParams()
    const context = useArtifacts()
    const map = context.maps.find(map => map.id === Number(id))
    const [floorTopDownImage, setFloorTopDownImage] = useState()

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
                className="museum-svg-image"
                width="100%"
                height="100%"
                style={{
                    display: "block",
                    width: "100%",
                    height: "100%",
                    maxHeight: "85vh",
                    maxWidth: "100%",
                }}
                viewBox={`0 0 ${map.attributes.width} ${map.attributes.height}`}
                dangerouslySetInnerHTML={{__html: floorTopDownImage}}
            />
        </div>
    );
}

export default FloorComponent;