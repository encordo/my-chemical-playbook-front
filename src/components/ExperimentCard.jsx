function ExperimentCard({ experiment }) {
    return(
        <div className="experimentCard">
            <div><span className="exParam">Título: </span><span className="exValue">{experiment.title}</span></div>
            <div><span className="exParam">Descripción: </span><span className="exValue">{experiment.description}</span></div>
        </div>
    )
}

export default ExperimentCard;