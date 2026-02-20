import { useState, useEffect } from 'react';

export default function App() {
  const [tarefas, setTarefas] = useState([]);
  const [texto, setTexto] = useState('');
  const [verLista, setVerLista] = useState(false);

  const buscarTarefas = () => {
    fetch('http://localhost:3000/tarefas')
      .then(res => res.json())
      .then(dados => setTarefas(dados));
  };

  useEffect(() => { buscarTarefas(); }, []);

  const adicionarTarefa = () => {
    if (!texto) return;
    fetch('http://localhost:3000/tarefas', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ texto })
    }).then(() => { setTexto(''); buscarTarefas(); });
  };

  return (
    <>
      <style>{`
        body { background: #111827; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; display: flex; justify-content: center; padding-top: 80px; margin: 0; color: #f9fafb; }
        .card { background: #1f2937; padding: 40px; border-radius: 16px; box-shadow: 0 10px 30px rgba(0,0,0,0.5); width: 380px; text-align: center; border: 1px solid #374151; }
        .btn { background: #10b981; color: white; border: none; padding: 12px 20px; border-radius: 8px; cursor: pointer; font-weight: bold; transition: 0.2s; margin: 5px; }
        .btn:hover { background: #059669; }
        .input { padding: 12px; width: 60%; border: none; border-radius: 8px; margin-right: 8px; outline: none; background: #374151; color: white; }
        .input:focus { box-shadow: 0 0 0 2px #10b981; }
        .lista { list-style: none; padding: 0; text-align: left; margin-top: 20px; }
        .item { background: #374151; padding: 15px; margin-top: 10px; border-radius: 8px; border-left: 5px solid #10b981; }
      `}</style>
      <div className="card">
        <h1 style={{ marginTop: 0 }}>Minhas Tarefas</h1>
        <button className="btn" onClick={() => setVerLista(!verLista)}>
          {verLista ? 'Esconder Lista' : 'Ver Lista'}
        </button>
        <br /><br />
        {!verLista && (
          <div>
            <input 
              className="input" value={texto} onChange={(e) => setTexto(e.target.value)} placeholder="O que precisa ser feito?"
            />
            <button className="btn" onClick={adicionarTarefa}>Salvar</button>
          </div>
        )}
        {verLista && (
          <ul className="lista">
            {tarefas.map(t => <li key={t.id} className="item">{t.texto}</li>)}
          </ul>
        )}
      </div>
    </>
  );
}