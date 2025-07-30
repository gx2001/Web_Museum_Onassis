
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import './styles/images-view.css';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';


export default function SwpiperImagesView({ 
    artifact, 
    hasRegularImages, 
    hasSpinImages, 
    totalMediaCount,
    selectedImageType,
    selectedImageIndex,
    handleThumbnailClick,
    handleSpinImageClick 
}) {
    if (totalMediaCount === 0) return null;

    return (
        <div className="thumbnails-swiper-container">
            <h4>Media ({totalMediaCount})</h4>
            <Swiper
                modules={[Navigation, Pagination]}
                spaceBetween={6}
                slidesPerView={3}
                navigation={true}
                pagination={{ 
                    clickable: true,
                    dynamicBullets: true 
                }}
                breakpoints={{
                    320: { slidesPerView: 1, spaceBetween: 4 },
                    480: { slidesPerView: 2, spaceBetween: 4 },
                    768: { slidesPerView: 3, spaceBetween: 6 }
                }}
                style={{ height: '140px', width: '100%', paddingBottom: '20px' }}
            >
                {hasRegularImages && artifact.mediaThumbnails.map((thumbnail, index) => (
                    <SwiperSlide key={`thumb-${index}`}>
                        <div 
                            className="swiper-thumbnail-container"
                            onClick={() => handleThumbnailClick(index)}
                            style={{
                                border: selectedImageType === 'thumbnail' && selectedImageIndex === index 
                                    ? '2px solid #1660a9' : '1px solid #ddd',
                                cursor: 'pointer',
                                borderRadius: '4px',
                                overflow: 'hidden',
                                height: '110px',
                                width: '100%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                backgroundColor: '#f8f9fa',
                                transition: 'all 0.2s ease',
                                boxShadow: selectedImageType === 'thumbnail' && selectedImageIndex === index 
                                    ? '0 2px 6px rgba(22, 96, 169, 0.3)' 
                                    : '0 1px 2px rgba(0,0,0,0.1)',
                                margin: '0',
                                padding: '2px'
                            }}
                        >
                            <img 
                                src={thumbnail} 
                                alt={`Thumbnail ${index + 1}`}
                                style={{
                                    maxWidth: '100%',
                                    maxHeight: '100%',
                                    width: 'auto',
                                    height: 'auto',
                                    objectFit: 'contain',
                                    borderRadius: '2px'
                                }}
                                onError={(e) => {
                                    e.target.style.display = 'none';
                                }}
                            />
                        </div>
                    </SwiperSlide>
                ))}
                
                {hasSpinImages && (
                    <SwiperSlide key="spin-360">
                        <div 
                            className="swiper-thumbnail-container"
                            onClick={handleSpinImageClick}
                            style={{
                                border: selectedImageType === 'spin' 
                                    ? '2px solid #1660a9' : '1px solid #ddd',
                                cursor: 'pointer',
                                borderRadius: '4px',
                                overflow: 'hidden',
                                height: '110px',
                                width: '100%',
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                justifyContent: 'center',
                                backgroundColor: '#f8f9fa',
                                transition: 'all 0.2s ease',
                                boxShadow: selectedImageType === 'spin'
                                    ? '0 2px 6px rgba(22, 96, 169, 0.3)' 
                                    : '0 1px 2px rgba(0,0,0,0.1)',
                                margin: '0',
                                padding: '2px',
                                position: 'relative'
                            }}
                        >
                            <div style={{
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                justifyContent: 'center',
                                height: '100%',
                                color: '#1660a9',
                                fontSize: '0.75rem',
                                fontWeight: 'bold',
                                textAlign: 'center'
                            }}>
                                <div>360° View</div>
                                <div style={{ fontSize: '0.6rem', opacity: 0.8 }}>
                                    ({artifact.spinImages?.length || 0} images)
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                )}
            </Swiper>
        </div>
    );
}
