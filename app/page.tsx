"use client";
import { useState } from "react";

export default function Home() {
  const [resultado, setResultado] = useState("");

  const calcular = (tipo: "acao" | "valor", valor: string) => {
    if (tipo === "acao") {
      if (valor === "c") setResultado("");
      if (["+", "-", "*", "/", "."].includes(valor)) setResultado((prev) => prev + valor);
      if (valor === "=") {
        try {
          const valorCampo = eval(resultado);
          setResultado(String(valorCampo));
        } catch {
          setResultado("Erro");
        }
      }
    } else {
      setResultado((prev) => prev + valor);
    }
  };

  return (
    <div className="min-h-screen bg-gray-300 flex items-center justify-center">
      <div className="bg-gray-700 p-4 rounded-xl shadow-2xl border border-black w-80">
        {/* Visor */}
        <input
          type="text"
          value={resultado}
          placeholder="0"
          disabled
          className="w-full text-right text-2xl mb-4 px-3 py-2 rounded bg-green-200 border border-black shadow-inner"
        />

        {/* Grade de botões */}
        <div className="grid grid-cols-4 gap-2">
          {/* Linha 1 */}
          <button onClick={() => calcular("acao", "c")} className="col-span-2 h-12 bg-red-500 text-white font-bold rounded shadow">C</button>
          <button onClick={() => calcular("acao", "/")} className="h-12 bg-gray-400 text-black font-bold rounded shadow">÷</button>
          <button onClick={() => calcular("acao", "*")} className="h-12 bg-gray-400 text-black font-bold rounded shadow">×</button>

          {/* Linha 2 */}
          <button onClick={() => calcular("valor", "7")} className="h-12 bg-yellow-500 text-black font-bold rounded shadow">7</button>
          <button onClick={() => calcular("valor", "8")} className="h-12 bg-yellow-500 text-black font-bold rounded shadow">8</button>
          <button onClick={() => calcular("valor", "9")} className="h-12 bg-yellow-500 text-black font-bold rounded shadow">9</button>
          <button onClick={() => calcular("acao", "-")} className="h-12 bg-gray-400 text-black font-bold rounded shadow">−</button>

          {/* Linha 3 */}
          <button onClick={() => calcular("valor", "4")} className="h-12 bg-yellow-500 text-black font-bold rounded shadow">4</button>
          <button onClick={() => calcular("valor", "5")} className="h-12 bg-yellow-500 text-black font-bold rounded shadow">5</button>
          <button onClick={() => calcular("valor", "6")} className="h-12 bg-yellow-500 text-black font-bold rounded shadow">6</button>
          <button onClick={() => calcular("acao", "+")} className="h-12 bg-gray-400 text-black font-bold rounded shadow">+</button>

          {/* Linha 4 */}
          <button onClick={() => calcular("valor", "1")} className="h-12 bg-yellow-500 text-black font-bold rounded shadow">1</button>
          <button onClick={() => calcular("valor", "2")} className="h-12 bg-yellow-500 text-black font-bold rounded shadow">2</button>
          <button onClick={() => calcular("valor", "3")} className="h-12 bg-yellow-500 text-black font-bold rounded shadow">3</button>
          <button onClick={() => calcular("acao", "=")} className="row-span-2 h-full bg-green-500 text-white font-bold rounded shadow">=</button>

          {/* Linha 5 */}
          <button onClick={() => calcular("valor", "0")} className="col-span-2 h-12 bg-yellow-500 text-black font-bold rounded shadow">0</button>
          <button onClick={() => calcular("acao", ".")} className="h-12 bg-gray-400 text-black font-bold rounded shadow">.</button>
        </div>
      </div>
    </div>
  );
}
