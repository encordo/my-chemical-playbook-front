import { useNavigate } from "react-router";

function ExperimentCard({ experiment }) {
    const navigate = useNavigate();

    function handleClick(){
        const idexp = experiment._id;
        navigate(`/experiment/${idexp}`);
    }
    return (
        <div className="experimentCard">
            <div>
                <span className="exParam">Título: </span>
                <span className="exValue">{experiment.title}</span>
            </div>
            <div>
                <span className="exParam">Descripción: </span>
                <span className="exValue">{experiment.description}</span>
            </div>
            <div className="centered">
                <button className="buttonExperiment" onClick={handleClick}>
                    Ficha
                </button>
            </div>
        </div>
    )
}

export default ExperimentCard;