function Login(){
    return (
    <article>
        <form className="formClass" action="POST">
            <label>
                Usuario: <input name="" type="text"/>
            </label>
            <label>
                Contraseña: <input name="" type="password"/>
            </label>
        </form>
    </article>)
}

export default Login;