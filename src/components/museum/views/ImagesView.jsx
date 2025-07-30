import { useState , useEffect } from 'react';
import ThumbnailSwiper from './SwiperImagesView.jsx';
import { ReactImageTurntable } from 'react-image-turntable';
import { SERVER_URL, GET_ALL_ARTEFACTS, GET_SVG_MAP } from '../../../links/links.js';
import LoadingSpinner from '../../loading-spinner/LoadingSpinner.jsx';
import './styles/images-view.css';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';



export default function ImagesView({artifact}) {


    const [selectedImageIndex, setSelectedImageIndex] = useState(0);
    const [selectedImageType, setSelectedImageType] = useState('thumbnail'); 
    const [imageLoaded, setImageLoaded] = useState(false);
    const [spinImageLoaded, setSpinImageLoaded] = useState(false);
    const [allSpinImageLoaded , setAllSpinImagesLoaded] = useState(false);


    useEffect(() => {
        function preloadSpinImages() {
            const imagePromises = artifact.spinImages.map(src => {
                return new Promise((resolve, reject) => {
                    const img = new Image();
                    img.onload = resolve;
                    img.onerror = reject;
                    img.src = src;
                });
            });

            Promise.all(imagePromises)
                .then(() => {
                    setAllSpinImagesLoaded(true);
                })
                .catch(error => {
                    console.error('Failed to preload some spin images:', error);
                    setAllSpinImagesLoaded(true); 
                });
        }

        if (artifact && artifact.spinImages && artifact.spinImages.length > 0 ){
            preloadSpinImages();
        }
    }, [artifact]);

    if (!artifact) return null;

    function handleThumbnailClick(index) {
        if (selectedImageIndex === index && selectedImageType === 'thumbnail') {
            return; // Exit early if same image is already selected
        }
        setSelectedImageIndex(index);
        setSelectedImageType('thumbnail');
        setImageLoaded(false);
    }

    function handleSpinImageClick() {
        setSelectedImageType('spin');
        setSpinImageLoaded(false);
    }

    function handleImageLoad() {
        setImageLoaded(true);
    }

    function handleSpinImageLoaded() {
        setTimeout(() => {
            setSpinImageLoaded(true);
        }, 1000);
    }

    
    let thumbnailUrl = null;
    if (artifact.thumbnail) {
        thumbnailUrl = artifact.thumbnail.startsWith('http') 
            ? artifact.thumbnail 
            : SERVER_URL + artifact.thumbnail;
    }

    const hasRegularImages = artifact.mediaThumbnails && artifact.mediaThumbnails.length > 0;
    const hasSpinImages = artifact.spinImages && Array.isArray(artifact.spinImages) && artifact.spinImages.length > 0;
    const totalMediaCount = (artifact.mediaThumbnails?.length || 0) + (hasSpinImages ? 1 : 0);


    return (
            <div className="images-view-container">
                <div className="main-image-container">
                    {selectedImageType === 'spin' && hasSpinImages ? (
                        <>
                            <div className="spin-image-container">
                                {!allSpinImageLoaded && (
                                    <div className="loading-overlay">
                                        <LoadingSpinner />
                                    </div>
                                )}
                                {allSpinImageLoaded &&(
                                    <ReactImageTurntable
                                        images={artifact.spinImages}
                                        initialImageIndex={0}
                                        movementSensitivity={0.5} 
                                        onLoad = {handleSpinImageLoaded} 
                                        autoRotate={{              
                                            disabled: false,
                                            interval: 100,         
                                            direction: 'right'
                                        }}

                                    />
                                )}

                                <div className="spin-instructions">
                                    Drag to rotate • {artifact.spinImages?.length || 0} frames
                                </div>
                            </div>
                            <ThumbnailSwiper 
                                artifact={artifact}
                                hasRegularImages={hasRegularImages}
                                hasSpinImages={hasSpinImages}
                                totalMediaCount={totalMediaCount}
                                selectedImageType={selectedImageType}
                                selectedImageIndex={selectedImageIndex}
                                handleThumbnailClick={handleThumbnailClick}
                                handleSpinImageClick={handleSpinImageClick}
                            />
                        </>
                ) : selectedImageIndex >= 0 && artifact.mediaThumbnails && artifact.mediaThumbnails[selectedImageIndex] ? (
                    <>
                        <div className="main-image-wrapper">
                            {!imageLoaded && (
                                <div className="loading-overlay">
                                    <LoadingSpinner />
                                </div>
                            )}
                            <img 
                                className="artifact-image" 
                                src={artifact.mediaThumbnails[selectedImageIndex]} 
                                alt={artifact.title || 'Artifact'} 
                                onLoad={handleImageLoad}
                                style={{ display: imageLoaded ? 'block' : 'none' }}
                            />
                        </div>

                        {totalMediaCount > 1 && (

                            <ThumbnailSwiper 
                                artifact={artifact}
                                hasRegularImages={hasRegularImages}
                                hasSpinImages={hasSpinImages}
                                totalMediaCount={totalMediaCount}
                                selectedImageType={selectedImageType}
                                selectedImageIndex={selectedImageIndex}
                                handleThumbnailClick={handleThumbnailClick}
                                handleSpinImageClick={handleSpinImageClick}
                            />
                        )}

                    </>
                ) : (
                    <>
                        {thumbnailUrl ? (
                            <div className="main-image-wrapper">
                                {!imageLoaded && (
                                    <div className="loading-overlay">
                                        <LoadingSpinner />
                                    </div>
                                )}
                                <img 
                                    className="artifact-image" 
                                    src={thumbnailUrl} 
                                    alt={artifact.title || 'Artifact'} 
                                    onLoad={handleImageLoad}
                                    style={{ display: imageLoaded ? 'block' : 'none' }}
                                />
                            </div>
                        ) : (
                            <div className="no-image"><em>No image available.</em></div>
                        )}
                        <ThumbnailSwiper 
                            artifact={artifact}
                            hasRegularImages={hasRegularImages}
                            hasSpinImages={hasSpinImages}
                            totalMediaCount={totalMediaCount}
                            selectedImageType={selectedImageType}
                            selectedImageIndex={selectedImageIndex}
                            handleThumbnailClick={handleThumbnailClick}
                            handleSpinImageClick={handleSpinImageClick}
                        />
                    </>
                )}
                </div>
        </div>     
    );
}