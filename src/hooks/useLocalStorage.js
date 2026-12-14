import { useState, useEffect } from "react";

/**
 * Como useState, pero el valor se guarda en localStorage: sigue ahí al recargar la página.
 *
 * @param {string} key - El nombre con el que se guarda en localStorage
 * @param {*} initialValue - El valor si todavía no hay nada guardado
 * @returns {[*, Function]} [valor, setValor], igual que useState
 */
function useLocalStorage(key, initialValue) {
    // La función de useState solo se ejecuta la primera vez: lee lo que haya guardado
    const [value, setValue] = useState(() => {
        const saved = localStorage.getItem(key);
        return saved ? JSON.parse(saved) : initialValue;
    });

    // Cada vez que cambia el valor, lo guardamos (localStorage solo guarda texto: por eso JSON)
    useEffect(() => {
        localStorage.setItem(key, JSON.stringify(value));
    }, [key, value]);

    return [value, setValue];
}

export default useLocalStorage;