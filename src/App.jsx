import { useState, useEffect } from 'react';

const HEADERS = {
  'X-Parse-Application-Id': import.meta.env.VITE_APP_ID,
  'X-Parse-REST-API-Key': import.meta.env.VITE_REST_KEY,
  'Content-Type': 'application/json'
};
const URL = 'https://parseapi.back4app.com/parse/classes/Tarefa';

function App() {
  const [tarefas, setTarefas] = useState([]);
  const [titulo, setTitulo] = useState('');

useEffect(() => {
  fetch(`${URL}?order=createdAt`, { headers: HEADERS })
    .then(r => r.json())
    .then(dados => setTarefas(dados.results || []))
    .catch(erro => console.error('Erro ao carregar tarefas:', erro));
}, []);

function adicionar() {
  if (!titulo.trim()) return;
  fetch(URL, {
    method: 'POST',
    headers: HEADERS,
    body: JSON.stringify({ titulo })
  })
    .then(r => r.json())
    .then(nova => {
      if (!nova.objectId) {
        alert('Erro ao salvar: ' + (nova.error || 'resposta inesperada'));
        return;
      }
      setTarefas(atual => [...atual, { objectId: nova.objectId, titulo }]);
      setTitulo('');
    })
    .catch(erro => alert('Erro de rede: ' + erro.message));
}

function excluir(id) {
  fetch(`${URL}/${id}`, { method: 'DELETE', headers: HEADERS })
    .then(r => {
      if (!r.ok) throw new Error('não foi possível excluir');
      setTarefas(atual => atual.filter(t => t.objectId !== id));
    })
    .catch(erro => alert('Erro ao excluir: ' + erro.message));
}

  return (
    <div>
      <h1>Minha lista de tarefas</h1>
      <input
        value={titulo}
        onChange={e => setTitulo(e.target.value)}
        placeholder="Nova tarefa"
      />
      <button onClick={adicionar}>Adicionar</button>

      <ul>
        {tarefas.map(tarefa => (
          <li key={tarefa.objectId}>
            {tarefa.titulo}{' '}
            <button onClick={() => excluir(tarefa.objectId)}>Excluir</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;