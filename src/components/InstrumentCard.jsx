function InstrumentCard({ instrument }) {

    return (
        <>
            <div><b>Nombre: </b>{instrument.name}</div>
            <div><b>Cantidad: </b>{instrument.quantity}</div>
        </>
    );
}

export default InstrumentCard;