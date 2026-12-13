import { useState } from "react"
import { Navigate, useNavigate } from "react-router";
import { useUser } from "../context/UserContext";
import validate, { validateRegisterForm, hasErrors } from "../services/validatorService";
import { register } from "../services/apiServices";

const EMPTY_FORM = {
    username: "",
    email: "",
    password: "",
    passwordRepeat: ""
}

function Register(){
    const { user } = useUser();
    const navigate = useNavigate();
    const [userData, setUserData] = useState(EMPTY_FORM);
    const [errors, setErrors] = useState(EMPTY_FORM); // un mensaje por campo ("" = sin error)
    const [apiError, setApiError] = useState("");     // el error que devuelve la API
    const [isSending, setIsSending] = useState(false);

    // Si ya hay sesión, no tiene sentido registrarse
    if (user) {
        return <Navigate to="/" replace />
    }

    function handleChange(e) {
        const { name, value } = e.target;
        setUserData(prev => ({ ...prev, [name]: value }));
        setErrors(prev => ({ ...prev, [name]: validate(name, value) }));
    }

    async function handleSubmit(e) {
        e.preventDefault();
        setApiError("");

        // Validamos TODO al enviar: puede haber campos que el usuario no ha llegado a tocar
        const formErrors = validateRegisterForm(userData);
        setErrors(formErrors);
        if (hasErrors(formErrors)) {
            return;
        }

        setIsSending(true);
        const result = await register(userData);
        setIsSending(false);

        if (result.error) {
            setApiError(result.error);
            // Si es un error de validación de Mongoose, la API dice qué campo ha fallado
            if (result.details) {
                setErrors(prev => ({ ...prev, ...result.details }));
            }
            return;
        }
        // Al login, avisando de que venimos de registrarnos (Login lo lee de location.state)
        navigate("/login", { state: { registered: true } });
    }
    return (
    <article className="formContainer">
        <form className="formClass" action="POST" onSubmit={handleSubmit}>
            <label>
                Usuario: <input name="username" type="text" value={userData.username} onChange={handleChange} />
                {errors.username && <span className="error">{errors.username}</span>}
            </label>
            <label>
                Contraseña: <input name="password" type="password" value={userData.password} onChange={handleChange} />
                {errors.password && <span className="error">{errors.password}</span>}
            </label>
            <label>
                Repite Contraseña: <input name="passwordRepeat" type="password" value={userData.passwordRepeat} onChange={handleChange} />
                {errors.passwordRepeat && <span className="error">{errors.passwordRepeat}</span>}
            </label>
            <label>
                Email: <input name="email" type="email" value={userData.email} onChange={handleChange} />
                {errors.email && <span className="error">{errors.email}</span>}
            </label>
            {apiError && <p className="error">{apiError}</p>}
            <button className="buttonExperiment" disabled={isSending}>{isSending ? "Enviando..." : "Regístrate"}</button>
        </form>
    </article>)
}

export default Register;