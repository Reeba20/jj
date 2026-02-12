"use client";
import { useState, useRef, useEffect } from 'react';

export default function BackgroundMusic() {
    const audioRef = useRef(null);
    const [isPlaying, setIsPlaying] = useState(false);

    useEffect(() => {
        // Attempt to play on mount (might be blocked by browser policy without interaction)
        // But since the user has already interacted with the page (clicked buttons),
        // it should work.
        const audio = audioRef.current;
        if (audio) {
            audio.volume = 0.5; // Set a reasonable volume
            const playPromise = audio.play();

            if (playPromise !== undefined) {
                playPromise.then(() => {
                    setIsPlaying(true);
                })
                    .catch(error => {
                        console.log("Autoplay prevented:", error);
                        setIsPlaying(false);
                    });
            }
        }
    }, []);

    const togglePlay = () => {
        const audio = audioRef.current;
        if (isPlaying) {
            audio.pause();
        } else {
            audio.play();
        }
        setIsPlaying(!isPlaying);
    };

    return (
        <div style={{ position: 'fixed', bottom: '20px', right: '20px', zIndex: 1000 }}>
            <audio ref={audioRef} src="/assets/music.mpeg" loop />
            <button
                onClick={togglePlay}
                className="btn btn-dark rounded-circle"
                style={{ width: '50px', height: '50px', padding: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: 0.7 }}
            >
                {isPlaying ? (
                    <i className="fas fa-volume-up"></i>
                ) : (
                    <i className="fas fa-volume-mute"></i>
                )}
            </button>
        </div>
    );
}
