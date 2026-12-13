import { useEffect } from "react";
import { useNavigate } from "react-router";
import useLocalStorage from "../hooks/useLocalStorage";
import { login as loginRequest, getMe } from "../services/apiServices";
import { UserContext } from "./UserContext";

/**
 * Guarda la sesión ({ token, user }) en localStorage, para que siga ahí al recargar la página.
 * Si no hay sesión, vale null.
 */
function UserProvider({ children }) {
    const [session, setSession] = useLocalStorage("session", null);
    const navigate = useNavigate();
    const token = session?.token ?? null;
    const user = session?.user ?? null;

    // Al arrancar la app, comprobamos que el token guardado sigue siendo válido (caduca a las 24 h).
    // De paso, actualizamos los datos del usuario por si han cambiado.
    useEffect(() => {
        if (!token) {
            return;
        }
        getMe(token).then(result => {
            if (result.error) {
                if (result.status === 401 || result.status === 404) {
                    setSession(null); // token caducado o usuario borrado: cerramos la sesión
                }
                // Si es otro error (por ejemplo, la API no responde), mantenemos la sesión
            } else {
                // prev && ...: si mientras tanto se ha cerrado la sesión, no la volvemos a crear
                setSession(prev => prev && { ...prev, user: result.data });
            }
        });
    }, [token, setSession]);

    /**
     * Inicia sesión. Devuelve el resultado de la API para que el formulario pueda mostrar el error.
     */
    async function login(username, password) {
        const result = await loginRequest(username, password);
        if (!result.error) {
            setSession({ token: result.data.token, user: result.data.user });
        }
        return result;
    }

    // Con el token en la cabecera, cerrar sesión es simplemente olvidar el token
    function logout() {
        setSession(null);
        navigate('/');
    }

    return (
        <UserContext value={{ user, token, login, logout }}>
            {children}
        </UserContext>
    )
}

export default UserProvider;