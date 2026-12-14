function ChemicalProductCard({ cProduct }) {
    return (
        <>
            <div><b>Nombre: </b>{cProduct.name}</div>
            <div><b>Formula: </b>{cProduct.formula}</div>
            <div><b>CAS: </b>{cProduct.cas}</div>
            <div><b>CE: </b>{cProduct.ce}</div>
            <div><b>Peso Molecular: </b>{cProduct.molecularWeight}</div>
            <div><b>Cantidad: </b>{cProduct.quantity}</div>
        </>
    );
}

export default ChemicalProductCard;