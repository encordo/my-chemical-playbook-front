import { useState } from "react";
import { Navigate, useLocation, useNavigate } from "react-router";
import { useUser } from "../context/UserContext";

function Login() {
    const { user, login } = useUser();
    const navigate = useNavigate();
    const location = useLocation();

    const [credentials, setCredentials] = useState({ username: "", password: "" });
    const [error, setError] = useState("");
    const [isSending, setIsSending] = useState(false);

    // Si una página protegida nos ha mandado aquí, guarda en el state de dónde veníamos
    const from = location.state?.from ?? "/profile";
    // Si venimos del registro, mostramos un aviso
    const justRegistered = location.state?.registered;

    // Si ya hay sesión, no tiene sentido ver el login
    if (user) {
        return <Navigate to={from} replace />
    }

    function handleChange(e) {
        const { name, value } = e.target;
        setCredentials(prev => ({ ...prev, [name]: value }));
    }

    async function handleSubmit(e) {
        e.preventDefault();
        setError("");
        if (!credentials.username || !credentials.password) {
            setError("Rellena el usuario y la contraseña");
            return;
        }

        setIsSending(true);
        const result = await login(credentials.username, credentials.password);
        setIsSending(false);

        if (result.error) {
            setError(result.error); // por ejemplo, "Credenciales incorrectas"
            return;
        }
        // replace: así el botón "atrás" no vuelve al login
        navigate("/profile", { replace: true });
    }
    return (
        <article className="formContainer">
            {justRegistered && <p className="success">¡Cuenta creada! Ya puedes iniciar sesión.</p>}
            <form className="formClass" action="" onSubmit={handleSubmit} noValidate>
                <label>
                    Usuario: <input name="username" type="text" value={credentials.username} onChange={handleChange}/>
                </label>
                <label>
                    Contraseña: <input name="password" type="password" value={credentials.password} onChange={handleChange} />
                </label>
                {error && <p className="error">{error}</p>}
                <button className="buttonExperiment" disabled={isSending}>{isSending ? "Accediendo..." : "Accede"}</button>
            </form>
        </article>)
}

export default Login;