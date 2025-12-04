import { useState } from "react";
import "./FormIMC.css";

function FormIMC({ onResultado }) {
    const [altura, setAltura] = useState("");
    const [peso, setPeso] = useState("");

    function calcularIMC(e) {
    e.preventDefault();

    if (!altura || !peso) return;

    const alturaM = altura / 100;
    const valorIMC = (peso / (alturaM * alturaM)).toFixed(2);

    let classificacao = "";
    if (valorIMC < 18.5) classificacao = "Abaixo do peso";
    else if (valorIMC < 24.9) classificacao = "Peso normal";
    else if (valorIMC < 29.9) classificacao = "Sobrepeso";
    else if (valorIMC < 34.9) classificacao = "Obesidade grau I";
    else if (valorIMC < 39.9) classificacao = "Obesidade grau II";
    else classificacao = "Obesidade grau III";

    onResultado({ imc: valorIMC, classificacao });
    }

    return (
        <form className="form" onSubmit={calcularIMC}>
        <div className="campo">
            <label>Altura (cm)</label>
            <input
            type="number"
            value={altura}
            onChange={(e) => setAltura(e.target.value)}
            placeholder="Ex: 170"
            />
        </div>

        <div className="campo">
            <label>Peso (kg)</label>
            <input
            type="number"
            value={peso}
            onChange={(e) => setPeso(e.target.value)}
            placeholder="Ex: 65"
            />
        </div>

        <button type="submit">Calcular IMC</button>
        </form>
    );
}

export default FormIMC;
