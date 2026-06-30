import React from 'react';

const Waves = () => {
    return (
        <div className="relative w-full overflow-hidden">
            <svg
                className="w-full h-40 md:h-60 lg:h-80 mb-[-7px] min-h-[100px] max-h-[150px]"
                xmlns="http://www.w3.org/2000/svg"
                xmlnsXlink="http://www.w3.org/1999/xlink"
                viewBox="0 24 150 28"
                preserveAspectRatio="none"
                shapeRendering="auto"
            >
                <defs>
                    <path
                        id="gentle-wave"
                        d="M-160 44c30 0 58-18 88-18s58 18 88 18 58-18 88-18 58 18 88 18 v44h-352z"
                    />
                </defs>
                <g className="parallax">
                    <use xlinkHref="#gentle-wave" x="48" y="0" fill="#4B5563" className="animate-wave-slow" />
                    <use xlinkHref="#gentle-wave" x="48" y="3" fill="#374151" className="animate-wave-medium" />
                    <use xlinkHref="#gentle-wave" x="48" y="5" fill="#1F2937" className="animate-wave-fast" />
                    <use xlinkHref="#gentle-wave" x="48" y="7" fill="#111827" className="animate-wave-slowest" />
                </g>
            </svg>
        </div>
    );
};

export default Waves;
