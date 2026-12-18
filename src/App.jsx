// Victor Hugo Dos Santos - 17/12/2026 - Turma CSTADS126N2 (2/2026)
// Atividade: Cadastro de Departamentos (RH) - Fetch, useEffect e JSON Server

import useFetch from './hooks/useFetch'
import DepartmentForm from './components/DepartmentForm'
import DepartmentList from './components/DepartmentList'

const URL = 'http://localhost:3000/departments'

function App() {
  // GET inicial (useEffect dentro do useFetch)
  const { data: departments, setData: setDepartments, loading, error } = useFetch(URL)

  // POST: o form chama essa função e espera a resposta
  const handleCadastrar = async (departamento) => {
    const response = await fetch(URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(departamento),
    })

    if (!response.ok) throw new Error('Erro ao cadastrar o departamento.')

    const novoDepartamento = await response.json()

    // atualiza a lista na hora, sem reload e sem novo GET
    setDepartments((prev) => [...prev, novoDepartamento])
  }

  return (
    <div className="container app-container py-4">
      <h2 className="mb-4">Departamentos</h2>

      <DepartmentForm onCadastrar={handleCadastrar} departments={departments} />

      <hr className="my-4" />

      {loading && <p className="text-muted">Carregando departamentos...</p>}
      {error && <div className="alert alert-danger">{error}</div>}
      {!loading && !error && <DepartmentList departments={departments} />}
    </div>
  )
}

export default App
