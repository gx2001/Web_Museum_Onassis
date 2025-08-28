import React, {Suspense, useState} from 'react';
import {getMediaPath} from "../../../api/api.js";
import {Swiper, SwiperSlide} from "swiper/react";
import {Navigation, Pagination, Scrollbar, A11y, FreeMode, EffectFlip} from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';
import 'swiper/css/a11y';
import 'swiper/css/effect-flip';
import {ReactImageTurntable} from "react-image-turntable";
import {Canvas} from "@react-three/fiber";
import {useGLTF, OrbitControls} from "@react-three/drei";
import {RiSpeedLine, RiSpeedUpLine} from "react-icons/ri";

function Model({url}) {
    const {scene} = useGLTF(url);
    return <primitive object={scene} dispose={null}/>;
}

function ArtefactMediaComponent({artefact}) {
    const medias = artefact.attributes.medias?.data || [];
    const [loading, setLoading] = useState(true)
    const [speed, setSpeed] = useState(10);

    if (medias.length < 1) return (
        <img src={getMediaPath(artefact?.attributes.thumbnail.data.attributes.url)} alt="thumbnail"/>
    )

    return (
        <div className="">
            <Swiper
                modules={[Navigation, Pagination, Scrollbar, A11y, EffectFlip]}
                slidesPerView={1}
                navigation
                pagination={{clickable: true}}
                scrollbar={{draggable: true}}
                spaceBetween={30}
            >
                {loading &&
                    <SwiperSlide>
                        <div className="flex justify-center items-center h-screen">
                            <div className="animate-spin rounded-full h-24 w-24 border-b-4 border-blue-600"></div>
                        </div>
                    </SwiperSlide>
                }

                {medias.map((media, index) => (
                    <SwiperSlide key={artefact.attributes.title.en + index}
                                 className="flex items-center justify-center">
                        {media?.attributes.type === 'spin-image' ? (
                            <div className={'justify-items-center'}>
                                <ReactImageTurntable
                                    images={media?.attributes?.files?.data?.map(file => getMediaPath(file.attributes.url)) || []}
                                    autoRotate={{interval: 50 - speed, disabled: speed === 0}}
                                />
                                <div className={'flex gap-2 m-10'}>
                                    <RiSpeedLine/>
                                    <input
                                        type="range"
                                        min={0}
                                        max={30}
                                        step={1}
                                        value={speed}
                                        onChange={e => setSpeed(Number(e.target.value))}
                                    />
                                </div>
                            </div>
                        ) : media?.attributes.type === 'model' ? (
                            <Canvas>
                                <Model url={getMediaPath(media?.attributes.files?.data?.[0]?.attributes?.url)}/>
                                <ambientLight intensity={1}/>
                                <directionalLight position={[10, 10, 5]} intensity={1}/>
                                <directionalLight position={[-10, 10, 5]} intensity={1}/>
                                <directionalLight position={[10, -10, 5]} intensity={1}/>
                                <directionalLight position={[-10, -10, 5]} intensity={1}/>
                                <directionalLight position={[0, 0, 10]} intensity={1}/>
                                <OrbitControls autoRotate={true} target={[10, 10, 10]}/>
                            </Canvas>
                        ) : (
                            <div className="flex justify-center items-center h-full w-full">
                                {media?.attributes.files?.data?.[0]?.attributes?.url ? (
                                    <img
                                        src={getMediaPath(media?.attributes.files?.data?.[0]?.attributes?.url)}
                                        alt="artefact media"
                                        className="max-h-[80vh] max-w-full object-contain"
                                        onLoad={() => setLoading(false)}
                                    />
                                ) : (
                                    <div
                                        className="w-full h-64 bg-gray-200 animate-pulse flex items-center justify-center">
                                        <span className="text-gray-400">Loading...</span>
                                    </div>
                                )}
                            </div>
                        )}
                    </SwiperSlide>
                ))}
            </Swiper>
        </div>
    );
}

export default ArtefactMediaComponent;