import { useNavigate } from "react-router";
import { useUser } from "../context/UserContext";
import { deleteExperiment } from '../services/apiServices';

function ExperimentCard({ experiment, onDelete }) {
    const navigate = useNavigate();
    const { user, token } = useUser();

    async function handleClick(option) {
        if (option === "File") {
            const idexp = experiment._id;
            navigate(`/experiment/${idexp}`);
        }
/*         else if(option === "Edit"){
            //Cuando haya ventana para edición
        } */
        else if(option === "Delete"){
            let confirmDelete = window.confirm(`¿Está seguro de querer borrar este experimento?\n${experiment.title}`);
            if(confirmDelete){
                const res = await deleteExperiment(experiment._id, token);
                if(res.error){
                    console.log("Error al borrar el experimento:", res.error);
                    return;
                }
                onDelete?.();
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
                       {/*  {" "}
                        <button className="buttonExperiment" onClick={() => handleClick("Edit")}>
                            Editar
                        </button> */}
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