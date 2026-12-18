import PropTypes from 'prop-types';
import HorizontalBarGraph from "./HorizontalBarGraph.jsx";
import GrowingBarGraph from '@bbwpr/growing-bar-graph';
import ScoreRing from '@strandedowl/score-ring';

export default function Team({label, name, setName, points, maxpoints, setPoints, disabled}) {

    function onClickButtonEvent() {
        // Only produce 0 or 3 (each with ~50% probability)
        const value = Math.random() < 0.5 ? 0 : 3;
        setPoints(points + value);
    }

    return (
        <>
            <label>{label}</label>
            <input
                type="text"
                value={name}
                onChange={e => {
                    setName(e.target.value)
                }}
            />
            <label>Points</label>
            <input
                type="number"
                value={points}
                readOnly
            />
            <input type="button"
                   value="Throw"
                   disabled={(disabled) ? "disabled" : ""}
                   onClick={() => onClickButtonEvent()}/>
            <HorizontalBarGraph
                value={points}
                maxvalue={maxpoints}
                barwidthpx={200}
            />
            <GrowingBarGraph
                value={points}
                maxvalue={maxpoints}
                barwidthpx={200}
            />
            <ScoreRing
                value={points}
                maxvalue={maxpoints}
                label="Punkte"
            />
        </>
    )
}

Team.propTypes = {
    label:     PropTypes.string.isRequired,
    name:      PropTypes.string.isRequired,
    setName:   PropTypes.func.isRequired,
    points:    PropTypes.number.isRequired,
    maxpoints: PropTypes.number.isRequired,
    setPoints: PropTypes.func.isRequired,
    disabled:  PropTypes.bool.isRequired,
}

