import { useEffect, useState } from 'react';
import { getAllExperiments } from '../services/apiServices';
import ExperimentCard from '../components/ExperimentCard';

function ListExperiments() {
    const [experimentos, setExperimentos] = useState([]);
    const [error, setError] = useState(null);
    const [cargando, setCargando] = useState(true);
    const [recargar, setRecargar] = useState(0);

    useEffect(() => {
        let activo = true;

        async function cargarExperimentos() {
            setCargando(true);
            setError(null);
            try {
                const res = await getAllExperiments();
                if (res.error) {
                    throw new Error(typeof res.error === 'string' ? res.error : res.error.message || 'Error al obtener los experimentos.');
                }
                if (!Array.isArray(res.data)) {
                    throw new Error('La respuesta de la API no contiene una lista de experimentos.');
                }
                if (activo) {
                    setExperimentos(res.data);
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

        cargarExperimentos();
        return () => {
            activo = false;
        };
    }, [recargar]);

    if (cargando) {
        return <p>Cargando experimentos...</p>;
    }

    if (error) {
        return <p role="alert">No se pudieron cargar los experimentos: {error}</p>;
    }

    if (experimentos.length === 0) {
        return <p>No hay experimentos.</p>
    }

    return (
        <section className='experimentGrid'>
            {experimentos.map((exp) => (
                <ExperimentCard
                    key={exp._id}
                    experiment={exp}
                    onDelete={() => setRecargar(actual => actual + 1)} />
            ))}
        </section>
    );
}

export default ListExperiments;