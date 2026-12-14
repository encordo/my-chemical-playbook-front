import { useState } from "react";
import { useUser } from "../context/UserContext";
import { useNavigate } from "react-router";
import ExperimentForm from "../components/ExperimentForm";
import ChemicalProductForm from "../components/ChemicalProductForm";
import InstrumentForm from "../components/InstrumentForm";
import ChemicalProductCard from "../components/ChemicalProductCard"
import InstrumentCard from "../components/InstrumentCard";
import {
    createExperiment,
    addChemicalProduct as apiAddChemicalProduct,
    addInstrument as apiAddInstrument
} from "../services/apiServices";

const EMPTY_EXP = {
    title: "",
    description: "",
    instructions: "",
    chemicalProducts: [],
    instruments: []
}

function NewExperimentForm() {
    const navigate = useNavigate();
    const { user, token } = useUser();
    const [experiment, setExperiment] = useState(EMPTY_EXP);
    const [apiError, setApiError] = useState("");     // el error que devuelve la API
    const [errors, setErrors] = useState(EMPTY_EXP); // un mensaje por campo ("" = sin error)
    async function submitExperiment(data) {
        
        setApiError("");
        const experimentToCreate = {
            ...experiment,
            title: data.title,
            description: data.description,
            instructions: data.instructions
        };
        setExperiment(experimentToCreate);

        const resExp = await createExperiment(experimentToCreate, token);
        if (resExp.error) {
            setApiError(resExp.error);
            // Si es un error de validación de Mongoose, la API dice qué campo ha fallado
            if (resExp.details) {
                setErrors(prev => ({ ...prev, ...resExp.details }));
            }
            return;
        }
        const idExp = resExp.data._id
        for (let cp of experiment.chemicalProducts) {
            const resCP = await apiAddChemicalProduct(idExp, cp, token);
            if (resCP.error) {
                setApiError(resCP.error);
                // Si es un error de validación de Mongoose, la API dice qué campo ha fallado
                if (resCP.details) {
                    setErrors(prev => ({ ...prev, ...resCP.details }));
                }
                return;
            }

        }
        for (let i of experiment.instruments) {
            const resIns = await apiAddInstrument(idExp, i, token);
            if (resIns.error) {
                setApiError(resIns.error);
                // Si es un error de validación de Mongoose, la API dice qué campo ha fallado
                if (resIns.details) {
                    setErrors(prev => ({ ...prev, ...resIns.details }));
                }
                return;
            }
        }
        // Al login, avisando de que venimos de registrarnos (Login lo lee de location.state)
        navigate(`/experiment/${idExp}`);
    }
    function handleAddChemicalProduct(data) {
        setExperiment(old => {
            return {
                ...old,
                chemicalProducts: [...old.chemicalProducts, data]
            }
        })
    }
    function handleAddInstrument(data) {
        setExperiment(old => {
            return {
                ...old,
                instruments: [...old.instruments, data]
            }
        })
    }
    return (
        <section className="formPack">
            <ExperimentForm onSubmit={submitExperiment} />
            <ChemicalProductForm onSubmit={handleAddChemicalProduct} />
            <InstrumentForm onSubmit={handleAddInstrument} />
            <aside>
                <div className="experimentSublist">
                    <h3>Productos químicos:</h3>
                    <ul>
                        {experiment.chemicalProducts.map((cp) => (
                            <li><ChemicalProductCard cProduct={cp} /></li>
                        ))}
                    </ul>
                </div>
                <div className="experimentSublist">
                    <h3>Instrumentos</h3>
                    <ul>
                        {experiment.instruments.map((i) => (
                            <li><InstrumentCard instrument={i} /></li>
                        ))}
                    </ul>
                </div>
            </aside>
        </section>
    );
}

export default NewExperimentForm;