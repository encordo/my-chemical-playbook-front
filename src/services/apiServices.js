// ===== PARÁMETROS =======
const URL_API = "http://localhost:3000/api/";

// ===== FUNCIONES ========

/**
 * Solicita todos los experimentos.
 * @returns {Promise<JSON>}
 */

export async function getAllExperiments() {
    return await fetch(URL_API + "experiment/")
        .then(res => {
            if (!res.ok) {
                throw new Error(`Error HTTP: ${res.status}`);
            }
            return res.json();
        })
        .then(rtJson => {
            return rtJson;
        });
}


/**
 * Solicita un experimento por su id
 * @param {number} idExperiment 
 * @returns {Promise<JSON>}
 */
export async function getExperimentById(id) {
    return await fetch(URL_API + "experiment/" + id)
        .then(res => {
            if (!res.ok) {
                throw new Error(`Error HTTP: ${res.status}`);
            }
            return res.json();
        })
        .then(rtJson => {
            return rtJson;
        });
}

/**
 * Solicita experimentos por el id de su autor. 
 * @param {number} idExperiment 
 * @returns {Promise<JSON>}
 */
export async function getExperimentsByAuthor(authId) {
    return await fetch(URL_API + "experiment/author/" + authId)
        .then(res => {
            if (!res.ok) {
                throw new Error(`Error HTTP: ${res.status}`);
            }
            return res.json();
        })
        .then(rtJson => {
            return rtJson;
        });
}

/**
 * Registra un usuario
 * @param {any} data 
 * @returns 
 */

export async function register(data) {
    try {
        console.log("data", data)
        const result = await fetch(API_URL + "/auth/register", {
            method: "POST",
            body: JSON.stringify(data)
        })
        if (!result.ok) {
            throw new Error("La respuesta ha sido fallida");
        }
        const resultData = await result.json();
        consoleLog(resultData);
        return resultData;
    } catch (e) {
        consoleError(e);
        return {
            error: {
                name: e.name,
                message: e.message
            }
        }
    }
}
/**
 * Loguea usuario
 * @param {any} data 
 * @returns 
 */
export async function login(data) {
    try {
        console.log("data", data)
        const result = await fetch(API_URL + "/auth/login", {
            method: "POST",
            body: JSON.stringify(data)
        })
        if (!result.ok) {
            throw new Error("La respuesta ha sido fallida");
        }
        const resultData = await result.json();
        consoleLog(resultData);
        return resultData;
    } catch (e) {
        consoleError(e);
        return {
            error: {
                name: e.name,
                message: e.message
            }
        }
    }
}
/**
 * Desloguea usuario
 * @returns 
 */
export async function logout() {
    try {
        const result = await fetch(API_URL + "/auth/logout", {
            method: "POST",
            //body:JSON.stringify(data)
        })
        if (!result.ok) {
            throw new Error("La respuesta ha sido fallida");
        }
        const resultData = await result.json();
        consoleLog(resultData);
        return resultData;
    } catch (e) {
        consoleError(e);
        return {
            error: {
                name: e.name,
                message: e.message
            }
        }
    }
}
/**
 * Crea experimento
 * @param {any} data 
 * @returns 
 */
export async function createExperiment(data) {
    try {
        console.log("data", data)
        const result = await fetch(API_URL + "/experiment", {
            method: "POST",
            body: JSON.stringify(data)
        })
        if (!result.ok) {
            throw new Error("La respuesta ha sido fallida");
        }
        const resultData = await result.json();
        consoleLog(resultData);
        return resultData;
    } catch (e) {
        consoleError(e);
        return {
            error: {
                name: e.name,
                message: e.message
            }
        }
    }

}

/**
 * Crea producto químico
 * @param {string} expId 
 * @param {any} data 
 * @returns 
 */
export async function createChemicalProduct(expId, data) {
    try {
        console.log("data", data)
        const result = await fetch(API_URL + "/experiment/" + expId + "/chemicalProduct", {
            method: "POST",
            body: JSON.stringify(data)
        })
        if (!result.ok) {
            throw new Error("La respuesta ha sido fallida");
        }
        const resultData = await result.json();
        consoleLog(resultData);
        return resultData;
    } catch (e) {
        consoleError(e);
        return {
            error: {
                name: e.name,
                message: e.message
            }
        }
    }
}
/**
 * Crea instrumento
 * @param {string} expId 
 * @param {any} data 
 * @returns 
 */
export async function createInstrument(expId, data) {
    try {
        console.log("data", data)
        const result = await fetch(API_URL + "/experiment/" + expId + "/instrument", {
            method: "POST",
            body: JSON.stringify(data)
        })
        if (!result.ok) {
            throw new Error("La respuesta ha sido fallida");
        }
        const resultData = await result.json();
        consoleLog(resultData);
        return resultData;
    } catch (e) {
        consoleError(e);
        return {
            error: {
                name: e.name,
                message: e.message
            }
        }
    }
}
/**
 * Actualiza experimento
 * @param {string} expId 
 * @param {any} data 
 * @returns 
 */
export async function updateExperiment(expId, data) {
    try {
        console.log("data", data)
        const result = await fetch(API_URL + "/experiment/" + expId, {
            method: "PATCH",
            body: JSON.stringify(data)
        })
        if (!result.ok) {
            throw new Error("La respuesta ha sido fallida");
        }
        const resultData = await result.json();
        consoleLog(resultData);
        return resultData;
    } catch (e) {
        consoleError(e);
        return {
            error: {
                name: e.name,
                message: e.message
            }
        }
    }
}
/**
 * Elimina experimento
 * @param {string} expId 
 * @returns 
 */
export async function deleteExperiment(expId) {
    try {
        const result = await fetch(API_URL + "/experiment/" + expId, {
            method: "DELETE",
            //body: JSON.stringify(data)
        })
        if (!result.ok) {
            throw new Error("La respuesta ha sido fallida");
        }
        const resultData = await result.json();
        consoleLog(resultData);
        return resultData;
    } catch (e) {
        consoleError(e);
        return {
            error: {
                name: e.name,
                message: e.message
            }
        }
    }
}
/**
 * Elimina producto químico
 * @param {string} expId 
 * @param {string} chpId 
 * @returns 
 */
export async function deleteChemicalProduct(expId, chpId) {
    try {
        const result = await fetch(API_URL + "/experiment/" + expId + "/chemicalProduct/" + chpId, {
            method: "DELETE",
            //body: JSON.stringify(data)
        })
        if (!result.ok) {
            throw new Error("La respuesta ha sido fallida");
        }
        const resultData = await result.json();
        consoleLog(resultData);
        return resultData;
    } catch (e) {
        consoleError(e);
        return {
            error: {
                name: e.name,
                message: e.message
            }
        }
    }
}
/**
 * Elimina instrumento
 * @param {string} expId 
 * @param {string} instrId 
 * @returns 
 */
export async function deleteInstrumet(expId, instrId) {
    try {
        const result = await fetch(API_URL + "/experiment/" + expId + "/instrument/" + instrId, {
            method: "DELETE",
            //body: JSON.stringify(data)
        })
        if (!result.ok) {
            throw new Error("La respuesta ha sido fallida");
        }
        const resultData = await result.json();
        consoleLog(resultData);
        return resultData;
    } catch (e) {
        consoleError(e);
        return {
            error: {
                name: e.name,
                message: e.message
            }
        }
    }
}

