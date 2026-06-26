import { useState } from "react";
import "./App.css";
import Painel from "./Painel.jsx";

function App() {
  const [senhaAtual, setSenhaAtual] = useState("");
  const [contador, setContador] = useState(1);
  const [fila, setFila] = useState([]);

  function gerarSenha() {
    const novaSenha = `A${String(contador).padStart(3, "0")}`;

    setSenhaAtual(novaSenha);
    setFila(prev => [...prev, novaSenha]);
    setContador(prev => prev + 1);
  }

  return (
    <div className="conteiner">
      <h1 className="title">SuperMercado - Senhas</h1>

      <div className="senhaBox">
        {senhaAtual || "A000"}
      </div>

      <button className="Btn" onClick={gerarSenha}>
        Pegar Senha
      </button>

      <div className="filaBox">
        <h3>Fila:</h3>
        {fila.map((item, index) => (
          <p key={index}>{item}</p>
        ))}
      </div>

      {/* Painel recebe a senha */}
      <Painel senha={senhaAtual} />
    </div>
  );
}

export default App;



