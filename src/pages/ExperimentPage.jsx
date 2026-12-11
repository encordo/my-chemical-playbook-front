import { useState, useEffect } from "react";
import { useParams } from "react-router";
import { getExperimentById } from "../services/apiServices";
import ChemicalProductCard from "../components/ChemicalProductCard";
import InstrumentCard from "../components/InstrumentCard";

function ExperimentPage() {
    const params = useParams();
    const [experimento, setExperimento] = useState(null);
    const [error, setError] = useState(null);
    const [cargando, setCargando] = useState(true);

    useEffect(() => {
        let activo = true;

        async function cargarExperimento() {
            try {
                const res = await getExperimentById(params.id);
                if (res.error) {
                    throw new Error(res.error.message || 'Error al obtener el experimento.');
                }
                /*                 if (!Array.isArray(res.data)) {
                                    throw new Error('La respuesta de la API no contiene una lista de experimentos.');
                                } */
                if (activo) {
                    setExperimento(res.data);
                }
            } catch (err) {
                if (activo) {
                    setError(err instanceof Error ? err.message : String(err));
                }
            } finally {
                if (activo) {
                    setCargando(false);
                }
            }
        }

        cargarExperimento();
        return () => {
            activo = false;
        };
    }, []);

    if (cargando) {
        return <p>Cargando experimento...</p>;
    }

    if (error) {
        return <p role="alert">No se pudo cargar el experimento {params.id}: {error}</p>;
    }

    if (experimento === null) {
        return <p>No hay experimentos.</p>
    }
    //console.log(experimento);
    return (
        <section>
            <h1 className="experimentTitle">{experimento.title}</h1>
            <h2 className="experimentDescription">{experimento.description}</h2>
            <div className="experimentBody">
                <article>
                    <h3>Instrucciones:</h3>
                    <pre className="instructionsWriting">
                        {experimento.instructions}
                    </pre>
                </article>
                <aside>
                    <div className="experimentSublist">
                        <h3>Productos químicos:</h3>
                        <ul>
                            {experimento.chemical_products.map((cp) => (
                                <li key={cp._id}><ChemicalProductCard cProduct={cp} /></li>
                            ))}
                        </ul>
                    </div>
                    <div className="experimentSublist">
                        <h3>Instrumentos</h3>
                        <ul>
                            {experimento.instruments.map((i) => (
                                <li key={i._id}><InstrumentCard instrument={i} /></li>
                            ))}
                        </ul>
                    </div>
                </aside>
            </div>

        </section>
    );
}

export default ExperimentPage;