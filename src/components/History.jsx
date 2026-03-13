import court from "../Court.jpg"
import PropTypes from 'prop-types'

export default function History({history, onReset}) {

    return (
        <>
            <img src={court} width="400" alt="Basketballfeld"/>
            <label>History</label>

            <ul>{history.map((value, index) => <li key={index}>{value}</li>)} </ul>

            <input type="button" value="reset" onClick={() => onReset()}/>
        </>
    )
}

History.propTypes = {
    history: PropTypes.arrayOf(PropTypes.string).isRequired,
    onReset: PropTypes.func.isRequired,
}

