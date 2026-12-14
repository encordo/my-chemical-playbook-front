// Las mismas reglas que el backend (user.model.js y auth.controller.js).
// Validar en el front es para dar feedback rápido; quien manda es siempre la API.
// Cada función devuelve el mensaje de error, o "" si el valor es válido.

function validateUsername(username) {
    const length = username.trim().length;
    if (length < 3 || length > 20) {
        return "El nombre de usuario debe tener entre 3 y 20 caracteres";
    }
    return "";
}

function validateEmail(email) {
    const regex = /^\S+@\S+\.\S+$/;
    if (!regex.test(email)) {
        return "El email no es válido";
    }
    return "";
}

function validatePassword(password) {
    if (password.length < 8) {
        return "La contraseña debe tener al menos 8 caracteres";
    }
    return "";
}

function validatePasswordRepeat(password, passwordRepeat) {
    if (password !== passwordRepeat) {
        return "Las contraseñas no coinciden";
    }
    return "";
}

/**
 * Valida UN campo del registro. Se usa mientras el usuario escribe.
 */
function validate(name, value) {
    switch (name) {
        case "username":
            return validateUsername(value);
        case "email":
            return validateEmail(value);
        case "password":
            return validatePassword(value);
        default:
            return "";
    }
}

/**
 * Valida el formulario de registro entero. Se usa al enviar,
 * para que no se pueda enviar un formulario con campos que no se han tocado.
 *
 * @returns {Object} Un mensaje por campo ("" si está bien)
 */
function validateRegisterForm(userData) {
    return {
        username: validateUsername(userData.username),
        email: validateEmail(userData.email),
        password: validatePassword(userData.password),
        passwordRepeat: validatePasswordRepeat(userData.password, userData.passwordRepeat),
    };
}

/**
 * Valida el formulario de un bug (crear y editar), con las reglas de bug.model.js.
 * Los límites de longitud de los campos opcionales los pone el propio input con maxLength.
 *
 * @returns {Object} Un mensaje por campo ("" si está bien)
 */
function validateBugForm(bug) {
    const nameLength = bug.name.trim().length;
    return {
        name: nameLength < 3 || nameLength > 60 ? "El nombre debe tener entre 3 y 60 caracteres" : "",
        description: bug.description.trim() === "" ? "La descripción es obligatoria" : "",
        technologies: bug.technologies.length === 0 ? "Indica al menos una tecnología" : "",
    };
}

/** true si algún campo tiene un mensaje de error */
function hasErrors(errors) {
    return Object.values(errors).some(message => message.length > 0);
}

export default validate;

export {
    validateUsername,
    validateEmail,
    validatePassword,
    validatePasswordRepeat,
    validateRegisterForm,
    validateBugForm,
    hasErrors
}