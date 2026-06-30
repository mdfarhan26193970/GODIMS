const svg = () => {
    return (
        <div>
            <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 1440 320"
                    className="w-full"
                >
                    <path fill="url(#gradient)" d="M0,32L480,224L960,160L1440,256L1440,320L960,320L480,320L0,320Z"></path>
                    <defs>
                        <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" style={{ stopColor: '#111827', stopOpacity: 1 }} />
                            <stop offset="100%" style={{ stopColor: '#111827', stopOpacity: 1 }} />
                        </linearGradient>
                    </defs>
                </svg>
        </div>
    )
};

export default svg;