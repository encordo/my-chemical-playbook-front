
function validateUsername(username){
    if(username.length < 3 || username.length > 20){
        return "El nombre de usuario debe tener entre 3 y 20 caracteres";
    }
    return "";
}

function validateEmail(email){
    const regex = /^\S+@\S+\.\S+$/
    if(!regex.test(email)){
        return "El email no es válido"
    }
    return "";
}

function validatePassword(password){
    const regex =/[\d\w]{8,}/
    if(!regex.test(password)){
        return "La contraseña tiene que tener al menos 8 caracteres alfanuméricos.";
    }
    return ""
}

function validatePasswordRepeat(password,passwordRepeat){
    if(password !== passwordRepeat){
        return "Las contraseñas no coinciden";
    }
    return "";
}

function validate(name,value){
    switch(name){
        case "username":
            return validateUsername(value);
        case "email":
            return validateEmail(value);
        case "password":
            return validatePassword(value);
        default:
            return ""
    }
}

export default validate;

export {
    validateUsername,
    validateEmail,
    validatePassword,
    validatePasswordRepeat
}