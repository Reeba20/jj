"use client";
import './PhotoGallery.css';

const photos = [
    { src: '/assets/images/imga.png', caption: 'Sunday School Drama' },
    { src: '/assets/images/usa.png', caption: 'Photo I wish to have' },
    { src: '/assets/images/image.png', caption: 'Again another photo I wish to have' },
    { src: '/assets/images/usc.png', caption: 'Your Dream Pic also mine' },
    { src: '/assets/images/imgd.png', caption: 'My Crush' },
    { src: '/assets/images/imgf.jpeg', caption: 'My First bouquet' },
    { src: '/assets/images/imgg.jpeg', caption: 'Starting of our journey' },
    { src: '/assets/images/imge.jpeg', caption: 'My First love letter' },
    { src: '/assets/images/imgc.png', caption: 'Always' },
    { src: '/assets/images/imgb.png', caption: 'Roses' },






];

export default function PhotoGallery() {
    return (
        <div className="container-fluid">
            <div className="gallery-container">
                <h2 className="w-100 text-center mb-5" data-aos="fade-up" style={{ fontSize: '3rem', color: '#ff4d6d' }}>Memories of Us</h2>
                {photos.map((photo, index) => (
                    <div key={index} className="polaroid" data-aos="fade-up" data-aos-delay={index * 100}>
                        <img src={photo.src} alt={photo.caption} />
                        <div className="caption">{photo.caption}</div>
                    </div>
                ))}
            </div>
        </div>
    );
}
