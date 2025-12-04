import { useState } from "react";
import FormIMC from "./components/FormIMC";
import Resultado from "./components/Resultado";
import "./App.css";

function App() {
  const [dados, setDados] = useState(null);

  return (
    <div className="container">
      <h1>Calculadora de IMC</h1>

      <FormIMC onResultado={setDados} />

      {dados && <Resultado imc={dados.imc} classificacao={dados.classificacao} />}
    </div>
  );
}

export default App;
