import { useState } from "react";
import { useNavigate } from "react-router";
import { useUser } from "../context/UserContext";
import { deleteExperiment } from '../services/apiServices';

function ExperimentCard({ experiment }) {
    const navigate = useNavigate();
    const { user, token } = useUser();
    const [experimentList, setExperimentList] = useState([]);

    async function handleClick(option) {
        if (option === "File") {
            const idexp = experiment._id;
            navigate(`/experiment/${idexp}`);
        }
        else if(option === "Edit"){
            //Cuando haya ventana para edición
        }
        else if(option === "Delete"){
            if(confirm(`¿Está seguro de querer borrar este experimento?\n${experiment.title}`));
            {
                const res = await deleteExperiment(experiment._id, token);
                if(res.ok){
                    setExperimentList(prev => prev.filter(exp => exp._id !== experiment._id));
                }
                else{
                    console.log("Error al borrar el experimento:", res.error);
                }
            }
        }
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
                <button className="buttonExperiment" onClick={() => handleClick("File")}>
                    Ficha
                </button>
                {user && user.admin &&
                    <>
                        {" "}
                        <button className="buttonExperiment" onClick={() => handleClick("Edit")}>
                            Editar
                        </button>
                        {" "}
                        <button className="buttonExperiment" onClick={() => handleClick("Delete")}>
                            Borrar
                        </button>
                    </>
                }
            </div>
        </div>
    )
}

export default ExperimentCard;