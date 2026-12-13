import { createContext, useContext } from "react";

/**
 * La sesión: quién ha iniciado sesión y su token.
 * El valor lo pone UserProvider; aquí solo se crea el contexto.
 */
export const UserContext = createContext(null);

/**
 * Atajo para leer la sesión desde cualquier componente:
 * const { user, token, login, logout } = useUser();
 */
export function useUser() {
    const context = useContext(UserContext);
    // Si un componente lo usa fuera de <UserProvider>, mejor un error claro que un "null" misterioso
    if (!context) {
        throw new Error("useUser tiene que usarse dentro de <UserProvider>");
    }
    return context;
}