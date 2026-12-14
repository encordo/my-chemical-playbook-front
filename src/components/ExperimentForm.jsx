import { useState } from "react";

function ExperimentForm({onSubmit}) {

    function handleChange(e) {
        const { name, value } = e.target;
        //setUserData(prev => ({ ...prev, [name]: value }));
    }
    async function handleSubmit(e){
        e.preventDefault();
        const data = {
            title: e.target.elements.title.value,
            description: e.target.elements.description.value,
            instructions: e.target.elements.instructions.value,
        }
        onSubmit(data);
    }

    return(
        <article className="formContainer">
            <form className="formClass" action="" onSubmit={handleSubmit}>
                <label >Título:
                    <input name="title" type="text" />
                </label>
                <label >Descripción:
                    <input name="description" type="text"  />
                </label>
                <label >Instrucciones:
                    <textarea name="instructions"></textarea>
                </label>
                <button className="buttonExperiment">Subir</button>
            </form>
        </article>
    )
}

export default ExperimentForm;