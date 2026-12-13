import { consoleError } from "./logService";


const API_URL = "http://localhost:3000/api";

/**
 * Hace una petición a la API y devuelve SIEMPRE un objeto con la misma forma que las respuestas del backend:
 * - si va bien: lo que devuelve la API, por ejemplo { data: [...] }
 * - si falla:   { error: "mensaje", status: 400, details?: { campo: "mensaje" } }
 *   (status siempre viene: si no hay respuesta de la API, es 503)
 *
 * Así, quien la llama solo tiene que mirar si hay `error`, sin try/catch.
 *
 * @param {string} path - La ruta
 * @param {Object} [options]
 * @param {string} [options.method] - "GET" (por defecto), "POST", "PATCH" o "DELETE"
 * @param {Object} [options.body] - Los datos a enviar (aquí se convierten a JSON)
 * @param {string} [options.token] - El token del usuario, si la ruta necesita login
 * @param {AbortSignal} [options.signal] - Para cancelar la petición
 * @returns {Promise<Object>} { data } o { error, status, details }
 */
async function request(path, { method = "GET", body, token, signal } = {}) {
    // Sin Content-Type, Express no sabe que el body es JSON y no lo lee
    const headers = { "Content-Type": "application/json" };
    if (token) {
        // Así espera el token el middleware isAuthenticated del backend
        headers.Authorization = `Bearer ${token}`;
    }

    let response;
    try {
        response = await fetch(API_URL + path, {
            method,
            headers,
            body: body ? JSON.stringify(body) : undefined,
            signal,
        });
    } catch (e) {
        // fetch solo falla si no hay respuesta: API apagada, sin conexión, CORS mal configurado...
        // 503 (Service Unavailable) no lo manda la API: lo ponemos nosotros para que no parezca un error del servidor
        consoleError(e);
        return { error: "No se ha podido conectar con la API", status: 503 };
    }

    let result;
    try {
        result = await response.json();
    } catch {
        // Ha respondido algo que no es JSON. Lo típico: VITE_API_URL mal escrita, y responde el propio Vite con su HTML
        consoleError(`La respuesta de ${API_URL + path} no es JSON. ¿Está bien VITE_API_URL en el .env?`);
        return { error: "La API ha respondido algo inesperado", status: 502 };
    }

    if (!response.ok) {
        // El backend explica el error en result.error (y en result.details si es de validación)
        return { error: result.error ?? "Error inesperado", status: response.status, details: result.details };
    }
    return result;
}

// ---------- Auth ----------

function register(userData) {
    return request("/auth/register", { method: "POST", body: userData });
}

/** Devuelve { data: { token, user } } */
function login(username, password) {
    return request("/auth/login", { method: "POST", body: { username, password } });
}

/** El usuario dueño del token. Sirve para comprobar si el token sigue siendo válido */
function getMe(token) {
    return request("/auth/me", { token });
}

// ---------- Experiments ----------

/** @param {string|null} technology - Si viene, solo los bugs de esa tecnología (GET /bugs?technology=react) */
function getAllExperiments(signal) {
    //const query = technology ? `?technology=${encodeURIComponent(technology)}` : "";
    return request(`/experiment`, { signal });
}

function getExperimentById(id, signal) {
    return request(`/experiment/${id}`, { signal });
}

function getExperimentsByAuthor(id, signal) {
    return request(`/experiment/author/${id}`, { signal });
}

function createExperiment(experiment, token) {
    return request("/experiment", { method: "POST", body: experiment, token });
}

function updateExperiment(id, experiment, token) {
    return request(`/experiment/${id}`, { method: "PATCH", body: experiment, token });
}

function deleteExperiment(id, token) {
    return request(`/experiment/${id}`, { method: "DELETE", token });
}

// ---------- ChemicalProduct ----------

function addChemcialProduct(expId, chemicalProduct, token) {
    return request(`/experiment/${expId}/chemicalProduct`, { method: "POST", body: chemicalProduct, token });
}

function deleteChemicalProduct(expId, chemicalProductId, token) {
    return request(`/experiment/${expId}/chemicalProduct/${chemicalProductId}`, { method: "DELETE", token });
}

// ---------- Instrument ----------

function addInstrument(expId, instrument, token) {
    return request(`/experiment/${expId}/instrument`, { method: "POST", body: instrument, token });
}

function deleteInstrument(expId, instrumentId, token) {
    return request(`/experiment/${expId}/instrument/${instrumentId}`, { method: "DELETE", token });
}
export {
    register,
    login,
    getMe,
    getAllExperiments,
    getExperimentById,
    getExperimentsByAuthor,
    createExperiment,
    updateExperiment,
    deleteExperiment,
    addChemcialProduct,
    deleteChemicalProduct,
    addInstrument,
    deleteInstrument
}