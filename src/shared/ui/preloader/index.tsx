import React from 'react'

const Preloader: React.FC<{ className?: string }> = ({ className }) => {
    return (
        <div className={'w-full h-full flex items-center justify-center ' + className}>
            <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 100 100"
                preserveAspectRatio="xMidYMid"
                width="50"
                height="50"
                style={{ shapeRendering: 'auto', display: 'block', background: 'transparent' }}
                xmlnsXlink="http://www.w3.org/1999/xlink">
                    <g>
                        <circle
                            strokeDasharray="212.05750411731105 72.68583470577035"
                            r="45"
                            strokeWidth="8"
                            stroke="#2972ff"
                            fill="none"
                            cy="50"
                            cx="50"
                        >
                            <animateTransform
                                keyTimes="0;1"
                                values="0 50 50;360 50 50"
                                dur="0.7s"
                                repeatCount="indefinite"
                                type="rotate"
                                attributeName="transform"
                            />
                        </circle>
                        <g></g>
                    </g>
            </svg>
        </div>
    )
}

export default Preloader
