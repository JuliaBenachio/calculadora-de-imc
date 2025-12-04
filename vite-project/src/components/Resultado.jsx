import "./Resultado.css";

function Resultado({ imc, classificacao }) {
    return (
        <div className="resultado">
        <h2>Resultado</h2>
        <p><strong>IMC:</strong> {imc}</p>
        <p><strong>Classificação:</strong> {classificacao}</p>
        </div>
    );
}

export default Resultado;
