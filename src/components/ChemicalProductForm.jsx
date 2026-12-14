
function ChemicalProductForm({ onSubmit }) {

    function handleSubmit(e) {
        e.preventDefault();
        const data = {
            name: e.target.elements.name.value ,
            formula: e.target.elements.formula.value,
            cas: e.target.elements.cas.value,
            ce: e.target.elements.ce.value,
            molecularWeight: Number(e.target.elements.molecularWeight.value),
            quantity: Number(e.target.elements.quantity.value)
        };
        onSubmit(data)
        e.target.reset();

    }
    return (
        <article className="formContainer">
            <form className="formClass" onSubmit={handleSubmit}>
                <label >Nombre:
                    <input name="name" type="text" />
                </label>
                <label >Fórmula:
                    <input name="formula" type="text" />
                </label>
                <label >CAS:
                    <input name="cas" type="text" />
                </label>
                <label >CE:
                    <input name="ce" type="text" />
                </label>
                <label >Peso molecular:
                    <input name="molecularWeight" type="number" step="any" required />
                </label>
                <label >Cantidad:
                    <input name="quantity" type="text" />
                </label>
                <button className="buttonExperiment" >Añadir</button>
            </form>
            
        </article>
    )
}

export default ChemicalProductForm;