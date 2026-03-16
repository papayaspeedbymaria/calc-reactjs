import React, {useState} from "react";
import "./App.css"

export default () => {
  const[numero1,setNumero1] = useState("");
  const[numero2,setNumero2] = useState("");
  const[resultado, setResultado] = useState("");

  const soma = Number(numero1) + Number(numero2);

  return(
    <div className="container">

      <div className="card">
     <h2>Soma de 2 números</h2>

     <input type="number"
      placeholder="Digite o primeiro número"
      value={numero1}
      onChange={(e) => setNumero1(e.target.value)}
     />

      <input type="number"
      placeholder="Digite o segundo número"
      value={numero2}
      onChange={(e) => setNumero2(e.target.value)}
     />

    <div classname="resultado">
     <p>Resultado: {soma}</p>


    </div>

     </div>
    </div>
  )
}