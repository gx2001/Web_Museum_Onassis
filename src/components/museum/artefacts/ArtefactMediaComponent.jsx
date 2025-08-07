import React, {Suspense} from 'react';
import {getMediaPath} from "../../../api/api.js";
import {Swiper, SwiperSlide} from "swiper/react";
import {Navigation, Pagination, Scrollbar, A11y} from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';
import 'swiper/css/a11y';
import {ReactImageTurntable} from "react-image-turntable";
import {Canvas} from "@react-three/fiber";
import {useGLTF, OrbitControls} from "@react-three/drei";

// Separate component for 3D models
function Model({url}) {
    const {scene} = useGLTF(url);
    return <primitive object={scene} dispose={null}/>;
}

function ArtefactMediaComponent({artefact}) {
    const medias = artefact.attributes.medias?.data || [];

    return (
        <Swiper
            modules={[Navigation, Pagination, Scrollbar, A11y]}
            slidesPerView={1}
            navigation
            pagination={{clickable: true}}
            scrollbar={{draggable: true}}
            spaceBetween={30}
            className="w-100"
        >
            {medias.map((media, index) => (
                <SwiperSlide key={artefact.attributes.title.en + index}>
                    {media?.attributes.type === 'spin-image' ? (
                        <ReactImageTurntable
                            images={media?.attributes?.files?.data?.map(file => getMediaPath(file.attributes.url)) || []}
                            autoRotate={{disabled: false, interval: 50}}
                        />
                    ) : media?.attributes.type === 'model' ? (
                        <Canvas style={{width: '100%', height: '400px'}}>
                            <Suspense fallback={null}>
                                <Model url={getMediaPath(media?.attributes.files?.data?.[0]?.attributes?.url)}/>
                                <ambientLight intensity={1}/>
                                <directionalLight position={[10, 10, 5]} intensity={1}/>
                                <directionalLight position={[-10, 10, 5]} intensity={1}/>
                                <directionalLight position={[10, -10, 5]} intensity={1}/>
                                <directionalLight position={[-10, -10, 5]} intensity={1}/>
                                <directionalLight position={[0, 0, 10]} intensity={1}/>
                                <OrbitControls autoRotate={true}  target={[10,10,10]}/>
                            </Suspense>
                        </Canvas>
                    ) : (
                        <div className="flex justify-center items-center">
                            <img
                                src={getMediaPath(media?.attributes.files?.data?.[0]?.attributes?.url)}
                                alt="artefact media"
                                className="max-h-[80vh] max-w-full object-contain"
                            />
                        </div>
                    )}
                </SwiperSlide>
            ))}
        </Swiper>
    );
}

export default ArtefactMediaComponent;