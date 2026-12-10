function Register(){
    return (
    <article>
        <form className="formClass" action="POST">
            <label>
                Usuario: <input name="" type="text"/>
            </label>
            <label>
                Contraseña: <input name="" type="password"/>
            </label>
            <label>
                Repite Contraseña: <input name="" type="password"/>
            </label>
            <label>
                Email: <input name="" type="email"/>
            </label>
        </form>
    </article>)
}

export default Register;