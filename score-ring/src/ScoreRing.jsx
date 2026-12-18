import PropTypes from 'prop-types';

/**
 * ScoreRing – shows a value as an animated circular progress ring.
 *
 * Props:
 *   value     current value (clamped to 0..maxvalue)
 *   maxvalue  value at which the ring is full
 *   size      diameter in px (default 120)
 *   stroke    ring thickness in px (default 12)
 *   color     ring color (default #e8590c, basketball orange)
 *   label     optional text below the number
 */
export default function ScoreRing({
    value,
    maxvalue,
    size = 120,
    stroke = 12,
    color = '#e8590c',
    label,
}) {
    const clamped = Math.min(Math.max(value, 0), maxvalue);
    const ratio = maxvalue > 0 ? clamped / maxvalue : 0;
    const radius = (size - stroke) / 2;
    const circumference = 2 * Math.PI * radius;
    const center = size / 2;

    return (
        <svg
            width={size}
            height={size}
            viewBox={`0 0 ${size} ${size}`}
            role="img"
            aria-label={`${value} of ${maxvalue}`}
        >
            <circle
                cx={center} cy={center} r={radius}
                fill="none" stroke="#e9ecef" strokeWidth={stroke}
            />
            <circle
                cx={center} cy={center} r={radius}
                fill="none" stroke={color} strokeWidth={stroke}
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={circumference * (1 - ratio)}
                transform={`rotate(-90 ${center} ${center})`}
                style={{ transition: 'stroke-dashoffset 0.5s ease-in-out' }}
            />
            <text
                x="50%" y={label ? '46%' : '50%'}
                textAnchor="middle" dominantBaseline="middle"
                fontSize={size * 0.28} fontWeight="bold" fill="#212529"
            >
                {value}
            </text>
            {label && (
                <text
                    x="50%" y="66%"
                    textAnchor="middle" dominantBaseline="middle"
                    fontSize={size * 0.11} fill="#6c757d"
                >
                    {label}
                </text>
            )}
        </svg>
    );
}

ScoreRing.propTypes = {
    value:    PropTypes.number.isRequired,
    maxvalue: PropTypes.number.isRequired,
    size:     PropTypes.number,
    stroke:   PropTypes.number,
    color:    PropTypes.string,
    label:    PropTypes.string,
};
