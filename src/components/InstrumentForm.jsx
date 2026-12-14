
function InstrumentForm({ onSubmit }) {

    function handleSubmit(e) {
        e.preventDefault();
        const data = {
            name: e.target.elements.name.value,
            quantity: Number(e.target.elements.quantity.value)
        };
        onSubmit(data)
        e.target.reset();
    }

    return (
        <article className="formContainer">
            <form className="formClass" onSubmit={handleSubmit} action="">
                <label >Nombre:
                    <input name="name" type="text" />
                </label>
                <label >Cantidad:
                    <input name="quantity" type="text" />
                </label>
                <button className="buttonExperiment">Añadir</button>
            </form>
        </article>
    )
}

export default InstrumentForm;