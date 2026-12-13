import { useState, useEffect } from "react";
import { getExperimentsByAuthor } from "../services/apiServices";
import ExperimentCard from "../components/ExperimentCard";
import { useUser } from "../context/UserContext";

function Profile() {
    const { user } = useUser();
    const [experimentos, setExperimentos] = useState([]);
    const [error, setError] = useState(null);
    const [cargando, setCargando] = useState(true);

    useEffect(() => {
        let activo = true;

        async function cargarExperimentos() {
            try {
                const res = await getExperimentsByAuthor(user._id);
                if (res.error) {
                    throw new Error(res.error.message || 'Error al obtener los experimentos.');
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
    }, []);

    if (cargando) {
        return <p>Cargando experimentos...</p>;
    }

    if (error) {
        return <p role="alert">No se pudieron cargar los experimentos: {error}</p>;
    }

    return (
        <section>
            <article className="personalData">
                <h3>Datos Personales</h3>
                <ul>
                    <li>Usuario: {user.username}</li>
                    <li>Email: {user.email}</li>
                </ul>
            </article>
            <article>
                <h3>Tus experimentos</h3>
                <article className='experimentGrid'>
                    {(experimentos.length === 0) ? <p>No tienes experimentos.</p>
                        : experimentos.map((exp) =>
                            <ExperimentCard key={exp._id} experiment={exp} />
                        )}
                </article>
            </article>
        </section>
    )
}

export default Profile;